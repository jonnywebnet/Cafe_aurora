import { counter } from "./counter";
import * as T from "three";
export function salon(canvas: HTMLCanvasElement, open: () => void) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const station = counter();
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-8, 8, 5, -5, 0.1, 80);
  scene.background = new T.Color(0x35221f);
  camera.position.set(3, 14, 19);
  camera.lookAt(0, 0.8, 0);
  scene.add(new T.HemisphereLight(0xfff1dc, 0xe2ae93, 2));
  const sun = new T.DirectionalLight(0xffdeb2, 2.2);
  sun.position.set(-5, 9, 4);
  scene.add(sun);
  const wood = 0x79402c,
    oak = 0xc37842,
    green = 0x29564a,
    cream = 0xffe0ad;
  const cube = new T.BoxGeometry(),
    round = new T.CylinderGeometry(0.5, 0.5, 1, 24),
    ball = new T.SphereGeometry(0.5, 16, 12);
  const paints = new Map<number, T.MeshStandardMaterial>();
  function part(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    geometry: T.BufferGeometry = cube,
    parent: T.Object3D = scene,
  ) {
    if (!paints.has(color))
      paints.set(color, new T.MeshStandardMaterial({ color }));
    const mesh = new T.Mesh(geometry, paints.get(color));
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  part(0, -0.22, 0, 14.2, 0.4, 9.2, wood);
  for (let i = 0; i < 14; i++)
    for (let j = 0; j < 9; j++)
      part(
        i - 6.5,
        0,
        j - 4,
        0.99,
        0.05,
        0.99,
        (i + j) % 2 ? 0xe7bd91 : 0xca8666,
      );
  part(0, 2, -4.6, 14, 0.2 * 20, 0.2, 0xe6ae74);
  part(-7, 2, 0, 0.18, 4, 9, green);
  for (let x = -6; x <= 6; x += 2) {
    part(x, 2.55, -4.46, 1.8, 2.44, 0.1, wood);
    part(x, 2.55, -4.38, 1.62, 2.25, 0.1, 0x94bbc1);
    part(x, 2.55, -4.28, 0.08, 2.3, 0.1, cream);
    part(x, 2.7, -4.28, 1.65, 0.08, 0.1, cream);
    part(x, 1.31, -4.22, 1.95, 0.12, 0.5, oak);
  }
  function plant(x: number, y: number, z: number, s: number) {
    part(x, y + s * 0.24, z, s * 0.53, s * 0.48, s * 0.53, 0xad5231, round);
    for (let i = -2; i <= 2; i++)
      part(
        x + i * 0.15 * s,
        y + 0.75 * s,
        z + (i % 2) * s * 0.13,
        0.24 * s,
        0.88 * s,
        0.28 * s,
        i % 2 ? green : 0x608149,
        ball,
      ).rotation.z = -i * 0.4;
  }
  for (const x of [-5, 0, 5]) plant(x, 1.38, -4, 0.8);
  plant(-6, 0, 3.45, 1.5);
  plant(6, 0, -3.4, 1.6);
  for (let z = -3; z <= 3; z += 2) {
    part(-6.63, 2, z, 0.6, 0.13, 1.95, oak);
    for (let i = 0; i < 5; i++)
      part(
        -6.6,
        2.35,
        z - 0.7 + i * 0.34,
        0.37,
        0.52,
        0.26,
        [cream, oak, 0xa44127][i % 3],
      );
  }
  part(-2, 0.66, -1.55, 9, 1.32, 1.25, wood);
  for (let i = 0; i < 18; i++)
    part(-6.25 + i * 0.5, 0.69, -0.91, 0.45, 1, 0.06, oak);
  part(-2, 1.37, -1.55, 9.2, 0.16, 1.45, cream);
  part(-2, 0.19, -0.82, 9, 0.06, 0.08, 0xe6ae45);
  plant(2, 1.45, -1.55, 0.68);
  part(-2, 1.93, -1.6, 1.7, 0.96, 0.88, green);
  part(-2, 2.38, -1.6, 1.8, 0.17, 0.95, 0xe3a24c);
  for (const x of [-2.45, -2, -1.55])
    part(x, 2, -1.14, 0.25, 0.08, 0.25, cream, round).rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++)
    part(-5 + i * 0.47, 1.65, -1.55, 0.34, 0.4, 0.34, cream, round);
  const tables = [-4.5, 0, 4.5];
  for (const x of tables) {
    part(x, 0.55, 2.18, 0.24, 1.1, 0.24, wood, round);
    part(x, 0.09, 2.18, 0.88, 0.12, 0.88, wood, round);
    part(x, 1.1, 2.18, 1.94, 0.16, 1.94, oak, round);
    plant(x, 1.2, 2.18, 0.46);
    for (const side of [-1, 1]) {
      const a = x + side * 1.17;
      part(a, 0.61, 2.18, 0.78, 0.17, 0.8, green, round);
      part(a + side * 0.34, 1, 2.18, 0.13, 0.94, 0.76, wood);
      for (const b of [-0.26, 0.26])
        for (const d of [-0.26, 0.26])
          part(a + b, 0.32, 2.18 + d, 0.09, 0.62, 0.09, wood);
    }
  }
  const hero = new T.Group();
  scene.add(hero);
  hero.position.set(-0.5, 0, -3);
  const body = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: number,
    geo: T.BufferGeometry = ball,
  ) => part(x, y, z, w, h, d, col, geo, hero);
  body(0, 1.26, 0, 0.89, 1.25, 0.58, cream);
  body(0, 1.12, 0.15, 0.81, 0.99, 0.56, green, round);
  const hair = 0x44221e;
  body(0, 2, 0, 1.04, 1.1, 0.89, hair);
  body(0, 2, 0.19, 0.88, 0.86, 0.76, 0xf1ac75);
  body(-0.19, 2.37, 0.33, 0.68, 0.24, 0.41, hair).rotation.z = 0.32;
  body(0, 2.59, -0.13, 0.53, 0.52, 0.51, hair);
  const legs: T.Mesh[] = [],
    arms: T.Mesh[] = [];
  for (const s of [-1, 1]) {
    body(s * 0.18, 2, 0.544, 0.082, 0.125, 0.06, 0x251717);
    legs.push(body(s * 0.21, 0.42, 0, 0.28, 0.83, 0.3, 0x342727, round));
    arms.push(body(s * 0.44, 1.23, 0.06, 0.24, 0.83, 0.28, 0xe89a61));
  }
  for (const side of [-1, 1]) {
    body(side * 0.25, 1.91, 0.5, 0.14, 0.072, 0.038, 0xdb7857);
    body(side * 0.26, 1.39, 0.36, 0.055, 0.49, 0.045, 0xd9aa6a, cube);
    body(side * 0.25, 1.27, 0.39, 0.085, 0.085, 0.05, 0xffce74);
  }
  body(0, 1.82, 0.52, 0.13, 0.036, 0.032, 0x823526);
  for (const x of [-4, 0, 4]) {
    part(x, 4, -2.7, 0.045, 1.6, 0.045, wood, round);
    part(
      x,
      3.23,
      -2.7,
      1.22,
      0.48,
      1.22,
      green,
      new T.CylinderGeometry(0.17, 0.5, 1, 24),
    );
    part(x, 2.99, -2.7, 1.23, 0.075, 1.23, 0xdba54b, round);
    const lamp = part(x, 2.96, -2.7, 0.35, 0.36, 0.35, 0xffe2a0, ball);
    lamp.material = new T.MeshStandardMaterial({ color: 0xffefb9 });
  }
  const glow = new T.PointLight(0xffb358, 15, 8);
  glow.position.set(-1, 3.4, -1);
  scene.add(glow);
  for (const a of tables) {
    const shade = part(a, 0.034, 2.18, 3.88, 0.01, 2.2, wood, round);
    shade.material = new T.MeshStandardMaterial({
      transparent: true,
      opacity: 0.22,
      color: 0x492111,
    });
  }
  const guests = [0, 1].map((slot) => {
    const model = hero.clone();
    scene.add(model);
    model.scale.setScalar(0.88);
    const cup = part(0.38, 1.3, 0.46, 0.32, 0.28, 0.32, cream, round, model);
    const glasses = [-1, 1].map((side) => {
      const frame = part(
        side * 0.185,
        2,
        0.584,
        0.32,
        0.29,
        0.22,
        wood,
        new T.TorusGeometry(0.5, 0.054, 8, 20),
        model,
      );
      return frame;
    });
    const curls = Array.from({ length: 9 }, (_, i) =>
      part(
        Math.cos(i * 0.39) * 0.47,
        2.04 + Math.sin(i * 0.39) * 0.43,
        0.03,
        0.4,
        0.41,
        0.48,
        0x321d19,
        ball,
        model,
      ),
    );
    let id = -1,
      mode = "away",
      done = () => {};
    const seat = slot ? 3.33 : -3.33;
    const end = new T.Vector3(seat, 0, 2.18);
    const way = [new T.Vector3(7, 0, 0.22), new T.Vector3(seat, 0, 0.22), end];
    let step = 0;
    function show(person: number, callback: () => void) {
      id = person;
      done = callback;
      model.visible = true;
      model.position.copy(way[0]);
      step = 1;
      mode = "in";
      const shirt = [0xe99b21, 0x315483, 0xa03655, 0x6c4c86, 0x538e76][id];
      const head = [0x321d19, 0x281811, 0xccccbf, 0x563023, 0xf5e1c9][id];
      for (const [i, color] of [
        [0, shirt],
        [1, shirt],
        [2, head],
        [4, head],
        [5, head],
      ]) {
        const mesh = model.children[i] as T.Mesh;
        if (!paints.has(color))
          paints.set(color, new T.MeshStandardMaterial({ color }));
        mesh.material = paints.get(color)!;
      }
      glasses.forEach((m) => (m.visible = id === 2 || id === 4));
      curls.forEach((m) => (m.visible = id === 0));
      model.children[5].visible = id !== 1 && id !== 3;
    }
    function update(t: number, dt: number) {
      if (mode === "away") {
        model.visible = false;
        return;
      }
      const walking = mode === "in" || mode === "out";
      if (walking) {
        const delta = way[step].clone().sub(model.position);
        model.rotation.y = Math.atan2(delta.x, delta.z);
        if (delta.length() <= dt * 3) {
          model.position.copy(way[step]);
          step += mode === "in" ? 1 : -1;
          if (step === 3 || step < 0) {
            mode = step < 0 ? "away" : "sit";
            done();
          }
        } else model.position.addScaledVector(delta.normalize(), 3 * dt);
      } else {
        model.rotation.y = slot ? 1.25 : -1.25;
        model.position.y = -0.1;
      }
      const sip = mode === "sip" ? (1 + Math.sin(t * 0.006)) / 2 : 0;
      cup.visible = mode === "sip";
      cup.position.y = 1.28 + sip * 0.65;
      for (const i of [0, 1]) {
        const stride = walking ? Math.sin(t * 0.016 + i * Math.PI) * 0.55 : 0;
        const leg = model.children[7 + i * 3],
          arm = model.children[8 + i * 3];
        leg.rotation.x = walking ? stride : -1.4;
        leg.position.z = walking ? 0 : 0.33;
        leg.position.y = walking ? 0.42 : 0.84;
        arm.rotation.x = -stride - (i ? 1.4 * sip : 0);
        arm.position.y = 1.23 + (i ? sip * 0.42 : 0);
      }
    }
    return {
      show,
      update,
      sip: () => {
        mode = "sip";
      },
      exit: (callback: () => void) => {
        mode = "out";
        step = 1;
        done = callback;
      },
      hide: () => {
        mode = "away";
      },
    };
  });
  const free = (x: number, z: number) =>
    Math.abs(x) <= 6 &&
    Math.abs(z) <= 3.75 &&
    !(x < 3.25 && z > -2.75 && z < -0.25) &&
    !tables.some((a) => Math.abs(x - a) < 1.75 && Math.abs(z - 2.18) < 1.45) &&
    !(x > 5 && z < -2) &&
    !(x < -5 && z > 2);
  let path: T.Vector3[] = [],
    working = false;
  function route(x: number, z: number, work = false) {
    const start = hero.position
      .clone()
      .setY(0)
      .multiplyScalar(4)
      .round()
      .multiplyScalar(0.25);
    const queue = [[start]],
      seen = new Set<string>();
    for (let i = 0; i < queue.length; i++) {
      const trail = queue[i],
        p = trail[trail.length - 1];
      if (Math.hypot(p.x - x, p.z - z) < 0.22) {
        path = trail;
        working = work;
        return;
      }
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const u = p.x + a / 4,
          v = p.z + b / 4,
          key = u + "," + v;
        if (!seen.has(key) && free(u, v)) {
          seen.add(key);
          queue.push([...trail, new T.Vector3(u, 0, v)]);
        }
      }
    }
  }
  const bench = () => {
    if (!arrival) route(-0.5, -3, true);
  };
  canvas.onpointerdown = (e) => {
    if (arrival) return;
    const r = canvas.getBoundingClientRect(),
      ray = new T.Raycaster();
    const u = ((e.clientX - r.left) / r.width) * 2 - 1,
      v = 1 - ((e.clientY - r.top) / r.height) * 2;
    ray.setFromCamera(
      matchMedia("(orientation: portrait)").matches
        ? new T.Vector2(-v, u)
        : new T.Vector2(u, v),
      camera,
    );
    const hit = ray.intersectObjects(scene.children)[0]?.point;
    if (!hit) return;
    if (hit.y > 0.4 && hit.x < 2.7 && hit.z < -0.7 && hit.z > -2.4) bench();
    else route(hit.x, hit.z);
  };
  let last = 0;
  let arrival: (() => void) | undefined;
  renderer.setAnimationLoop((t) => {
    const dt = Math.min(0.08, (t - last) / 1000);
    last = t;
    const p = hero.position;
    if (path.length) {
      const delta = path[0].clone().sub(p);
      if (delta.length() <= dt * 4) {
        p.copy(path.shift()!);
        if (!path.length && arrival) {
          hero.rotation.y = 0;
          const cb = arrival;
          arrival = undefined;
          cb();
        } else if (!path.length && working) {
          hero.rotation.y = 0;
          working = false;
          open();
        }
      } else {
        hero.rotation.y = Math.atan2(delta.x, delta.z);
        p.addScaledVector(delta.normalize(), dt * 4);
      }
    }
    for (let i = 0; i < 2; i++) {
      const phase = path.length ? Math.sin(t * 0.015 + i * Math.PI) : 0;
      legs[i].rotation.x = phase * 0.57;
      arms[i].rotation.x = -phase * 0.55;
    }
    hero.position.y = 0.012 * Math.sin(t * 0.004);
    guests.forEach((g) => g.update(t, dt));
    if (canvas.parentElement?.querySelector("section"))
      station.draw(renderer, t);
    else renderer.render(scene, camera);
  });
  const resize = () => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  };
  resize();
  window.addEventListener("resize", resize);
  return {
    station,
    bench,
    guests,
    visit(slot: number, cb: () => void) {
      arrival = cb;
      route(slot ? 3.25 : -3.25, 0.5);
    },
  };
}
