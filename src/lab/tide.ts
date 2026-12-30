import { seaLife, templeIsland } from './seaLife';
import * as T from 'three';
import { cutter } from './cutter';
import duskURL from './art/voyage.webp';
import skyURL from './art/trade.webp';
import islandsURL from './art/islands.webp';

export function tide(canvas: HTMLCanvasElement, arrive: (id: number) => void) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(43, 1, 0.1, 210);
  const { boat, flutter, dye } = cutter();
  const wildlife = seaLife(scene);
  const temple = templeIsland();
  scene.add(temple);
  const sun = new T.DirectionalLight(0xffefcd, 2.45);
  sun.position.set(5, 8, 4);
  scene.add(boat, sun, new T.HemisphereLight(0xfff7ef, 0x8ecfea, 1.75));
  const loader = new T.TextureLoader();
  const sky = loader.load(skyURL);
  sky.colorSpace = T.SRGBColorSpace;
  const dusk = loader.load(duskURL);
  dusk.colorSpace = T.SRGBColorSpace;
  let setting = 0;
  const twilight = { value: 0 },
    night = { value: 0 },
    morning = { value: 0 };
  const horizon = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      depthWrite: false,
      depthTest: false,
      uniforms: {
        noon: { value: sky },
        evening: { value: dusk },
        twilight,
        night,
        morning,
        skyUV: { value: new T.Vector4() },
      },
      vertexShader: `varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`,
      fragmentShader: `varying vec2 v;
 uniform sampler2D noon, evening;
 uniform vec4 skyUV;
 uniform float twilight,night,morning;
 void main(){
 vec2 p=v*skyUV.xy+skyUV.zw;
 vec3 c=texture2D(noon,p).rgb;
 vec3 dusk=texture2D(evening,vec2(p.x,.17+.83*p.y)).rgb;
 dusk=mix(dusk,dusk*vec3(1.2,1.47,1.17),morning);
 c=mix(c,dusk,twilight);
 c=mix(c,vec3(.008,.017,.069)+.21*dusk.bgr,night);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  horizon.frustumCulled = false;
  horizon.renderOrder = -100;
  scene.add(horizon);
  const atlas = loader.load(islandsURL);
  atlas.colorSpace = T.SRGBColorSpace;
  const lands = Array.from({ length: 4 }, (_, i) => {
    const map = atlas.clone();
    map.repeat.set(0.493, 0.406);
    map.offset.set(i % 2 ? 0.506 : 0.004, i < 2 ? 0.589 : 0.08);
    const obj = new T.Mesh(
      new T.PlaneGeometry(1, 1),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    );
    scene.add(obj);
    return obj;
  });
  const water = new T.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      vessel: { value: new T.Vector3() },
      course: { value: 0 },
      speed: { value: 1 },
      overview: { value: 0 },
      twilight,
      night,
    },
    vertexShader: `
 uniform float time;
 varying vec3 world;
 void main(){
 vec3 p=position;
 p.y+=.16*sin(.67*p.x+time*1.4)*cos(.92*p.z+time)+.08*sin(1.27*p.z+time*1.8+.84*p.x);
 world=(modelMatrix*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
    fragmentShader: `
 varying vec3 world;
 uniform float time,course,speed,overview,twilight,night;
 uniform vec3 vessel;
 void main(){
 vec2 a=world.xz-vessel.xz;
 vec2 b=mat2(cos(course),sin(course),-sin(course),cos(course))*a/mix(1.,.4,overview);
 vec2 q=world.xz+vec2(time*1.7,0.);
 float w=sin(q.x*1.9+sin(q.y*3.+time))+sin(5.*q.y+sin(q.x*2.-time))+sin(q.y*9.+q.x*3.+time)*.47;
 float r=sin(q.x*6.+q.y*11.+w+time)+sin(q.y*17.+sin(q.x*3.-time)*2.);
 float d=distance(cameraPosition,world);
 float gloss=pow(max(0.,dot(normalize(world.xz-cameraPosition.xz),normalize(vec2(.36,-1.)))),12.);
 vec3 c=mix(vec3(.001,.048,.165),vec3(.001,.48,.58),smoothstep(-2.,2.,w+world.y*3.));
 c+=vec3(.05,.15,.2)*smoothstep(.9,2.,r+w*.54);
 c+=vec3(1.,.86,.55)*gloss*(.1+2.2*smoothstep(1.2,1.83,r+w*.48));
 c=mix(c,vec3(.003,.17,.25)+c*.26,overview);
 float wake=abs(abs(b.y)-(.98-b.x*.19));
 float foam=(1.-smoothstep(.03,.42+max(-b.x,0.)*.12,wake+.16*r))*(1.-smoothstep(1.,3.,b.x))*smoothstep(-13.,-2.,b.x)*speed;
 float bow=abs(length((b-vec2(.15,0.))*vec2(.36,1.))-.89);
 foam+=speed*(1.-smoothstep(.03,.38,bow+.12*r))*(1.-overview);
 c*=.33+.67*smoothstep(.4,1.75,length((a-vec2(-.75,.27))*vec2(.45,1.)));
 c=mix(c,vec3(.9,1.,1.),clamp(foam*(1.+.4*r)+smoothstep(2.55,2.82,w+.45*r),0.,1.));
 c=mix(c,vec3(.35,.71,.89),smoothstep(24.,103.,d));
 c=mix(c,c*vec3(.85,.33,.42)+gloss*vec3(1.,.27,.04)*(.27+.64*smoothstep(.2,1.9,w)),twilight*(1.-overview));
 c=mix(c,c*vec3(.18,.28,.65),night*(1.-overview));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  });
  const sea = new T.Mesh(new T.PlaneGeometry(250, 240, 224, 220).rotateX(-Math.PI / 2), water);
  sea.position.z = -42;
  scene.add(sea);
  let t = 0,
    last = 0,
    frame = 0,
    play = false,
    freeze = false,
    pause = false,
    zoom = 0,
    aim = 0,
    w = 0,
    h = 0,
    berth = -1;
  const pos = new T.Vector3(),
    target = new T.Vector3(),
    ray = new T.Raycaster(),
    plane = new T.Plane(new T.Vector3(0, 1, 0), 0);
  let docked = -1;
  let waiting: [number, number, number] | undefined;
  const keys = new Set<string>();
  function point(x: number, y: number) {
    ray.setFromCamera(new T.Vector2(2 * x - 1, 1 - 2 * y), camera);
    return ray.ray.intersectPlane(plane, new T.Vector3())!;
  }
  function sail(x: number, y: number, id = -1) {
    if (!play || pause) return;
    if (zoom < 0.98) {
      waiting = [x, y, id];
      return;
    }
    berth = id;
    docked = -1;
    target.copy(point(T.MathUtils.clamp(x, 0.08, 0.92), T.MathUtils.clamp(y, 0.22, 0.8)));
  }
  function key(e: KeyboardEvent) {
    if (
      !play ||
      pause ||
      !['a', 's', 'w', 'd', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(e.key.toLowerCase())
    )
      return;
    e.preventDefault();
    if (e.type === 'keydown') keys.add(e.key.toLowerCase());
    else keys.delete(e.key.toLowerCase());
  }
  function clear() {
    keys.clear();
  }
  window.addEventListener('keydown', key);
  window.addEventListener('keyup', key);
  window.addEventListener('blur', clear);
  const coords = [
    [0.2, 0.32],
    [0.8, 0.32],
    [0.2, 0.72],
    [0.8, 0.72],
    [0.5, 0.29],
  ];
  function draw(now: number) {
    if (!canvas.isConnected) return;
    frame = requestAnimationFrame(draw);
    const dt = Math.min((now - last) / 1000, 0.075);
    last = now;
    if (pause || document.hidden) return;
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    if (w !== canvas.clientWidth || h !== canvas.clientHeight) {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65, 1700 / w));
      renderer.setSize(w, h, false);
      target.set(0, 0, 0);
      pos.copy(target);
      berth = -1;
    }
    if (!freeze) t += dt;
    const phone = w / h < 1;
    zoom = freeze ? Number(play) : T.MathUtils.damp(zoom, Number(play), 5, dt);
    if (Math.abs(zoom - Number(play)) < 0.005) zoom = Number(play);
    const mix = T.MathUtils.lerp;
    const distance = phone ? Math.max(24, (11.7 * h) / w) : Math.max(13.6, (18 * h) / w);
    camera.aspect = w / h;
    camera.position.set(0, mix(2.45, phone ? 26 : 20, zoom), mix(distance, 14, zoom));
    camera.lookAt(0, mix(2.7, 0, zoom), 0);
    camera.setViewOffset(
      w,
      h,
      -(phone ? -0.036 : 0.184) * w * (1 - zoom),
      (phone ? 0.207 : 0.012) * h * (1 - zoom),
      w,
      h,
    );
    camera.updateMatrixWorld();
    const sy = phone ? 1.28 : 1.82;
    sky.repeat.set(Math.min(1, (w / h) * 1.32), sy);
    sky.offset.set(1 - sky.repeat.x, 1 - sy);
    horizon.material.uniforms.skyUV.value.set(sky.repeat.x, sy, sky.offset.x, 1 - sy);
    for (const [uniform, to] of [
      [twilight, Number([1, 2, 4].includes(setting))],
      [morning, Number(setting === 4)],
      [night, Number(setting === 2)],
    ] as const)
      uniform.value = freeze ? to : T.MathUtils.damp(uniform.value, to, 1.4, dt);
    sun.color.setRGB(1, 1 - 0.49 * twilight.value, 1 - 0.67 * twilight.value);
    sun.intensity = 2.4 - night.value * 1.6;
    // Intersect the sea only after the camera has tilted toward the chart.
    const unit = zoom < 0.86 ? 1 : point(0.6, 0.5).distanceTo(point(0.5, 0.5));
    const scale = mix(1, Math.min(0.53, unit * 0.31), zoom);
    const spots = zoom < 0.86 ? [] : coords.map(([x, y]) => point(x, mix(0.55, y, zoom)));
    temple.visible = zoom > 0.91;
    if (temple.visible) {
      temple.position.copy(spots[4]);
      temple.scale.setScalar((Math.min(1.35, unit * 0.93) * (zoom - 0.91)) / 0.09);
    }
    lands.forEach((land, i) => {
      const wide = unit * (phone ? 2.95 : 1.74);
      const visible = zoom > 0.86;
      land.visible = visible;
      if (!visible) return;
      land.quaternion.copy(camera.quaternion);
      land.position.copy(spots[i]).add(new T.Vector3(0, wide * 0.24, 0).applyQuaternion(camera.quaternion));
      land.scale.set(wide, wide * 0.68, 1);
      land.material.opacity = (zoom - 0.86) / 0.14;
    });
    let speed = 1;
    if (play && zoom >= 0.98) {
      if (waiting) {
        sail(...waiting);
        waiting = undefined;
      }
      const held = (a: string, b: string) => Number(keys.has(a) || keys.has(b));
      const move = new T.Vector3(
        held('d', 'arrowright') - held('a', 'arrowleft'),
        0,
        held('s', 'arrowdown') - held('w', 'arrowup'),
      );
      if (move.lengthSq()) {
        berth = -1;
        target.copy(pos).add(move.normalize().multiplyScalar(unit));
        target.clamp(point(0.07, 0.22), point(0.93, 0.8));
      }
      const dir = target.clone().sub(pos);
      speed = Math.min(1, dir.length() / 0.15);
      if (speed > 0.01) {
        aim = Math.atan2(-dir.z, dir.x);
        pos.add(
          dir.normalize().multiplyScalar(Math.min(pos.distanceTo(target), dt * Math.max(unit * 2.7, 6))),
        );
      }
      const near = spots.findIndex((s) => pos.distanceTo(s) < unit * 0.78);
      if (near === -1) docked = -1;
      if (near !== -1 && near !== docked && (near === berth || berth === -1)) {
        pause = true;
        docked = near;
        target.copy(pos);
        arrive(near);
      }
    } else if (!play) {
      pos.multiplyScalar(1 - Math.min(1, dt * 5));
      aim = -0.23 + 0.13 * Math.sin(0.41 * t);
    }
    boat.scale.setScalar(scale);
    boat.position.copy(pos);
    boat.position.y = 0.08 * Math.sin(1.44 * t) - 0.17 * (1 - zoom);
    const delta = aim - boat.rotation.y;
    boat.rotation.y += Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, dt * 6);
    boat.rotation.z = 0.041 * Math.sin(t * 1.67);
    boat.rotation.x = 0.052 * Math.cos(t * 1.42);
    flutter(t);
    wildlife(t, zoom, phone);
    water.uniforms.overview.value = zoom;
    water.uniforms.time.value = t;
    water.uniforms.vessel.value.copy(pos);
    water.uniforms.course.value = boat.rotation.y;
    water.uniforms.speed.value = speed;
    renderer.render(scene, camera);
  }
  frame = requestAnimationFrame(draw);
  return {
    sail,
    dye,
    skyMode: (n: number) => {
      setting = n;
    },
    settings(game: boolean, still: boolean, paused: boolean) {
      if (play !== game || paused) clear();
      if (!game) {
        waiting = undefined;
        berth = -1;
        target.set(0, 0, 0);
        pos.copy(target);
      }
      play = game;
      pause = paused;
      freeze = still;
    },
    dispose() {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', key);
      window.removeEventListener('keyup', key);
      window.removeEventListener('blur', clear);
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      atlas.dispose();
      dusk.dispose();
      sky.dispose();
      renderer.dispose();
    },
  };
}
