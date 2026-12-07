import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function counter() {
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-8, 8, 5, -5, 0.1, 60);
  camera.position.set(0, 18, 18);
  camera.lookAt(0, 0, 0);
  const light = new T.DirectionalLight(0xffe5bd, 2.1);
  light.position.set(-5, 9, 5);
  scene.add(light, new T.HemisphereLight(0xfff8ed, 0xdb996b, 1.85));
  const cream = 0xfff2cd,
    brass = 0xd49b4e,
    green = 0x25554c;
  const round = new T.CylinderGeometry(0.5, 0.5, 1, 40);
  const box = new RoundedBoxGeometry(1, 1, 1, 2, 0.07);
  const ring = new T.TorusGeometry(0.5, 0.026, 10, 48);
  function make(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    geometry: T.BufferGeometry = box,
    parent: T.Object3D = scene,
  ) {
    const mesh = new T.Mesh(
      geometry,
      new T.MeshStandardMaterial({
        color,
        roughness: 0.47,
        metalness: color === brass ? 0.48 : 0,
      }),
    );
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function group(x: number, z: number) {
    const g = new T.Group();
    g.position.set(x, 0, z);
    scene.add(g);
    return g;
  }
  function shadow(x: number, z: number, w: number, d: number) {
    const pad = make(x, 0.015, z, w, 0.01, d, 0x361d11, round);
    pad.material.transparent = true;
    pad.material.opacity = 0.28;
  }
  for (let i = 0; i < 13; i++) {
    const plank = make(
      i * 1.3 - 7.8,
      -0.16,
      0,
      1.31,
      0.31,
      19,
      [0xb97245, 0xc08152, 0xb87549][i % 3],
      new T.BoxGeometry(),
    );
    const tex = document.createElement("canvas");
    tex.width = 128;
    tex.height = 512;
    const ctx = tex.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, 128, 512);
    ctx.strokeStyle = "#69280b24";
    for (let j = 0; j < 95; j++) {
      ctx.beginPath();
      ctx.moveTo(j * 1.4, 0);
      ctx.bezierCurveTo(
        j * 1.4 + Math.sin(j) * 12,
        135,
        j * 1.4 - 7,
        235,
        j * 1.4,
        512,
      );
      ctx.stroke();
    }
    plank.material.map = new T.CanvasTexture(tex);
  }
  make(0, 0.04, -5.1, 17, 0.15, 6.8, green);
  make(0, 0.16, -1.77, 17, 0.12, 0.1, brass);
  const ingredients = Array.from({ length: 8 }, (_, i) => {
    const x = (i - 3.5) * 1.955;
    const g = group(x, -2.97);
    shadow(x + 0.09, -2.85, 1.4, 1.35);
    if (i < 4) {
      make(
        0,
        0.72,
        0,
        1.18,
        1.06,
        1.18,
        [0x4b2317, 0x843b21, 0xfff9ee, 0xbd582b][i],
        round,
        g,
      );
      make(0, 1.26, 0, 1.21, 0.14, 1.21, brass, round, g);
      make(0, 1.39, 0, 0.32, 0.18, 0.32, 0x673621, round, g);
      make(0, 0.68, 0.55, 0.62, 0.42, 0.09, cream, box, g);
      make(0, 0.68, 0.61, 0.27, 0.27, 0.05, green, round, g).rotation.x =
        Math.PI / 2;
    } else if (i < 6) {
      make(0, 0.8, 0, 1, 1.28, 0.86, cream, box, g);
      make(0, 0.64, 0, 1.02, 0.65, 0.88, i === 4 ? 0x4e8398 : 0xb36b32, box, g);
      make(0, 1.52, 0, 0.92, 0.21, 0.68, cream, box, g);
      make(0.2, 1.7, 0, 0.31, 0.16, 0.31, green, round, g);
    } else {
      make(0, 0.27, 0, 1.57, 0.18, 1.56, cream, round, g);
      for (let j = 0; j < 3; j++) slice(g, 0, 0.48 + j * 0.19, 0, i === 7);
    }
    return g;
  });
  function slice(g: T.Group, x: number, y: number, z: number, cheese: boolean) {
    const base = make(
      x,
      y,
      z,
      1.24,
      cheese ? 0.085 : 0.18,
      1.28,
      cheese ? 0xffbe32 : 0xa94e1c,
      box,
      g,
    );
    if (!cheese) make(x, y + 0.095, z, 1.1, 0.035, 1.12, 0xffcf83, box, g);
    else
      for (const a of [-0.32, 0.21])
        make(
          x + a,
          y + 0.05,
          z + a * 0.8,
          0.16,
          0.01,
          0.16,
          0xd4831d,
          round,
          g,
        );
    return base;
  }
  const x = -3.58,
    z = 1.12;
  shadow(x + 0.13, z + 0.12, 3.6, 3.38);
  make(x, 0.09, z, 3.38, 0.13, 3.38, cream, round);
  make(x, 0.17, z, 3.03, 3.03, 0.75, brass, ring).rotation.x = Math.PI / 2;
  const profile = [
    [0, 0.17],
    [0.69, 0.17],
    [0.96, 0.54],
    [1.04, 1.25],
    [0.95, 1.25],
    [0.84, 0.55],
    [0.56, 0.29],
    [0, 0.29],
  ];
  make(
    x,
    0,
    z,
    1,
    1,
    1,
    cream,
    new T.LatheGeometry(
      profile.map(([r, y]) => new T.Vector2(r, y)),
      48,
    ),
  );
  make(
    x + 1.12,
    0.75,
    z,
    1,
    0.82,
    1,
    cream,
    new T.TorusGeometry(0.48, 0.115, 12, 32),
  );
  make(x, 1.25, z, 2, 2, 1, brass, ring).rotation.x = Math.PI / 2;
  const liquid = make(x, 1, z, 1.86, 0.03, 1.86, 0x72351c, round);
  const dust = Array.from({ length: 22 }, (_, i) =>
    make(
      x + Math.cos(i * 4) * 0.15 * Math.sqrt(i),
      1,
      z + Math.sin(i * 4) * 0.15 * Math.sqrt(i),
      0.055,
      0.022,
      0.055,
      0x793e1d,
      round,
    ),
  );
  const steam = Array.from({ length: 6 }, () => {
    const m = make(
      x,
      1,
      z,
      0.14,
      0.4,
      0.14,
      0xffffff,
      new T.SphereGeometry(0.5, 10, 8),
    );
    m.material.transparent = true;
    return m;
  });
  shadow(3.74, z + 0.15, 4.9, 3.47);
  make(3.58, 0.12, z, 4.83, 0.2, 3.36, green, round);
  make(3.58, 0.23, z, 4.5, 0.07, 3.06, cream, round);
  const slices = Array.from({ length: 3 }, (_, j) => {
    const g = group(3.58, z);
    g.rotation.y = 0.18 - j * 0.23;
    slice(g, 0, 0.39, 0, false);
    const topping = new T.Group();
    g.add(topping);
    slice(topping, 0, 0.56, 0, true);
    return { g, topping };
  });
  let temperature = 0;
  function update(a: number[], heat: number, toast: number) {
    temperature = heat;
    const [coffee, cocoa, , spice, milk, oat, bread, cheese] = a;
    const volume = coffee + cocoa + milk + oat;
    liquid.visible = volume > 0;
    liquid.position.y = 0.79 + volume * 0.08;
    liquid.material.color.setHex(
      coffee || cocoa
        ? milk || oat
          ? 0xc58853
          : cocoa
            ? 0x693016
            : 0x3e1c11
        : 0xfff4cf,
    );
    dust.forEach((m, i) => {
      m.visible = !!spice && i < spice * 8;
      m.position.y = liquid.position.y + 0.03;
    });
    slices.forEach(({ g, topping }, i) => {
      g.visible = i < bread;
      g.position.x = 3.58 + (i - (bread - 1) / 2) * 1.29;
      topping.visible = i < cheese;
      const face = g.children[1] as T.Mesh<
        T.BufferGeometry,
        T.MeshStandardMaterial
      >;
      face.material.color
        .setHex(0xffd895)
        .lerp(new T.Color(0x351608), Math.pow(toast / 100, 2));
    });
  }
  function draw(renderer: T.WebGLRenderer, t: number) {
    steam.forEach((m, i) => {
      const f = (t / 1900 + i / 6) % 1;
      m.visible = temperature > 20 && liquid.visible;
      m.material.opacity = 0.25 * Math.sin(f * Math.PI);
      m.position.set(
        x + Math.sin(i * 2 + f * 3) * 0.45,
        liquid.position.y + 0.2 + f * 1.1,
        z,
      );
    });
    renderer.render(scene, camera);
  }
  function move(i: number, dx: number, dy: number) {
    const g = ingredients[i];
    g.position.set(
      (i - 3.5) * 1.955 + dx,
      dx || dy ? 0.32 : 0,
      -2.97 + dy * Math.SQRT2,
    );
    g.rotation.z = dx || dy ? -0.36 : 0;
  }
  return { update, draw, move };
}
