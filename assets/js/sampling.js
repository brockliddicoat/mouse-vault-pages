import { blue } from './noise-tile.js?v=mv49';

export { blue };
// Re-index the torus for each view without destroying neighbouring ranks.
// Returning to a pose reproduces its sequence, even after a backward seek.
export function viewSeed(matrix,frame=0) {
  let h=(Math.round(frame*1000)^2166136261)>>>0;
  for(let j=0;j<15;j++) h=Math.imul(h^Math.round(matrix[j]*8192),16777619);
  h=Math.imul(h^(h>>>16),2246822519);
  return (h^(h>>>13))>>>0;
}
export function blueTile(THREE) {
  const tile=new THREE.DataTexture(blue,64,64,THREE.RGBAFormat);
  tile.minFilter=tile.magFilter=THREE.NearestFilter;
  tile.wrapS=tile.wrapT=THREE.RepeatWrapping;
  tile.needsUpdate=true;
  return tile;
}
// Joe & Kuo Sobol direction numbers (dimensions 1,2,4,8,7,10,11,14).
// Give camera, light, hemisphere and return light independent 2-D nets.
// The same blue-noise ranks digitally scramble these on CPU and GPU.
const directions=[
  [128,64,32,16,8,4,2], [128,192,160,240,136,204,170],
  [128,192,32,80,248,116,162], [128,64,160,80,136,36,18],
  [128,192,160,208,88,148,62], [128,64,224,176,152,148,138],
  [128,64,160,16,8,108,158], [128,192,96,144,56,196,66],
];
export function scramble(pass,out){
  const gray=pass^(pass>>>1);
  for(let dim=0;dim<directions.length;dim++){
    let rank=0;
    for(let bit=0;bit<7;bit++)if(gray&(1<<bit))rank^=directions[dim][bit];
    out[dim<2 ? dim : dim+2]=rank;
  }
  return out;
}
export const blueGLSL=`
  uniform highp sampler2D ranks;
  uniform vec2 tileOffset;
  uniform float passIndex;
  uniform vec4 filmShift,keyShift,returnShift;
  vec4 sample4(ivec2 stream) {
    ivec2 uv=(ivec2(gl_FragCoord.xy)+ivec2(tileOffset)+stream)&ivec2(63);
    ivec4 value=ivec4(texelFetch(ranks,uv,0)*255.+.5);
    vec4 offset=stream.x==0 ? filmShift : stream.x==27 ? keyShift : returnShift;
    return (vec4(value^ivec4(offset))+.5)/256.;
  }
`;
