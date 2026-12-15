const PING = 3.305785;
const VERSIONS = {
  0: { short: '現況', name: '現況', desc: '碎石拼花客廳，沙發、鋼琴，車庫停機車' },
  3: { short: '方案 3', name: '方案 3・整體設計版', desc: '木色加米白、高低隔間櫃，坐在辦公桌斜看大門' },
  4: {
    short: '方案 4',
    name: '方案 4・試做版',
    desc: '方案 3 的房子，電視牆的懸空矮櫃南端改圓角、中間兩扇門上緣下彎，外套櫃和隔屏換成試做版（圓角、鞋子斜放、隔屏深 27）',
  },
};
const ROOM_BY_FLOOR = {
  tile_1164: { name: '廚房', en: 'Kitchen', mat: '白色方磚' },
  tile_1142: { name: '衛浴', en: 'Bathroom', mat: '磁磚' },
  stone_1105: { name: '客廳', en: 'Living room', mat: '碎石拼花' },
  wood_15_2: { name: '客廳', en: 'Living room', mat: '木地板' },
  stone_1056: { name: '車庫', en: 'Garage', mat: '花崗岩磚' },
};
const ROOM_ORDER = ['廚房', '衛浴', '客廳', '車庫'];
const CUT_H = 120;

const stage = document.getElementById('stage');
const msg = document.getElementById('msg');
let data,
  renderer,
  scene,
  camera,
  controls,
  world,
  current = 0,
  view = 'bird';
const layers = { wallMats: [] };
const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), CUT_H);

