import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

// A small repeatable noise, so the mountains are the same on every visit
const hash = (x, y) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
const noise = (x, y) => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const top = hash(ix, iy) + (hash(ix + 1, iy) - hash(ix, iy)) * ux;
  const bottom = hash(ix, iy + 1) + (hash(ix + 1, iy + 1) - hash(ix, iy + 1)) * ux;
  return top + (bottom - top) * uy;
};
const ridge = (x, y) => {
  let sum = 0;
  let size = 0.55;
  for (let i = 0; i < 4; i++) {
    sum += (1 - Math.abs(noise(x, y) * 2 - 1)) * size;
    x = x * 2.05 + 13.7;
    y = y * 2.05 + 5.1;
    size *= 0.48;
  }
  return sum;
};
const smooth = (from, to, value) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

// High peaks far away, low hills close to the camera
const heightAt = (x, z) => {
  const far = smooth(5, -9, z);
  const sides = 0.62 + 0.38 * smooth(1, 13, Math.abs(x + 1));
  const peaks = ridge(x * 0.15 + 4.3, z * 0.17 + 9.2) ** 1.9 * 6.6 * far * sides;
  const hills = noise(x * 0.32 + 20, z * 0.34) * 1.15 * (1 - far * 0.6);
  return peaks + hills;
};

const landVertex = /* glsl */ `
  varying vec3 vWorld;
  varying float vDepth;
  void main() {
    vWorld = position;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vDepth = -view.z;
    gl_Position = projectionMatrix * view;
  }
`;

const landFragment = /* glsl */ `
  uniform float uNight;
  uniform float uTime;
  varying vec3 vWorld;
  varying float vDepth;

  void main() {
    vec3 normal = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    float far = smoothstep(7.0, 27.0, vDepth);
    float snow = smoothstep(2.5, 3.5, vWorld.y + normal.x * 0.5) * smoothstep(0.35, 0.7, normal.y);

    float sun = max(dot(normal, normalize(vec3(0.75, 0.45, -0.25))), 0.0);
    vec3 dayColor = mix(vec3(0.05, 0.2, 0.2), vec3(0.24, 0.49, 0.52), far) * (0.62 + sun * 0.95);
    dayColor = mix(dayColor, vec3(0.96, 0.95, 0.93) * (0.66 + sun * 0.5), snow * 0.92);
    dayColor = mix(dayColor, vec3(0.83, 0.88, 0.88), far * 0.42);

    // At night the aurora above is the light source, and it slowly wanders
    float glow = max(normal.y, 0.0) * (0.55 + 0.45 * sin(vWorld.x * 0.35 + uTime * 0.3));
    float moon = max(dot(normal, normalize(vec3(0.7, 0.5, -0.1))), 0.0);
    vec3 nightColor = mix(vec3(0.012, 0.045, 0.065), vec3(0.045, 0.14, 0.2), far) * (0.7 + moon * 1.1);
    nightColor += vec3(0.05, 0.3, 0.21) * glow * far * 0.55;
    nightColor = mix(nightColor, vec3(0.42, 0.68, 0.68) * (0.35 + moon * 0.75), snow * 0.75);

    gl_FragColor = vec4(mix(dayColor, nightColor, uNight), 1.0);
  }
`;

// A traveller's tent: lit from inside after dark
const tentVertex = /* glsl */ `
  attribute float aShade;
  varying float vShade;
  varying float vUp;
  void main() {
    vShade = aShade;
    vUp = position.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const tentFragment = /* glsl */ `
  uniform float uNight;
  uniform float uTime;
  varying float vShade;
  varying float vUp;
  void main() {
    float flicker = 0.94 + 0.06 * sin(uTime * 5.0) * sin(uTime * 3.1);
    vec3 lit = mix(vec3(1.0, 0.72, 0.3), vec3(0.85, 0.33, 0.14), vUp * 1.6) * (0.55 + vShade * 0.6) * flicker;
    vec3 dull = vec3(0.93, 0.42, 0.24) * (0.5 + vShade * 0.6);
    gl_FragColor = vec4(mix(dull, lit, uNight), 1.0);
  }
