export const LAB_GRID_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 0.45 + uTime * 0.6) * cos(pos.y * 0.45 + uTime * 0.45) * 0.14;
    pos.z += wave;
    vElevation = wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const LAB_GRID_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;
  uniform float uIntensity;

  void main() {
    vec2 grid = abs(fract(vUv * 26.0 - 0.5) - 0.5) / fwidth(vUv * 26.0);
    float line = min(grid.x, grid.y);
    float gridMask = 1.0 - min(line, 1.0);

    float radial = length(vUv - 0.5);
    float fade = smoothstep(0.68, 0.06, radial);

    float pulse = 0.72 + 0.28 * sin(uTime * 0.9 - radial * 8.0);
    vec3 amber = vec3(0.83, 0.61, 0.33);
    vec3 gold = vec3(0.95, 0.79, 0.54);
    vec3 color = mix(amber, gold, clamp(vElevation * 3.0 + 0.5, 0.0, 1.0));

    float alpha = gridMask * fade * 0.46 * uIntensity * pulse;
    gl_FragColor = vec4(color, alpha);
  }
`;
