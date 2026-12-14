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
export const blueGLSL=`
  uniform sampler2D ranks;
  uniform vec2 tileOffset;
  uniform float passIndex;
  vec4 sample4(ivec2 stream) {
    ivec2 uv=(ivec2(gl_FragCoord.xy)+ivec2(tileOffset)+stream)&ivec2(63);
    vec4 value=(texelFetch(ranks,uv,0)*255.+.5)/256.;
    // Independent time sequences for subpixel coverage and lighting.
    vec4 cycle=stream.x==0 ? vec4(.754877666,.569840296,.430159704,.245122334) :
      stream.x==27 ? vec4(.81917251,.67104361,.54970048,.45029952) :
      vec4(.569840296,.754877666,.618033988,.414213562);
    return fract(value+cycle*passIndex);
  }
`;
