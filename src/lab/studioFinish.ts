import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { cutter } from './cutter';
import { surface } from './surfaces';

// The same cutter as the voyage, mounted on the tower as a brass and walnut model.
// Bake its static parts once so each piece of rigging doesn't cost a draw call.
function shipModel() {
  const { boat } = cutter();
  const display = new T.Group();
  const parts = new Map<T.Material, T.BufferGeometry[]>();
  for (const child of boat.children) {
    if (child instanceof T.Sprite) {
      child.material.map?.dispose();
      child.material.dispose();
    } else if (child instanceof T.Mesh) {
      child.updateMatrix();
      const pieces = parts.get(child.material) ?? [];
      pieces.push(child.geometry.applyMatrix4(child.matrix));
      parts.set(child.material, pieces);
    }
  }
  for (const [material, pieces] of parts) {
    const geometry = mergeGeometries(pieces);
    for (const piece of pieces) piece.dispose();
    if (!geometry) continue;
    geometry.computeBoundingSphere();
    display.add(new T.Mesh(geometry, material));
  }
  display.position.set(1.55, 2.135, -2.1);
  display.rotation.y = -0.24;
  display.scale.setScalar(0.086);
  return display;
}

// Two planes of rooftops between the road and the distant skyline. Painted
// windows share a texture per layer, keeping the city cheap on mobile GPUs.
function rooftops(layer: number) {
  const map = surface(2048, 512, (c) => {
    let seed = 965 + 17 * layer;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let x = -4; x < 2048;) {
      const w = Math.floor(58 + rand() * 128);
      const top = 42 + Math.floor(rand() * 214) + layer * 85;
      const facade = c.createLinearGradient(x, top, x, 512);
      facade.addColorStop(0, layer ? '#142639' : '#344569');
      facade.addColorStop(1, '#101225');
      c.fillStyle = facade;
      c.fillRect(x, top, w, 512);
      c.fillRect(x + 9, top - 13, w * 0.47, 14);
      c.fillStyle = '#04091966';
      c.fillRect(x + w * 0.72, top, w * 0.28, 512);
      c.fillStyle = '#adcbff88';
      c.fillRect(x, top, w * 0.72, 2);
      if (rand() > 0.55) {
        c.fillRect(x + 18, top - 42, 2, 30);
        c.fillStyle = '#ff765c';
        c.fillRect(x + 17, top - 43, 4, 4);
      }
      for (let row = top + 10; row < 512; row += 14) {
        const warm = rand() > 0.47;
        for (let col = x + 5; col < x + w - 9; col += 12) {
          const lit = rand() > 0.68;
          c.fillStyle = lit ? (warm ? '#ffd69a' : '#9bdaff') : '#09132c';
          c.globalAlpha = 0.26 + rand() * 0.65;
          c.fillRect(col, row, 7, 7);
          if (lit) {
            c.globalAlpha = 0.09;
            c.fillRect(col - 3, row - 3, 13, 13);
          }
        }
      }
      c.globalAlpha = 1;
      x += w + Math.floor(rand() * 38);
    }
  });
  const mesh = new T.Mesh(
    new T.PlaneGeometry(13.4, 2.18),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
  );
  mesh.position.set(layer ? 0.33 : -0.22, 1.32, -5.85 + layer * 0.42);
  mesh.renderOrder = -2 + layer;
  return mesh;
}

// Project the window onto the floor without a second scene render. The
// reflected view slides with the eye, while the sun patches stay on the boards.
function windowLight(city: T.Texture, dawn: T.Texture) {
  const material = new T.ShaderMaterial({
    uniforms: { city: { value: city }, dawn: { value: dawn }, day: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      varying vec3 point;
      void main(){
        point = (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.);
      }`,
    fragmentShader: `
      varying vec3 point;
      uniform sampler2D city, dawn;
      uniform float day;
      float pane(vec2 p) {
        float frame = abs(abs(p.x) - 1.93);
        return smoothstep(.018,.065,frame) * (1.-smoothstep(3.1,3.32,abs(p.x)))
          * smoothstep(.19,.36,p.y) * (1.-smoothstep(3.34,3.52,p.y));
      }
      void main(){
        vec3 ray = reflect(normalize(point-cameraPosition), vec3(0.,1.,0.));
        float distanceZ = 3.52 + point.z;
        vec2 hit = point.xy + ray.xy * distanceZ / max(.01,-ray.z);
        vec2 st = (hit - vec2(.75,1.37)) / vec2(13.6,6.8) + .5;
        float plank = abs(fract((point.z+3.6)/.3)-.5);
        float mask = (1.-smoothstep(.46,.5,plank))*smoothstep(-1.9,-.3,point.z);
        vec3 imageColor = mix(texture2D(city,st,4.).rgb,texture2D(dawn,st,4.).rgb,day);
        vec3 bounce = imageColor * pane(hit) * .19;
        float sunlight = pane(vec2(point.x-.47*distanceZ,.57*distanceZ));
        vec3 pool = vec3(1.,.59,.29) * sunlight * day * .085;
        gl_FragColor = vec4((pool+bounce)*mask,.48);
        #include <colorspace_fragment>
      }`,
  });
  const floor = new T.Mesh(new T.PlaneGeometry(7.19, 7.19), material);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.002;
  return floor;
}

export function studioFinish(scene: T.Scene, city: T.Texture, morning: T.Texture) {
  const floor = windowLight(city, morning);
  const blocks = [rooftops(0), rooftops(1)];
  scene.add(shipModel(), floor, ...blocks);

  // Separate from the rain outside. Drops stick, then run down the glass.
  const bead = surface(32, 128, (c) => {
    const trail = c.createLinearGradient(0, 0, 0, 108);
    trail.addColorStop(0, '#afdfff00');
    trail.addColorStop(1, '#b1cfff77');
    c.fillStyle = trail;
    c.fillRect(14, 0, 4, 110);
    const lens = c.createRadialGradient(11, 116, 1, 16, 110, 15);
    lens.addColorStop(0, '#fcffff');
    lens.addColorStop(0.48, '#81accc88');
    lens.addColorStop(0.85, '#10163494');
    lens.addColorStop(1, '#e5faff00');
    c.fillStyle = lens;
    c.fillRect(0, 95, 32, 32);
  });
  const drops = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map: bead, transparent: true, depthWrite: false, opacity: 0.76 }),
    96
  );
  drops.frustumCulled = false;
  drops.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(drops);
  const transform = new T.Object3D();

  return (t: number, sun: number, wet: boolean, sky: T.Texture, curtains: number) => {
    floor.visible = curtains < 0.99;
    floor.material.uniforms.city.value = sky;
    floor.material.uniforms.day.value = sun * (1 - curtains);
    blocks[0].material.opacity = 0.79 - 0.56 * sun;
    blocks[1].material.opacity = 0.94 - 0.49 * sun;
    drops.visible = wet;
    if (!wet) return;
    for (let i = 0; i < drops.count; i++) {
      const u = (i * 0.618 + t * (0.044 + (i % 11) * 0.009)) % 1;
      const slip = u - Math.sin(u * Math.PI * 8) * 0.036;
      const width = 0.008 + (i % 6) * 0.002;
      transform.position.set(
        3.55 * Math.sin(i * 128.18) + 0.008 * Math.sin(u * 22 + i),
        3.58 - slip * 3.45,
        -3.565
      );
      transform.scale.set(width, width * (4 + 3 * Math.sin(u * 25 + i)), 1);
      transform.updateMatrix();
      drops.setMatrixAt(i, transform.matrix);
    }
    drops.instanceMatrix.needsUpdate = true;
  };
}
