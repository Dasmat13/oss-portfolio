import { seaLife } from './seaLife';
import * as T from 'three';
import { cutter } from './cutter';
import duskURL from './art/voyage.webp';
import skyURL from './art/trade.webp';
import { recall } from './ledger';
import { harbors } from './harbors';

export function tide(canvas: HTMLCanvasElement, arrive: (id: number) => void) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(43, 1, 0.1, 210);
  const { boat, flutter, dye } = cutter();
  const wildlife = seaLife(scene);
  const ports = harbors(scene);
  const mirror = new T.WebGLRenderTarget(512, 288),
    reflected = new T.PerspectiveCamera();
  let boost = 1;
  let chapter = 0,
    blend = 0,
    intro = 1,
    detail = 1.5,
    slow = 0;
  const clock = { value: 0 },
    flash = { value: 0 },
    storm = { value: 0 };
  const quality = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, detail, 1700 / Math.max(1, w)));
  };

  const sun = new T.DirectionalLight(0xffefcd, 2.45);
  sun.position.set(13, 14, 2);
  sun.target.position.set(0, 3, -7);
  scene.add(sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(768, 768);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, bottom: -12, top: 12, near: 0.2, far: 46 });
  sun.shadow.normalBias = 0.037;
  sun.shadow.bias = -0.00027;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.BasicShadowMap;
  renderer.shadowMap.autoUpdate = false;
  boat.traverse((o) => {
    if (o instanceof T.Mesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  const rim = new T.DirectionalLight(0xffddad, 1.66);
  rim.position.set(-4, 5, -9);
  scene.add(rim);
  scene.add(boat, sun, new T.HemisphereLight(0xfff7ef, 0x526984, 1.22));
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
        clock,
        flash,
        storm,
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
 uniform float twilight,night,morning,clock,flash,storm;
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.43,57.21)))*43458.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float bank(vec2 p){return .56*noise(p)+.27*noise(p*2.1)+.13*noise(p*4.7)+.04*noise(p*9.3);}

 void main(){
 vec2 p=v*skyUV.xy+skyUV.zw;
 vec3 c=texture2D(noon,p).rgb;
 vec3 dusk=texture2D(evening,vec2(p.x,.17+.83*p.y)).rgb;
 dusk=mix(dusk,dusk*vec3(1.2,1.47,1.17),morning);
 c=mix(c,dusk,twilight);
 c=mix(c,vec3(.008,.017,.069)+.21*dusk.bgr,night);
 float h=max(.05,p.y);
 vec2 at=vec2((p.x-.5)*3.4/h+clock*.039,1.5/h+clock*.014);
 float cover=bank(at);
 float shadow=bank(at+vec2(.11,.08));
 float volume=0.;
 for(int j=0;j<4;j++){
 float layer=float(j);
 float density=noise(at*(.87+.027*layer)+vec2(layer*.031,clock*.017));
 volume+=(1.-volume)*smoothstep(.42,.78,density)*.25;
 }
 float rays=pow(.5+.5*cos(atan(p.x-.73,p.y-.04)*45.+clock*.12),6.);
 c+=vec3(1.,.8,.57)*rays*.095*volume*(1.-night);
 c=mix(c,vec3(.64,.77,.87),.16*volume*(1.-night));
 c=mix(c,vec3(.18,.28,.4)*(.4+1.6*max(0.,cover-shadow)),smoothstep(.44,.82,cover)*.34);
 c=mix(c,mix(vec3(.012,.025,.06),vec3(.12,.19,.27),cover*cover)+max(0.,cover-shadow)*.55,storm*.95);
 float wave=.6+.11*sin(p.x*10.+clock*.23)+.05*cos(p.x*22.+clock*.37);
 c+=night*exp(-abs(p.y-wave)*9.)*(.48+.34*sin(39.*p.x+clock+4.*sin(p.x*12.)))*vec3(.06,.68,.45);
 c+=flash*vec3(.48,.72,1.)*(.45+shadow);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  horizon.frustumCulled = false;
  horizon.renderOrder = -100;
  scene.add(horizon);
  const water = new T.ShaderMaterial({
    uniforms: {
      image: { value: mirror.texture },
      resolution: { value: new T.Vector2() },
      mirrored: { value: 0 },
      flash,
      storm,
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
 uniform vec3 vessel;uniform sampler2D image;uniform vec2 resolution;uniform float flash,storm,mirrored;
 void main(){
 vec2 a=world.xz-vessel.xz;
 vec2 b=mat2(cos(course),sin(course),-sin(course),cos(course))*a/mix(1.,.4,overview);
 vec2 q=world.xz+vec2(time*1.7,0.);
 float w=sin(q.x*1.9+sin(q.y*3.+time))+sin(5.*q.y+sin(q.x*2.-time))+sin(q.y*9.+q.x*3.+time)*.47;
 float r=sin(q.x*6.+q.y*11.+w+time)+sin(q.y*17.+sin(q.x*3.-time)*2.);
 float d=distance(cameraPosition,world);
 float ripples=sin(q.x*12.+q.y*25.+sin(q.y*13.+time)+w*2.)+.67*sin(q.x*21.-q.y*36.+r*3.+time);
 float fine=(1.-smoothstep(8.,31.,d))*ripples;
 r+=fine*.52;
 w+=fine*.15;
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
 c=mix(c,c*vec3(.11,.18,.25),storm);
 vec2 uv=gl_FragCoord.xy/resolution;
 vec3 refl=texture2D(image,vec2(uv.x,1.-uv.y)+vec2(.005*r,.015*w)).rgb;
 c=mix(c,refl,mirrored*(.19+.26*smoothstep(7.,25.,d)));
 c+=vec3(.09,.44,.56)*pow(max(0.,1.-abs(sin(q.x*1.42+sin(q.y*2.))+cos(q.y*2.1+sin(q.x)))),9.)*(1.-storm)*.45;
 float sparkle=smoothstep(1.42,2.25,r+.45*w);
 c+=vec3(.61,.91,1.)*sparkle*(.13+gloss*.75)*(1.-storm*.79-night*.73);
 c+=flash*vec3(.3,.61,.92);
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
      detail = Math.min(1.55, detail);
      quality();
      renderer.setSize(w, h, false);
      target.set(0, 0, 0);
      pos.copy(target);
      berth = -1;
    }
    if (!freeze) t += dt;
    const phone = w / h < 1;
    if (!freeze && dt > 0.045) slow++;
    else slow = Math.max(0, slow - 1);
    if (slow > 30 && detail > 0.84) {
      detail = 0.83;
      quality();
    }
    const wanted = Number(chapter > 0);
    blend = freeze ? wanted : T.MathUtils.damp(blend, wanted, 4, dt);
    intro = freeze || chapter || play ? 0 : Math.max(0, intro - dt * 0.43);
    clock.value = t;
    storm.value = freeze
      ? Number(setting === 3)
      : T.MathUtils.damp(storm.value, Number(setting === 3), 2.8, dt);
    flash.value = freeze
      ? 0
      : storm.value * Math.pow(Math.max(0, Math.cos(1.04 * t)), 128) * (0.35 + 0.35 * Math.cos(45 * t));
    scene.fog = new T.FogExp2(
      setting === 3 ? 0x36536b : setting === 2 ? 0x342e62 : 0xb5dbef,
      0.0065 + storm.value * 0.006,
    );
    zoom = freeze ? Number(play) : T.MathUtils.damp(zoom, Number(play), 5, dt);
    if (Math.abs(zoom - Number(play)) < 0.005) zoom = Number(play);
    const mix = T.MathUtils.lerp;
    const distance = phone ? Math.max(24, (11.7 * h) / w) : Math.max(13.6, (18 * h) / w);
    camera.aspect = w / h;
    camera.position.set(0, mix(2.45, phone ? 26 : 20, zoom), mix(distance, 14, zoom));
    camera.position.y += blend * 2.47 + intro * 5;
    camera.position.z += blend * (phone ? 4 : 2) + intro * 13;
    camera.position.x = intro * 7 + blend * Math.sin(t * 0.23) * 1.8;
    const lookY = mix(2.7, 0, zoom) + blend * 1.75;
    camera.lookAt(0, lookY, 0);
    camera.setViewOffset(
      w,
      h,
      -(phone ? -0.036 * (1 - blend) : 0.184 + blend * 0.027) * w * (1 - zoom),
      (phone ? 0.207 : 0.012 - blend * 0.081) * h * (1 - zoom),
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
    sun.intensity = 3.15 - night.value * 1.86 - storm.value * 0.9 + flash.value * 4;
    rim.intensity = 1.48 + twilight.value * 1.15;
    renderer.shadowMap.needsUpdate = true;
    sun.castShadow = detail > 0.84 && zoom < 0.4;
    // Intersect the sea only after the camera has tilted toward the chart.
    const unit = zoom < 0.86 ? 1 : point(0.6, 0.5).distanceTo(point(0.5, 0.5));
    const scale = mix(1, Math.min(0.53, unit * 0.31), zoom);
    const spots = zoom < 0.86 ? [] : coords.map(([x, y]) => point(x, mix(0.55, y, zoom)));
    ports(chapter, t, zoom, spots, unit, phone);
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
          dir
            .normalize()
            .multiplyScalar(Math.min(pos.distanceTo(target), dt * boost * Math.max(unit * 2.7, 6))),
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
    boat.scale.setScalar(scale * (1 - 0.62 * blend));
    boat.position.copy(pos);
    boat.position.x -= blend * 4;
    boat.position.z -= blend * 1.35;
    boat.position.y = 0.08 * Math.sin(1.44 * t) - 0.17 * (1 - zoom);
    const delta = aim - boat.rotation.y;
    boat.rotation.y += Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, dt * 6);
    boat.rotation.z = 0.041 * Math.sin(t * 1.67);
    boat.rotation.x = 0.052 * Math.cos(t * 1.42);
    flutter(t);
    wildlife(t, zoom, phone, blend);
    water.uniforms.overview.value = zoom;
    water.uniforms.time.value = t;
    water.uniforms.vessel.value.copy(boat.position);
    water.uniforms.course.value = boat.rotation.y;
    water.uniforms.speed.value = speed;
    const waterFX = water.uniforms;
    renderer.getDrawingBufferSize(waterFX.resolution.value);
    waterFX.mirrored.value = zoom < 0.2 && detail > 0.84 ? 1 : 0;
    if (waterFX.mirrored.value) {
      reflected.copy(camera);
      reflected.position.y *= -1;
      reflected.lookAt(0, -lookY, 0);
      reflected.setViewOffset(w, h, camera.view!.offsetX, -camera.view!.offsetY, w, h);
      sea.visible = false;
      renderer.setRenderTarget(mirror);
      renderer.render(scene, reflected);
      sea.visible = true;
      renderer.setRenderTarget(null);
    }
    renderer.render(scene, camera);
  }
  frame = requestAnimationFrame(draw);
  return {
    sail,
    dye,
    chapter: (n: number) => {
      chapter = n;
    },
    skip: () => {
      intro = 0;
    },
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
      boost = recall('marks').length * 2 + recall('extras').length + recall('shell').length >= 4 ? 1.35 : 1;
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
        if (o instanceof T.Sprite) {
          o.material.map?.dispose();
          o.material.dispose();
        }
        if (o instanceof T.Mesh) {
          if (o instanceof T.InstancedMesh) o.dispose();
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      sun.shadow.dispose();
      mirror.dispose();
      dusk.dispose();
      sky.dispose();
      renderer.dispose();
    },
  };
}
