import { logos } from "../data/logos.js";

const LINES = {
  out: "M7 17 17 7M8.500 7H17v8.500",
  down: "M12 4v12M6.500 11 12 16.500 17.500 11M5 20h14",
  up: "M12 20V5M6 11l6-6 6 6",
  send: "M20.500 3.500 10.500 13.500M20.500 3.500 14 20.500l-3.500-7-7-3.500Z",
  check: "m5.500 12.500 4.200 4.200L18.500 8",
  copy: "M9 9h10v11H9zM5 15V4h10",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 3v1.500M12 19.500V21M3 12h1.500M19.500 12H21M5.600 5.600l1.100 1.100M17.300 17.300l1.100 1.100M5.600 18.400l1.100-1.100M17.300 6.700l1.100-1.100",
  moon: "M20 14.200A8.200 8.200 0 0 1 9.800 4a8.200 8.200 0 1 0 10.200 10.200Z",
  people: "M4 8h13M13 4l4 4-4 4M20 16H7M11 12l-4 4 4 4",
};

const FILLED = {
  ...logos,
  linkedin:
    "M4.980 3.500a2.480 2.480 0 1 1 0 4.960 2.480 2.480 0 0 1 0-4.960ZM3 9.750h4V21H3ZM9.500 9.750h3.830v1.540h.05c.53-1 1.840-2.060 3.780-2.060 4.040 0 4.790 2.660 4.790 6.120V21h-4v-5c0-1.200-.02-2.730-1.660-2.730-1.670 0-1.920 1.300-1.920 2.640V21H9.500Z",
  spark:
    "M12 2.500c.7 5.300 3.700 8.600 9.500 9.500-5.800.9-8.800 4.200-9.500 9.500-.7-5.300-3.700-8.600-9.500-9.500 5.800-.9 8.800-4.200 9.500-9.500Z",
  peaks: "M1.500 20 9 6.500l4.200 7.200L15.700 10 22.500 20Z",
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {FILLED[name] ? (
        <path d={FILLED[name]} fill="currentColor" />
      ) : (
        <path
          d={LINES[name]}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.800"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
