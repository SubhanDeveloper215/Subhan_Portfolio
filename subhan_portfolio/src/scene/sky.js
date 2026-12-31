import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

const fragmentShader = /* glsl */ `
  uniform vec2 uSize;
  uniform vec3 uPage;
  uniform float uTime;
  uniform float uNight;
  uniform float uShow;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float clouds(vec2 p) {
    return noise(p) * 0.55 + noise(p * 2.1 + 7.0) * 0.28 + noise(p * 4.3 + 3.0) * 0.17;
  }

  // One curtain of light: a sharp lower edge, soft rays going up
  vec3 aurora(vec2 p, float seed, float height) {
    float x = p.x + seed * 3.7;
    float t = uTime * 0.05;
    float edge = height + 0.09 * sin(x * 1.7 + t * 3.0) + 0.13 * (noise(vec2(x * 1.3 - t * 2.0, seed)) - 0.5);
    float above = p.y - edge;
    float rays = 0.35 + 0.65 * noise(vec2(x * 11.0 + 3.0 * noise(vec2(x * 2.0, t * 4.0)), t * 5.0 + seed));
    float light = smoothstep(-0.015, 0.05, above) * exp(-max(above, 0.0) * 4.2) * rays;
    light *= smoothstep(0.18, 0.62, noise(vec2(x * 0.9 + t * 1.5, seed * 9.0)));
    vec3 tint = mix(vec3(0.2, 0.98, 0.66), vec3(0.42, 0.36, 0.98), smoothstep(0.03, 0.42, above));
    return tint * light;
  }

  // The sun and the moon only show in the two open scenes
  float opening() {
    return smoothstep(0.35, 0.8, uShow);
  }

  vec3 night(vec2 uv, vec2 p) {
    float open = opening();
    vec3 color = mix(vec3(0.06, 0.17, 0.25), vec3(0.02, 0.045, 0.1), smoothstep(0.25, 0.95, uv.y));

    vec2 cell = p * 46.0;
    vec2 id = floor(cell);
    float star = hash(id);
    vec2 place = fract(cell) - 0.5 - (vec2(hash(id + 3.0), hash(id + 9.0)) - 0.5) * 0.7;
    float twinkle = 0.6 + 0.4 * sin(uTime * (0.6 + star * 1.6) + star * 90.0);
    color += step(0.86, star) * smoothstep(0.11, 0.0, length(place)) * twinkle * (star - 0.7) * 3.0;

    color += aurora(p, 0.0, 0.52) * 0.85;
    color += aurora(p, 1.0, 0.66) * 0.55;

    // A crescent moon
    vec2 moon = p - vec2(uSize.x / uSize.y * 0.92, mix(-0.3, 0.855, uNight));
    float disc = smoothstep(0.034, 0.031, length(moon)) * smoothstep(0.029, 0.033, length(moon - vec2(-0.016, 0.009)));
    color += vec3(0.95, 0.97, 0.9) * disc * open * smoothstep(0.3, 0.45, p.y) + vec3(0.35, 0.5, 0.55) * exp(-length(moon) * 13.0) * 0.4;
    return color;
  }

  vec3 day(vec2 uv, vec2 p) {
    float open = opening();
    vec3 color = mix(vec3(1.0, 0.91, 0.78), vec3(0.74, 0.88, 0.94), smoothstep(0.38, 0.68, uv.y));
    color = mix(color, vec3(0.47, 0.73, 0.9), smoothstep(0.62, 1.05, uv.y));

    vec2 sun = p - vec2(uSize.x / uSize.y * 0.43, mix(0.585, -0.3, uNight));
    float far = length(sun);
    color = mix(color, vec3(1.0, 0.86, 0.6), exp(-far * 5.0) * 0.8);
    color = mix(color, vec3(1.0, 0.97, 0.86), smoothstep(0.062, 0.057, far) * open);

    float bank = clouds(vec2(p.x * 1.5 + uTime * 0.012, p.y * 5.0));
    return mix(color, vec3(1.0, 0.99, 0.97), smoothstep(0.5, 0.82, bank) * 0.7 * smoothstep(0.35, 0.6, uv.y));
  }

  void main() {
    vec2 p = vec2(vUv.x * uSize.x / uSize.y, vUv.y);
    vec3 color = mix(day(vUv, p), night(vUv, p), uNight);
    color = mix(uPage, color, uShow);
    gl_FragColor = vec4(color + (hash(gl_FragCoord.xy) - 0.5) / 160.0, 1.0);
  }
`;

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const PAGE = {
  day: new Vector3(0xe9, 0xf1, 0xf4).divideScalar(255),
  night: new Vector3(0x07, 0x10, 0x1c).divideScalar(255),
};

// The whole sky is one shader on a full-screen plane, drawn at reduced size because it is soft anyway.
export function createSky(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: false });
  const uniforms = {
    uSize: { value: new Vector2(1, 1) },
    uPage: { value: PAGE.night.clone() },
    uTime: { value: 0 },
    uNight: { value: 1 },
    uShow: { value: 1 },
  };
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
  });
  const geometry = new PlaneGeometry(2, 2);
  const scene = new Scene().add(new Mesh(geometry, material));
  const camera = new OrthographicCamera();

  return {
    resize(width, height) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * 0.7);
      renderer.setSize(width, height, false);
      uniforms.uSize.value.set(width, height);
    },
    render(time, night, show) {
      uniforms.uTime.value = time;
      uniforms.uNight.value = night;
      uniforms.uShow.value = show;
      uniforms.uPage.value.lerpVectors(PAGE.day, PAGE.night, night);
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
