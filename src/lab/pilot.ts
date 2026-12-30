import type { Fixture } from './water';
import { doorway } from './ensuite';
import type { Action } from './Desktop';
import { approach } from './approach';
import { flight, type Report } from './flight';
import { chime } from './audio';
import * as T from 'three';
import { room } from './room';
import { stations, wrap } from './stations';

export function pilot(
  canvas: HTMLCanvasElement,
  choose: (index: number) => void,
  highlight: (index: number) => void,
  action: (value: Action) => void,
  pickup: (index: number) => void,
  onBathroom: (inside: boolean) => void,
  onFixture: (key: Fixture) => void
) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(62, 1, 0.055, 120);
  camera.rotation.order = 'YXZ';

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const world = room(scene, reduced);
  const { screens, switches, poses, dispose, update, mark } = world;
  const intro = approach(scene, camera);
  let elapsedIntro = 0,
    entering = false,
    arrived = () => {};
  function finish() {
    if (!entering) return;
    entering = false;
    intro.group.visible = false;
    world.boot(1);
    world.greet();
    home();
    arrived();
  }
  let yaw = 0,
    pitch = 0,
    focus = 0,
    paused = false,
    lastWheel = 0,
    frame = 0,
    last = performance.now(),
    time = 0;
  let drag: { x: number; y: number; distance: number } | null = null;
  const keys = new Set<string>();
  let run: ReturnType<typeof flight> | null = null;
  function aim(e: PointerEvent) {
    const bounds = canvas.getBoundingClientRect();
    run?.steer(
      ((e.clientX - bounds.left) / bounds.width - 0.5) * 2.4,
      (0.5 - (e.clientY - bounds.top) / bounds.height) * 2.55
    );
  }
  const hint = document.createElement('output');
  hint.className = 'desk-hint';
  hint.hidden = true;
  canvas.after(hint);
  const ray = new T.Raycaster();

  const destination = new T.Vector3();
  let transit = false,
    targetYaw = 0,
    targetPitch = 0;
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5, 1600 / w));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.86 ? 80 : 60;
    camera.updateProjectionMatrix();
  }
  let inside = false;
  let route: number[][] = [];
  function bathroom() {
    hint.hidden = true;
    const exiting = camera.position.z > 3.6;
    if (exiting && world.water.closed()) onFixture('door');
    route = exiting
      ? [
          [doorway, 1.72, 4.28, doorway, 1.6, 2],
          [doorway, 1.72, 2.42, 0, 1.55, -2],
          [0, 1.89, 0.91, 0, 1.61, -2.25],
        ]
      : [
          [-1.84, 1.7, 2.28, doorway, 1.57, 4.6],
          [doorway, 1.7, 3.15, doorway, 1.6, 6],
          [doorway, 1.62, 4.21, doorway, 1.34, 7.4],
        ];
    nextWaypoint();
  }
  function nextWaypoint() {
    const pose = route.shift();
    if (pose) aimAt(pose, true);
  }
  function home() {
    route = [];
    transit = false;
    camera.position.set(0, 1.89, camera.aspect < 0.86 ? 0.94 : Math.max(0.61, 4.34 / camera.aspect - 1.98));
    yaw = 0;
    pitch = -0.078;
    focus = 0;
    highlight(0);
  }
  function travel(index: number) {
    hint.hidden = true;
    focus = wrap(index);
    chime(focus);
    highlight(focus);
    aimAt(poses[focus]);
  }
  function aimAt([x, y, z, tx, ty, tz]: number[], guided = false) {
    if (!guided) {
      route = [];
      if (camera.position.z > 3.4) home();
    }
    destination.set(x, y, z);
    const delta = new T.Vector3(tx, ty, tz).sub(destination);
    if (!guided && camera.aspect < 0.86) destination.addScaledVector(delta, focus === 7 ? -0.39 : -0.62);
    targetYaw = Math.atan2(-delta.x, -delta.z);
    targetYaw += Math.round((yaw - targetYaw) / (2 * Math.PI)) * 2 * Math.PI;
    targetPitch = Math.atan2(delta.y, Math.hypot(delta.x, delta.z));
    transit = true;
  }
  function point(x: number, y: number) {
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(((x - rect.left) / rect.width) * 2 - 1, 1 - ((y - rect.top) / rect.height) * 2),
      camera
    );
    return ray.intersectObjects(screens, false).find(({ object }) => {
      if (object.userData.fixture) return camera.position.z > 3.7;
      if (camera.position.z > 3.68 && !object.userData.bath) return false;
      for (let obj: T.Object3D | null = object; obj; obj = obj.parent) if (!obj.visible) return false;
      return true;
    })?.object.userData;
  }
  function down(e: PointerEvent) {
    if (entering || paused || e.button !== 0) return;
    hint.hidden = true;
    canvas.setPointerCapture(e.pointerId);
    canvas.focus({ preventScroll: true });
    if (run) {
      aim(e);
      return;
    }
    drag = { x: e.clientX, y: e.clientY, distance: 0 };
  }
  function move(e: PointerEvent) {
    if (run) {
      aim(e);
      return;
    }
    if (!drag) {
      const target = point(e.clientX, e.clientY);
      const id = target?.index;
      canvas.style.cursor = !target ? 'grab' : 'pointer';
      hint.hidden = !target || e.pointerType === 'touch';
      if (target) {
        hint.textContent = target.label ?? (id < 0 ? switches[-id - 1].label : stations[id].name + ' ↗');
        hint.style.left = Math.min(innerWidth - 175, e.clientX + 16) + 'px';
        hint.style.top = Math.min(innerHeight - 60, e.clientY + 15) + 'px';
      }
      return;
    }
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.distance += Math.hypot(dx, dy);
    if (drag.distance > 5) {
      transit = false;
      yaw += dx * 0.005;
      pitch = T.MathUtils.clamp(pitch + dy * 0.004, -0.95, 0.95);
      canvas.style.cursor = 'grabbing';
    }
  }
  function changeRoom(i: number) {
    switches[i].toggle();
    chime(i + 1);
  }
  function up(e: PointerEvent) {
    const click = drag && drag.distance <= 5;
    drag = null;
    canvas.style.cursor = 'grab';
    if (!click) return;
    const target = point(e.clientX, e.clientY);
    if (!target) return;
    if (target.fixture) {
      onFixture(target.fixture);
      return;
    }
    if (target.bath) {
      bathroom();
      return;
    }
    if (target.action) {
      action(target.action);
      return;
    }
    if (target.token != null) {
      world.collect(target.token);
      pickup(target.token);
      chime(target.token, true);
      return;
    }
    const hit = target.index;
    if (hit != null && hit < 0) {
      changeRoom(-hit - 1);
      return;
    }
    if (hit != null) {
      travel(hit);
      choose(hit);
    }
  }
  function wheel(e: WheelEvent) {
    if (entering || run || e.ctrlKey || e.metaKey || paused) return;
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 510 && Math.abs(e.deltaY) > 3) {
      travel(focus + Math.sign(e.deltaY));
      lastWheel = now;
    }
  }
  function keydown(e: KeyboardEvent) {
    if (entering) {
      if (e.key === 'Escape') finish();
      return;
    }
    if (paused || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (!run && k === 'enter' && document.activeElement?.tagName !== 'BUTTON' && !e.repeat) {
      e.preventDefault();
      if (inside) bathroom();
      else choose(focus);
    }
    const toggle = ['l', 'r', 'b', 't'].indexOf(k);
    if (!run && !e.repeat && toggle >= 0) {
      changeRoom(toggle);
    }
    if (!run && k === 'home') home();
    if (!run && /^[1-8]$/.test(k)) travel(Number(k) - 1);
    if (['w', 'a', 's', 'd', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'shift'].includes(k)) {
      e.preventDefault();
      keys.add(k);
      transit = false;
    }
  }
  const keyup = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
  const blur = () => {
    hint.hidden = true;
    keys.clear();
    drag = null;
  };
  const cancel = () => {
    drag = null;
  };
  const axis = (a: string, b: string) => Number(keys.has(a)) - Number(keys.has(b));
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const elapsed = Math.max(0, (now - last) / 1000);
    const dt = Math.min(0.065, elapsed);
    last = now;
    if (paused) return;
    if (run) {
      run.draw(
        renderer,
        Math.min(0.16, elapsed),
        axis('d', 'a') || axis('arrowright', 'arrowleft'),
        axis('w', 's') || axis('arrowup', 'arrowdown')
      );
      return;
    }
    time += dt;
    if (entering) {
      elapsedIntro += Math.min(0.2, elapsed);
      const progress = Math.min(1, elapsedIntro / 5);
      intro.pose(progress);
      world.boot(T.MathUtils.smoothstep(progress, 0.82, 0.985));
      update(time, camera);
      renderer.render(scene, camera);
      if (progress >= 1) finish();
      return;
    }
    if (transit) {
      const t = reduced ? 1 : 1 - Math.exp(-elapsed * 5);
      camera.position.lerp(destination, t);
      yaw += (targetYaw - yaw) * t;
      pitch += (targetPitch - pitch) * t;
      if (camera.position.distanceTo(destination) < 0.006 && Math.abs(yaw - targetYaw) < 0.002) {
        transit = false;
        nextWaypoint();
      }
    } else {
      yaw += axis('arrowleft', 'arrowright') * dt * 1.8;
      const forward = axis('w', 's') || axis('arrowup', 'arrowdown');
      const right = axis('d', 'a');
      if (forward || right) {
        const stride = ((keys.has('shift') ? 5.5 : 3.1) * dt) / Math.hypot(forward, right);
        const v = camera.position;
        const previousZ = v.z;
        v.x += (right * Math.cos(yaw) - forward * Math.sin(yaw)) * stride;
        v.z += (-right * Math.sin(yaw) - forward * Math.cos(yaw)) * stride;
        // Pass through the threshold only within the door jambs.
        if (previousZ <= 2.45) {
          v.x = T.MathUtils.clamp(v.x, -2.65, 2.65);
          v.z = T.MathUtils.clamp(v.z, -0.72, Math.abs(v.x - doorway) < 0.48 ? 2.7 : 2.45);
        } else if (previousZ < 4.06) {
          v.x = T.MathUtils.clamp(v.x, doorway - 0.48, doorway + 0.48);
        } else {
          v.x = T.MathUtils.clamp(v.x, doorway - 1.78, doorway + 1.08);
          v.z = T.MathUtils.clamp(
            v.z,
            Math.abs(v.x - doorway) < 0.48 ? 3.8 : 4.06,
            v.x < doorway - 0.35 ? 5.56 : 6.57
          );
        }
        v.y = T.MathUtils.lerp(v.y, 1.89, 0.15);
      }
    }
    if (inside && world.water.blocked() && camera.position.z < 4 && camera.position.z > 2)
      camera.position.z = 4;
    if (inside !== camera.position.z > 3.6) {
      inside = !inside;
      onBathroom(inside);
    }
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
    camera.updateMatrixWorld();
    if (!transit) {
      const hit = point(canvas.clientWidth / 2, canvas.clientHeight / 2)?.index;
      const closest = hit != null && hit >= 0 ? hit : focus;
      if (closest !== focus) {
        focus = closest;
        highlight(focus);
      }
    }
    update(time, camera);
    renderer.render(scene, camera);
  }
  resize();
  home();
  const events = new AbortController();
  const options = { signal: events.signal };
  window.addEventListener('resize', resize, options);
  window.addEventListener('keydown', keydown, options);
  window.addEventListener('keyup', keyup, options);
  window.addEventListener('blur', blur, options);
  canvas.addEventListener(
    'pointerleave',
    () => {
      hint.hidden = true;
    },
    options
  );
  canvas.addEventListener('pointerdown', down, options);
  canvas.addEventListener('pointermove', move, options);
  canvas.addEventListener('pointerup', up, options);
  canvas.addEventListener('pointercancel', cancel, options);
  canvas.addEventListener('wheel', wheel, { ...options, passive: false });
  frame = requestAnimationFrame(draw);
  return {
    fly(hard: boolean, report: (r: Report) => void) {
      blur();
      run?.dispose();
      run = flight(hard, report);
      canvas.style.cursor = 'crosshair';
    },
    land() {
      run?.dispose();
      run = null;
      blur();
      home();
      canvas.style.cursor = 'grab';
    },
    enter(done: () => void) {
      blur();
      home();
      arrived = done;
      elapsedIntro = 0;
      entering = true;
      if (reduced) finish();
    },
    visit(i: number) {
      hint.hidden = true;
      aimAt(
        [
          [0.65, 1.45, 0.76, 2.71, 1.19, 2.02],
          [-0.88, 1.67, 0.81, -2.55, 0.91, 1.733],
          [-1.97, 1.38, -0.25, -3.34, 1.07, -0.81],
          [1.93, 1.49, -0.2, 3.34, 1.04, -0.52],
          [-0.65, 1.57, -1.04, -0.79, 1.012, -1.65],
          [1.22, 1.334, -0.98, 1.36, 0.971, -1.49],
          [0, 1.74, 1.24, 0, 1.81, 3.54],
        ][i]
      );
    },
    skip: finish,
    capture() {
      renderer.render(scene, camera);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'Dasmat-Studio.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      });
    },
    weather: world.weather,
    clockMode: world.clockMode,
    theme: world.theme,
    record: world.record,
    changeRoom,
    bathroom,
    settings: world.water.settings,
    roomPower: world.roomPower,
    curtains: world.curtains,
    travel,
    home,
    mark,
    pause(value: boolean) {
      paused = value;
      blur();
    },
    move(k: string, held: boolean) {
      transit = false;
      if (held) keys.add(k);
      else keys.delete(k);
    },
    dispose() {
      cancelAnimationFrame(frame);
      events.abort();
      hint.remove();
      run?.dispose();
      dispose();
      renderer.dispose();
    },
  };
}