`;
const glowFragment = /* glsl */ `
  uniform float uNight;
  varying vec2 vUv;
  void main() {
    float light = smoothstep(0.5, 0.0, length(vUv - 0.5));
    gl_FragColor = vec4(1.0, 0.6, 0.25, light * light * 0.55 * uNight);
  }
`;

const buildTent = () => {
  const [w, h, d] = [0.42, 0.52, 0.55];
  const triangles = [
    // front, back, left side, right side
    [[-w, 0, d], [w, 0, d], [0, h, d], 1],
    [[w, 0, -d], [-w, 0, -d], [0, h, -d], 0.3],
    [[-w, 0, -d], [-w, 0, d], [0, h, d], 0.55],
    [[-w, 0, -d], [0, h, d], [0, h, -d], 0.55],
    [[w, 0, d], [w, 0, -d], [0, h, -d], 0.75],
    [[w, 0, d], [0, h, -d], [0, h, d], 0.75],
  ];
  const points = [];
  const shades = [];
  triangles.forEach(([a, b, c, shade]) => {
    points.push(...a, ...b, ...c);
    shades.push(shade, shade, shade);
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(points, 3));
  geometry.setAttribute("aShade", new Float32BufferAttribute(shades, 1));
  return geometry;
};

export function createLand(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 80);
  const uniforms = { uNight: { value: 1 }, uTime: { value: 0 } };

  const ground = new PlaneGeometry(64, 36, 190, 120).rotateX(-Math.PI / 2).translate(0, 0, -7);
  const position = ground.attributes.position;
  for (let i = 0; i < position.count; i++) {
    // A little sideways shift breaks up the grid, so the facets look like rock
    const x = position.getX(i) + (hash(i, 1) - 0.5) * 0.2;
    const z = position.getZ(i) + (hash(i, 2) - 0.5) * 0.2;
    position.setXYZ(i, x, heightAt(x, z), z);
  }

  const materials = [
    new ShaderMaterial({ vertexShader: landVertex, fragmentShader: landFragment, uniforms }),
    new ShaderMaterial({ vertexShader: tentVertex, fragmentShader: tentFragment, uniforms }),
    new ShaderMaterial({
      vertexShader:
        "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: glowFragment,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: AdditiveBlending,
    }),
  ];
  const land = new Mesh(ground, materials[0]);
  const tent = new Mesh(buildTent(), materials[1]);
  const glow = new Mesh(new PlaneGeometry(4, 4), materials[2]);
  tent.rotation.y = -0.5;
  scene.add(land, tent, glow);

  let dip = 0;

  const placeTent = (x, z) => {
    tent.position.set(x, heightAt(x, z) - 0.03, z);
    glow.position.set(x, tent.position.y + 0.25, z);
  };

  return {
    resize(width, height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      // On a narrow screen the tent stands further back, clear of the text, and the view dips to lift the peaks
      const narrow = smooth(1.3, 0.6, camera.aspect);
      dip = narrow * 1.15;
      tent.scale.setScalar(1 - narrow * 0.35);
      placeTent(3.7 - narrow * 2.75, 4.1 - narrow * 3.1);
    },
    // rise: 0 to 1 while the page opens. travel: 0 to 1 while the hero scrolls away.
    render(time, night, rise, travel, lean) {
      uniforms.uTime.value = time;
      uniforms.uNight.value = night;
      scene.position.y = (rise - 1) * 5;
      camera.position.set(lean.x * 0.7, 2.5 + travel * 1.3 - lean.y * 0.15, 13 - travel * 3.5);
      camera.lookAt(lean.x * 0.25, 2.55 - dip + travel * 0.4, -4);
      renderer.render(scene, camera);
    },
    dispose() {
      [ground, tent.geometry, glow.geometry, ...materials].forEach((item) => item.dispose());
      renderer.dispose();
    },
  };
}