// ---------- procedural floor textures
function canvasTex(size, draw, worldSize) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / worldSize, 1 / worldSize);
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 4;
  return t;
}
// the lights add up to about 1.2 on a floor: this tint brings the lit floor back to the sample's colour
const WOOD_LIT = [0.82, 0.83, 0.9];
function rng(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
const TEX = {
  stone_1105: () =>
    canvasTex(
      512,
      (g, s) => {
        // terrazzo
        const r = rng(53);
        g.fillStyle = '#efe9e3';
        g.fillRect(0, 0, s, s);
        const cols = ['#1d1f22', '#1d1f22', '#c8613f', '#e39b7b', '#8d939a', '#b8bcc0', '#6b3b2a'];
        for (let i = 0; i < 260; i++) {
          const x = r() * s,
            y = r() * s,
            rad = 5 + r() * 16,
            n = 4 + ((r() * 3) | 0);
          g.fillStyle = cols[(r() * cols.length) | 0];
          g.beginPath();
          for (let k = 0; k < n; k++) {
            const a = (k / n) * 6.283 + r() * 0.5,
              rr = rad * (0.55 + r() * 0.45);
            g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
          }
          g.fill();
        }
      },
      160,
    ),
  wood_15_2: () => {
    // the owner's PVC plank sample, white-balanced on A4 paper: light greige oak, about #d7cebc (darkest grain #bbb09f, lightest #ede5d4)
    const t = canvasTex(
      1024,
      (g, s) => {
        const r = rng(7),
          rows = 24,
          ph = s / rows;
        for (let row = 0; row < rows; row++) {
          let x = -r() * s;
          while (x < s) {
            const len = s * (1.2 + r() * 1.5),
              l = 76 + r() * 6,
              sat = 21 + r() * 8;
            g.fillStyle = `hsl(40 ${sat}% ${l}%)`;
            g.fillRect(x, row * ph, len, ph);
            for (let k = 0; k < 7; k++) {
              // streaky grain along the strip
              g.strokeStyle = `rgba(${r() > 0.45 ? '125,105,85' : '255,255,255'},${0.06 + r() * 0.1})`;
              g.lineWidth = 0.5 + r() * 1.4;
              const yy = row * ph + 2 + r() * (ph - 4);
              g.beginPath();
              g.moveTo(x, yy);
              g.lineTo(x + len, yy + (r() - 0.5) * 2);
              g.stroke();
            }
            g.fillStyle = 'rgba(110,90,70,.18)';
            g.fillRect(x, row * ph, 1, ph);
            x += len;
          }
          g.fillStyle = 'rgba(120,100,80,.16)';
          g.fillRect(0, row * ph, s, 1);
        }
      },
      150,
    );
    t.rotation = Math.PI / 2; // strips follow the long (north–south) axis
    return t;
  },
  tile_1164: () =>
    canvasTex(
      512,
      (g, s) => {
        // kitchen floor: beige-grey 40 cm tiles, thin dark joints (photo)
        const r = rng(64);
        g.fillStyle = '#c9c3b9';
        g.fillRect(0, 0, s, s);
        for (let i = 0; i < 260; i++) {
          g.fillStyle = `rgba(${r() > 0.5 ? '236,232,224' : '150,142,130'},.07)`;
          g.beginPath();
          g.ellipse(r() * s, r() * s, 8 + r() * 40, 5 + r() * 20, r() * 3, 0, 6.3);
          g.fill();
        }
        g.strokeStyle = '#4c463f';
        g.lineWidth = 3;
        for (let i = 0; i <= 2; i++) {
          g.beginPath();
          g.moveTo((i * s) / 2, 0);
          g.lineTo((i * s) / 2, s);
          g.moveTo(0, (i * s) / 2);
          g.lineTo(s, (i * s) / 2);
          g.stroke();
        }
      },
      80,
    ),
  tile_1142: () =>
    canvasTex(
      256,
      (g, s) => {
        // bathroom floor: white 20 cm tiles, grey-brown joints (photo)
        g.fillStyle = '#efefec';
        g.fillRect(0, 0, s, s);
        const r = rng(3);
        g.globalAlpha = 0.05;
        for (let i = 0; i < 900; i++) {
          g.fillStyle = r() > 0.5 ? '#8f969a' : '#fff';
          g.fillRect(r() * s, r() * s, 6 + r() * 20, 1);
        }
        g.globalAlpha = 1;
        g.strokeStyle = '#938d84';
        g.lineWidth = 2.5;
        for (let i = 0; i <= 2; i++) {
          g.beginPath();
          g.moveTo((i * s) / 2, 0);
          g.lineTo((i * s) / 2, s);
          g.moveTo(0, (i * s) / 2);
          g.lineTo(s, (i * s) / 2);
          g.stroke();
        }
      },
      40,
    ),
  stone_1056: () =>
    canvasTex(
      512,
      (g, s) => {
        const r = rng(11);
        g.fillStyle = '#b3b5b7';
        g.fillRect(0, 0, s, s);
        for (let i = 0; i < 2600; i++) {
          g.fillStyle = ['#9a9c9e', '#c9cacb', '#8a8c8f', '#d6d7d8'][(r() * 4) | 0];
          g.globalAlpha = 0.6;
          g.fillRect(r() * s, r() * s, 1 + r() * 3, 1 + r() * 3);
        }
        g.globalAlpha = 1;
      },
      150,
    ),
};
// ---------- textures made from the owner's photos
const PHOTOS = {};
function loadPhoto(key, url) {
  return fetch(url)
    .then(r => {
      if (!r.ok) throw new Error(r.status);
      return r.blob();
    })
    .then(createImageBitmap)
    .then(bmp => {
      const c = document.createElement('canvas');
      c.width = bmp.width;
      c.height = bmp.height;
      c.getContext('2d').drawImage(bmp, 0, 0);
      PHOTOS[key] = c;
    })
    .catch(err => console.warn('photo texture not loaded:', url, err));
}
function photoTex(key, worldSize) {
  if (!PHOTOS[key]) return null;
  const t = new THREE.CanvasTexture(PHOTOS[key]);
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = 8;
  if (worldSize) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / worldSize, 1 / worldSize);
  }
  return t;
}
const PHOTO_FLOOR = { stone_1105: 'mosaic', stone_1056: 'granite' }; // 1 texture = 120 cm
const texCache = {};
const floorTex = k => texCache[k] || (texCache[k] = photoTex(PHOTO_FLOOR[k], 120) || (TEX[k] ? TEX[k]() : null));

// Horizontal lap siding on the garage wall
const BOARD = 15;
function sidingCanvas(ext) {
  if (sidingCanvas[!!ext]) return sidingCanvas[!!ext];
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 64);
  (ext ? ['#e2d1a6', '#d8c698', '#9c8b62', '#c6b486'] : ['#c1bda4', '#b6b298', '#87836c', '#a19d85']).forEach((c, i) =>
    grad.addColorStop([0, 0.85, 0.86, 1][i], c),
  );
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 64);
  const r = rng(29);
  g.globalAlpha = 0.05;
  for (let i = 0; i < 140; i++) {
    g.fillStyle = r() > 0.5 ? '#fff' : '#6d6b5c';
    g.fillRect(r() * 256, r() * 54, 10 + r() * 50, 1);
  }
  return (sidingCanvas[!!ext] = c);
}
function sidingMat(len, z0, z1, ext) {
  const t = new THREE.CanvasTexture(sidingCanvas(ext));
  t.encoding = THREE.sRGBEncoding;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  t.repeat.set(len / 120, (z1 - z0) / BOARD);
  t.offset.y = (z0 / BOARD) % 1;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, clippingPlanes: [], clipShadows: true });
  layers.wallMats.push(m);
  return m;
}

// ---------- helpers ----------
const color = (i, fallback = '#d9d6d0') => {
  const c = data.cols[i];
  return c ? c : fallback;
};
const mats = {};
function mat(c, opts = {}) {
  const key = c + JSON.stringify(opts);
  if (!mats[key]) {
    const o = { ...opts };
    if (o.emissive) o.emissive = new THREE.Color(o.emissive).convertSRGBToLinear();
    mats[key] = new THREE.MeshStandardMaterial({ color: new THREE.Color(c).convertSRGBToLinear(), roughness: 0.78, metalness: 0, ...o });
  }
  return mats[key];
}
const edgeMat = new THREE.LineBasicMaterial({ color: 0x1d2329, transparent: true, opacity: 0.22 });
function box(w, h, d, material, edges = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.castShadow = m.receiveShadow = true;
  if (edges) m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), edgeMat));
  return m;
}
// Plan (x, y) in cm -> world
function place(obj, it, cx, cy) {
  obj.position.x = it.x - cx;
  obj.position.z = it.y - cy;
  obj.rotation.y = (-it.a * Math.PI) / 180;
}

// ---------- furniture: simple part-based models ----------
const shade = (c, f) => '#' + new THREE.Color(c).multiplyScalar(f).getHexString();
const lum = c => {
  const k = new THREE.Color(c);
  return 0.3 * k.r + 0.59 * k.g + 0.11 * k.b;
};
function P(g, geo, c, x, y, z, opts) {
  const m = new THREE.Mesh(geo, typeof c === 'string' ? mat(c, opts) : c);
  m.position.set(x, y, z);
  g.add(m);
  return m;
}
// Box whose bottom sits at y
function B(g, w, h, d, c, x = 0, y = 0, z = 0, r = 0) {
  w = Math.max(w, 0.3);
  h = Math.max(h, 0.3);
  d = Math.max(d, 0.3);
  const rr = Math.min(r, w / 2 - 0.05, h / 2 - 0.05, d / 2 - 0.05);
  const geo = rr > 0.4 && THREE.RoundedBoxGeometry ? new THREE.RoundedBoxGeometry(w, h, d, 3, rr) : new THREE.BoxGeometry(w, h, d);
  return P(g, geo, c, x, y + h / 2, z);
}
function Cyl(g, r1, r2, h, c, x = 0, y = 0, z = 0, seg = 20) {
  return P(g, new THREE.CylinderGeometry(r1, r2, h, seg), c, x, y + h / 2, z);
}
const seam = '#2a2f35';
function legs(g, w, d, h, c, t = 4, inset = 3) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(g, t, h, t, c, sx * (w / 2 - inset - t / 2), 0, sz * (d / 2 - inset - t / 2));
}
