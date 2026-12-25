// ---------- scene ----------
function init() {
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.localClippingEnabled = true;
  stage.prepend(renderer.domElement);

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe4e9ec);
  scene.fog = new THREE.Fog(0xe4e9ec, 3500, 7000);
  camera = new THREE.PerspectiveCamera(42, 1, 5, 20000);
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.addEventListener('start', () => {
    seated = false;
  });
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minDistance = 40;
  controls.maxDistance = 5000;
  controls.addEventListener('change', render);

  const hemi = new THREE.HemisphereLight(0xffffff, 0xdddddd, 0.9); // neutral lights: colours on screen stay close to their swatches
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 0.35);
  LIGHTS.hemi = hemi;
  LIGHTS.sun = sun;
  sun.position.set(700, 1400, 500);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -1000, right: 1000, top: 1000, bottom: -1000, near: 100, far: 4000 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 1.5;
  scene.add(sun);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(8000, 8000), new THREE.MeshStandardMaterial({ color: 0xdfe3e0, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1;
  ground.receiveShadow = true;
  scene.add(ground);
  const grid = new THREE.GridHelper(6000, 60, 0xc5cbc8, 0xcfd5d2);
  grid.position.y = -0.5;
  scene.add(grid);

  new ResizeObserver(resize).observe(stage);
  (function tick() {
    requestAnimationFrame(tick);
    if (controls.update()) render();
  })();
  if (THREE.TransformControls) {
    // move / rotate gizmo for the selected piece
    gizmo = new THREE.TransformControls(camera, renderer.domElement);
    gizmo.setSize(0.9);
    gizmo.setSpace('world');
    gizmo.setRotationSnap(THREE.MathUtils.degToRad(15));
    let before = null;
    gizmo.addEventListener('dragging-changed', e => {
      controls.enabled = !e.value;
      if (e.value) {
        markHome(selSet);
        before = snapOf(selSet);
      } else if (before) {
        const after = snapOf(selSet);
        if (changed(before, after)) record({ tf: [before, after] });
        before = null;
      }
    });
    gizmo.addEventListener('change', render);
    gizmo.addEventListener('objectChange', () => {
      if (pickedItem) {
        pickedItem.userData.moved = true;
        showChip(pickedItem);
      }
    });
    scene.add(gizmo);
  }
  renderer.domElement.addEventListener('pointerdown', e => {
    downAt = [e.clientX, e.clientY];
    downOnGizmo = !!(gizmo && gizmo.axis);
    closeCtx();
  });
  renderer.domElement.addEventListener('pointerup', pick);
  renderer.domElement.addEventListener('pointermove', e => {
    if (meas.on && meas.pts.length === 1 && e.buttons === 0) {
      const q = measurePoint(e);
      if (q) drawMeasure([meas.pts[0], q]);
    }
  });
  renderer.domElement.addEventListener('dblclick', e => {
    const it = itemAt(e),
      k = it
        ? detailOf(it.userData.name)
        : current >= 3 &&
          ray.intersectObjects(
            world.group.children.filter(o => o.userData.woodFloor && o.visible),
            false,
          ).length &&
          'floor';
    if (k) location.hash = k;
  }); // double-click a cabinet that has a detail page, or the wood floor
  renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());
  renderer.domElement.addEventListener('wheel', closeCtx, { passive: true });
}
let downAt = null;
const ray = new THREE.Raycaster(),
  ndc = new THREE.Vector2();
const shown = o => !o || (o.visible && shown(o.parent)); // the raycaster also hits things inside a hidden group
// the raycaster also hits the cut-off top of the walls: not a hit where the material is clipped away (owner 2026-12-25)
const cutAway = h => {
  const m = Array.isArray(h.object.material) ? h.object.material[h.face ? h.face.materialIndex : 0] : h.object.material;
  return !!(m && m.clippingPlanes && m.clippingPlanes.some(q => q.distanceToPoint(h.point) < 0));
};
function itemAt(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, (-(e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(world.group.children, true).filter(h => h.object.userData.pick && shown(h.object) && !cutAway(h));
  const solid = hits.filter(h => h.object.userData.pick.userData.state !== 'faded'); // see through faded walls
  let hit = solid[0] || hits[0];
  const win = h => /^窗戶/.test(h.object.userData.pick.userData.name || '');
  if (hit && win(hit))
    hit = solid.find(h => !win(h) && !/wall/.test(h.object.userData.pick.userData.kind) && !h.object.userData.pick.userData.garden) || hit; // see through windows to indoor furniture
  return hit ? hit.object.userData.pick : null;
}
let pickedItem = null,
  gizmo = null,
  downOnGizmo = false,
  gizmoMode = 'translate',
  pivot = null,
  selSet = [];
function pick(e) {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 4 || downOnGizmo) return;
  if (meas.on) {
    if (e.button === 0) measureClick(e);
    return;
  }
  const item = itemAt(e);
  if (e.button === 2) {
    if (item) openCtx(e, item);
    return;
  }
  if (e.button !== 0) return;
  select(item);
}
// The selection = the piece
const furnitureOf = () => world.group.children.filter(c => c.userData.name && c.userData.kind !== 'wall' && c !== pivot);
function boxOf(o) {
  return new THREE.Box3().setFromObject(o);
}
function collectSet(item) {
  const all = furnitureOf().filter(c => c.userData.state !== 'hidden'),
    set = new Set([item]);
  if (item.userData.groupId) for (const c of all) if (c.userData.groupId === item.userData.groupId) set.add(c);
  let grew = true;
  while (grew) {
    // add things resting on / inside anything already selected (repeat for stacks)
    grew = false;
    for (const base of [...set]) {
      const b = boxOf(base);
      if (b.isEmpty()) continue;
      const area = (b.max.x - b.min.x) * (b.max.z - b.min.z);
      for (const c of all) {
        if (set.has(c) || c.userData.fixedIn) continue; // built into another piece: does not ride along
        const cb = boxOf(c);
        if (cb.isEmpty()) continue;
        const cx = (cb.min.x + cb.max.x) / 2,
          cz = (cb.min.z + cb.max.z) / 2;
        const inside = cx > b.min.x - 3 && cx < b.max.x + 3 && cz > b.min.z - 3 && cz < b.max.z + 3;
        const above = cb.min.y > b.min.y + 1,
          smaller = (cb.max.x - cb.min.x) * (cb.max.z - cb.min.z) <= area * 1.05;
        if (inside && above && smaller) {
          set.add(c);
          grew = true;
        }
      }
    }
  }
  return [...set];
}
function releasePivot() {
  if (gizmo) gizmo.detach();
  if (!pivot) return;
  for (const o of [...pivot.children]) world.group.attach(o);
  pivot.parent.remove(pivot);
  pivot = null;
}
function select(item) {
  releasePivot();
  pickedItem = item;
  selSet = [];
  const el = document.getElementById('picked');
  if (!item) {
    el.hidden = true;
    render();
    return;
  }
  if (gizmo && item.userData.kind !== 'wall') {
    selSet = collectSet(item);
    if (selSet.length > 1) {
      // move the whole set: parent it to a pivot at the clicked piece
      pivot = new THREE.Group();
      world.group.add(pivot);
      pivot.position.copy(item.position);
      pivot.updateMatrixWorld(true);
      for (const o of selSet) pivot.attach(o);
      gizmo.attach(pivot);
    } else gizmo.attach(item);
    setGizmoMode(gizmoMode);
  }
  showChip(item);
  render();
}
function setGizmoMode(m) {
  gizmoMode = m;
  if (!gizmo) return;
  gizmo.setMode(m);
  gizmo.showX = m === 'translate';
  gizmo.showZ = m === 'translate';
  gizmo.showY = m === 'rotate'; // slide on the floor, or turn around the vertical axis
  if (pickedItem) showChip(pickedItem);
}
function showChip(item) {
  const u = item.userData,
    el = document.getElementById('picked'),
    furn = u.kind !== 'wall' && gizmo;
  const moved = selSet.some(o => o.userData.moved) || u.moved;
  el.innerHTML =
    `<b>${esc(u.name)}</b><span>${u.size}${selSet.length > 1 ? `・連同上面 ${selSet.length - 1} 件` : ''}</span>` +
    (furn
      ? `<button type="button" data-tf="translate" aria-pressed="${gizmoMode === 'translate'}">移動</button><button type="button" data-tf="rotate" aria-pressed="${gizmoMode === 'rotate'}">旋轉</button>` +
        `<button type="button" data-turn="90">轉 90°</button>${moved ? '<button type="button" data-reset>還原位置</button>' : ''}`
      : '') +
    `<button type="button" data-st="hidden">隱藏</button><button type="button" data-st="faded">半透明</button>` +
    (detailOf(u.name) ? `<button type="button" data-detail="${detailOf(u.name)}" class="go">看細節 →</button>` : '');
  el.hidden = false;
}

// ---------- undo / redo (per version) ----------
function snapOf(list) {
  world.group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(world.group.matrixWorld).invert();
  return list.map(o => {
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld),
      p = new THREE.Vector3(),
      q = new THREE.Quaternion(),
      sc = new THREE.Vector3();
    m.decompose(p, q, sc);
    return { o, p, q };
  });
}
const changed = (a, b) => a.some((x, i) => x.p.distanceTo(b[i].p) > 0.01 || x.q.angleTo(b[i].q) > 1e-4);
function markHome(list) {
  const sn = snapOf(list);
  sn.forEach(x => {
    if (!x.o.userData.home) x.o.userData.home = { p: x.p, q: x.q };
  });
}
function applySnap(sn) {
  for (const { o, p, q } of sn) {
    o.position.copy(p);
    o.quaternion.copy(q);
    o.userData.moved = !!(o.userData.home && (o.userData.home.p.distanceTo(p) > 0.01 || o.userData.home.q.angleTo(q) > 1e-4));
  }
}
function record(step) {
  (world.history || (world.history = [])).push(step);
  world.future = [];
  updateUndoButtons();
}
function undo(redo) {
  const from = redo ? world.future : world.history,
    to = redo ? world.history : world.future;
  if (!from || !from.length) return;
  const step = from.pop();
  (redo ? world.history || (world.history = []) : world.future || (world.future = [])).push(step);
  select(null);
  if (step.tf) applySnap(step.tf[redo ? 1 : 0]);
  if (step.tvf) setTvFront(step.tvf[redo ? 1 : 0]);
  if (step.divider) Object.assign(world, redo ? step.divider.to : step.divider.was);
  if (step.floor) {
    setFloor(step.floor[redo ? 1 : 0]);
    renderRooms();
  }
  if (step.st && step.plan) runSteps(step.st, redo);
  else if (step.st) for (const [it, a, b] of step.st) setState(it, redo ? b : a, false);
  applyToggles();
  renderHidden();
  updateUndoButtons();
  render();
}
function updateUndoButtons() {
  document.getElementById('undoBtn').disabled = !(world.history && world.history.length);
  document.getElementById('redoBtn').disabled = !(world.future && world.future.length);
}
function changeState(items, st) {
  // a user action: change state and remember it
  const steps = items.map(it => [it, it.userData.state || 'normal', st]).filter(([, a, b]) => a !== b);
  if (!steps.length) return;
  for (const [it] of steps) setState(it, st, false);
  record({ st: steps });
}

// ---------- hide individual items
const ICON_EYE_OFF =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.7 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="M2 2l20 20"/></svg>';
const ICON_EYE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ctxEl = document.getElementById('ctx'),
  hiddenEl = document.getElementById('hiddenList');
let ctxItem = null;
const ICON_HALF =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg>';
const STATES = [
  ['hidden', '隱藏', ICON_EYE_OFF],
  ['faded', '半透明 50%', ICON_HALF],
  ['normal', '正常', ICON_EYE],
];
function openCtx(e, item) {
  ctxItem = item;
  const cur = item.userData.state || 'normal';
  const n = item.userData.kind === 'wall' ? 1 : collectSet(item).length;
  ctxEl.innerHTML =
    `<div class="t">${esc(item.userData.name)}${n > 1 ? `・整組 ${n} 件` : ''}</div>` +
    STATES.map(([k, label, icon]) => `<button type="button" data-st="${k}" aria-pressed="${k === cur}">${icon}${label}</button>`).join('');
  ctxEl.hidden = false;
  const r = stage.getBoundingClientRect();
  ctxEl.style.left = Math.max(8, Math.min(e.clientX - r.left, r.width - ctxEl.offsetWidth - 8)) + 'px';
  ctxEl.style.top = Math.max(8, Math.min(e.clientY - r.top, r.height - ctxEl.offsetHeight - 8)) + 'px';
  ctxEl.querySelector('[aria-pressed="true"]').focus();
}
function closeCtx() {
  ctxEl.hidden = true;
  ctxItem = null;
}
ctxEl.addEventListener('click', e => {
  const b = e.target.closest('[data-st]');
  if (b && ctxItem) {
    changeWhole(ctxItem, b.dataset.st);
    closeCtx();
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (meas.on) return setMeasure(false);
    closeCtx();
    select(null);
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    undo(e.shiftKey);
  } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
    e.preventDefault();
    undo(true);
  }
});
document.getElementById('picked').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || !pickedItem) return;
  const it = pickedItem,
    moving = pivot || it;
  if (b.dataset.detail) {
    location.hash = b.dataset.detail;
    return;
  }
  if (b.dataset.st) {
    changeWhole(it, b.dataset.st);
    return;
  }
  if (b.dataset.tf) {
    setGizmoMode(b.dataset.tf);
    return;
  }
  if (b.dataset.turn) {
    markHome(selSet);
    const before = snapOf(selSet);
    moving.rotation.y -= Math.PI / 2;
    moving.updateMatrixWorld(true);
    selSet.forEach(o => {
      o.userData.moved = true;
    });
    record({ tf: [before, snapOf(selSet)] });
  } else if (b.hasAttribute('data-reset')) {
    const before = snapOf(selSet),
      keep = it;
    select(null);
    applySnap(
      before.map(x => ({ o: x.o, p: x.o.userData.home ? x.o.userData.home.p : x.p, q: x.o.userData.home ? x.o.userData.home.q : x.q })),
    );
    record({ tf: [before, snapOf(before.map(x => x.o))] });
    select(keep);
  }
  showChip(it);
  render();
});
// a 50 % copy of each material
function fadedOf(m) {
  if (m.userData.faded) return m.userData.faded;
  const f = m.clone();
  f.transparent = true;
  f.opacity = (m.transparent ? m.opacity : 1) * 0.5;
  f.depthWrite = false;
  Object.assign(f, { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 }); // wins over a cabinet back flush with it: no flicker
  if (layers.wallMats.includes(m)) layers.wallMats.push(f);
  return (m.userData.faded = f);
}
function setState(item, st, fromUser = true) {
  const list = world.hidden || (world.hidden = []);
  item.userData.state = st;
  const i = list.indexOf(item);
  if (st !== 'normal' && i < 0) list.push(item);
  if (st === 'normal' && i >= 0) list.splice(i, 1);
  item.traverse(o => {
    if (!o.isMesh) return;
    if (!o.userData.orig) o.userData.orig = o.material;
    o.material =
      st === 'faded' ? (Array.isArray(o.userData.orig) ? o.userData.orig.map(fadedOf) : fadedOf(o.userData.orig)) : o.userData.orig;
    o.castShadow = st !== 'faded';
  });
  if (st === 'hidden' && (item === pickedItem || selSet.includes(item))) select(null);
  applyToggles();
  renderHidden();
}
const ICON_CHEV =
  '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
let hiddenOpen = false; // the hidden list starts as a small tab
const openGroups = new Set(); // groups in the hidden list start folded
const shownTag = (tag, none) => {
  const o = world.group.children.find(o => o.userData[tag] && o.userData.state !== 'hidden');
  return o ? o.userData[tag] : none;
};
const pianoNow = () => shownTag('piano', 'no'),
  sofaNow = () => shownTag('sofa', DEF3.sofa);
const pianoSteps = (piano, sofa) =>
  world.group.children
    .filter(o => o.userData.pm || o.userData.sm)
    .map(o => [
      o,
      o.userData.state || 'normal',
      planFits(o.userData, piano, sofa) && (!o.userData.step || o.userData.step === (stepNow() || world.step || DEF3.step))
        ? 'normal'
        : 'hidden',
    ])
    .filter(([, p, q]) => p !== q);
function runSteps(steps, redo = true) {
  for (const [o, a, b] of steps) {
    const q = redo ? b : a;
    if (q === 'hidden') o.userData.hideGroup = choiceGroup(o);
    else delete o.userData.hideGroup;
    setState(o, q, false);
  }
}
function syncPiano() {
  // furniture follows the piano's own state
  if (!world.group.children.some(o => o.userData.piano || o.userData.sofa)) return;
  const m = pianoNow(),
    s = sofaNow(),
    keys = [m, s, m + '+' + s],
    old = world.planKeys || ['no', DEF3.sofa, 'no+' + DEF3.sofa],
    sum = (t, ks) => ks.reduce((a, k) => a + (t[k] || 0), 0); // offsets keyed by piano, sofa or 'piano+sofa'
  if (keys.join() !== old.join()) {
    world.planKeys = keys;
    world.pianoAt = m;
    for (const o of world.group.children) {
      const u = o.userData;
      if (u.pianoDz) o.position.z += sum(u.pianoDz, keys) - sum(u.pianoDz, old);
      if (u.pianoDx) o.position.x += sum(u.pianoDx, keys) - sum(u.pianoDx, old);
      if (u.pianoRy) o.rotation.y += sum(u.pianoRy, keys) - sum(u.pianoRy, old);
    }
  }
  for (const b of document.querySelectorAll('[data-piano]')) b.setAttribute('aria-pressed', b.dataset.piano === m);
  for (const b of document.querySelectorAll('[data-sofa]')) b.setAttribute('aria-pressed', b.dataset.sofa === s);
}
const officeNow = () => {
  const o = world.group.children.find(o => o.userData.office && o.userData.state !== 'hidden');
  return o ? o.userData.office : '';
};
function syncOffice() {
  // a 200 cm cabinet pushes the copier toward the archway
  const now = officeNow(),
    dx = now && TB_CABS[now] && TB_CABS[now].W === 200 ? 19.5 : 0,
    c = world.group.children.find(o => o.userData.name === '多功能影印機');
  if (c && dx !== (world.copierDx || 0)) {
    c.position.x += dx - (world.copierDx || 0);
    world.copierDx = dx;
  }
  for (const b of document.querySelectorAll('[data-office]')) b.setAttribute('aria-pressed', b.dataset.office === now);
}
const stepNow = () => {
  const o = world.group.children.find(o => o.userData.step && o.userData.state !== 'hidden');
  return o ? o.userData.step : '';
};
// Option 3's three tones
const TONE_REF = { paint: '#d9d3c5', wood: '#b89f80', floor: '#dbd3c5' },
  TONE_DEF = { paint: '#efebe3', wood: '#5f4636', floor: '#d7cebc' },
  TONE_V = { 4: { paint: SAMPLE.cream.hex, wood: SAMPLE.redoak.hex } }, // 方案 4: the real boards; its cabinets are painted by houseBoards, this reaches the rest
  toneSets = {}, // each plan keeps its own colours
  tones = { ...TONE_DEF }; // default: warm white + 煙棕紅橡 (decided 2026-12-14)
function toneTargets() {
  if (world.toneMats) return world.toneMats;
  const out = { paint: new Set(), wood: new Set(), floor: new Set() },
    oak = D3.oak(),
    near = (m, hex, d) => {
      const a = new THREE.Color().copy(m.userData.tone0 || m.color).convertLinearToSRGB(), // tone0: a material shared with another plan is already recoloured
        b = new THREE.Color(hex);
      return Math.abs(a.r - b.r) * 255 <= d && Math.abs(a.g - b.g) * 255 <= d && Math.abs(a.b - b.b) * 255 <= d;
    };
  world.group.traverse(o => {
    if (!o.isMesh) return;
    for (const m0 of [].concat(o.userData.orig || o.material)) {
      const m = m0;
      if (!m || !m.color || m.userData.fixedTone) continue;
      if (o.userData.woodFloor) out.floor.add(m);
      else if (m === oak || (m.map && m.map === oak.map)) out.wood.add(m);
      else if (!m.map && !layers.wallMats.includes(m) && near(m, TONE_REF.paint, 10)) out.paint.add(m);
      else if (!m.map && near(m, TONE_REF.wood, 6)) out.wood.add(m);
    }
  });
  for (const k in out) for (const m of out[k]) if (!m.userData.tone0) m.userData.tone0 = m.color.clone();
  return (world.toneMats = out);
}
function applyTones() {
  if (current < 3) return;
  const t = toneTargets();
  for (const k in t) {
    const ref = new THREE.Color(TONE_REF[k]).convertSRGBToLinear(),
      want = new THREE.Color(tones[k]).convertSRGBToLinear(),
      f = [want.r / ref.r, want.g / ref.g, want.b / ref.b];
    for (const m of t[k]) {
      const c = m.userData.tone0;
      m.color.setRGB(c.r * f[0], c.g * f[1], c.b * f[2]);
    }
  }
  for (const i of document.querySelectorAll('[data-tone]')) i.value = tones[i.dataset.tone];
  render();
}
document.querySelector('.palette').addEventListener('input', e => {
  const i = e.target.closest('[data-tone]');
  if (i) {
    tones[i.dataset.tone] = i.value;
    applyTones();
  }
});
document.querySelector('[data-tone-reset]').addEventListener('click', () => {
  Object.assign(tones, TONE_DEF, TONE_V[current]);
  applyTones();
});
for (const b of document.querySelectorAll('[data-tone-preset]'))
  b.addEventListener('click', () => {
    Object.assign(tones, JSON.parse(b.dataset.tonePreset));
    applyTones();
  });
function setFloor(line) {
  // option 3: which outline of the wood floor shows
  world.floorLine = line;
  world.group.traverse(o => {
    if (o.userData.floorLine) o.visible = [].concat(o.userData.floorLine).includes(line);
  }); // also parts inside a cabinet that change with the line (the helmet cell's shoe tiers)
  for (const b of document.querySelectorAll('[data-floor]')) b.setAttribute('aria-pressed', b.dataset.floor === line);
}
function setTvFront(v) {
  // the floating TV cabinet's door front style
  world.tvFront = v;
  world.group.traverse(o => {
    if (o.userData.tvFront) o.visible = o.userData.tvFront === v;
  });
  for (const b of document.querySelectorAll('[data-tvfront]')) b.setAttribute('aria-pressed', b.dataset.tvfront === v);
}
const DIV_CHOICES = ['divFront', 'divStart', 'divChair'];
function syncDivider() {
  const section = document.getElementById('divFrontSec');
  section.hidden = !world.group.children.some(o => o.userData.step) || pianoNow() === 'divider';
  for (const key of DIV_CHOICES) world[key] ??= DEF3[key];
  world.group.traverse(o => {
    const choice = o.userData.divChoice;
    if (choice) o.visible = choice.values.includes(world[choice.key]);
    if (o.userData.divChairDoor) o.rotation.y = world.divChair === 'open' ? Math.PI / 2 : 0;
  });
  const sideDoor = world.divFront === 'E',
    southDoor = world.divFront === 'F' || world.divFront === 'G';
  document.getElementById('divDetail').href = '#' + divPage();
  document.getElementById('divStartSec').hidden = !sideDoor && world.divFront !== 'F';
  document.getElementById('divChairSec').hidden = !sideDoor && !southDoor;
  document.getElementById('divChairOpen').textContent = southDoor ? '開南面門' : '開東側門';
  for (const key of DIV_CHOICES) {
    const attr = key.toLowerCase();
    for (const b of section.querySelectorAll('[data-' + attr + ']')) {
      b.setAttribute('aria-pressed', b.dataset[attr] === world[key]);
    }
  }
}
function syncScreens() {
  document.getElementById('toneSec').hidden = current === 4; // 方案 4's colours are decided (owner 2026-12-25)
  document.getElementById('tvFrontSec').hidden = current === 4; // 方案 4's TV wall has one front only
  document.getElementById('tvV2Note').hidden = current !== 4;
  document.getElementById('floorSeg').hidden = current === 4; // 方案 4: the curve to the helmet cell is decided (owner 2026-12-23)
  setTvFront(world.tvFront || DEF3.tvFront);
  syncDivider();
  if (world.group.children.some(o => o.userData.floorLine)) setFloor(world.floorLine || DEF3.floor);
  if (current >= 3 && !world.toneMats) applyTones();
  syncPiano();
  const st = stepNow();
  document.getElementById('stepSec').hidden = !world.group.children.some(o => o.userData.step);
  const inDiv = pianoNow() === 'divider';
  if (st) world.step = st;
  for (const b of document.querySelectorAll('[data-step]')) {
    b.setAttribute('aria-pressed', !inDiv && b.dataset.step === st);
    b.disabled = inDiv;
    b.title = inDiv ? '鋼琴塞進隔間櫃時固定用 4-3-2' : '';
  }
  if (world.group.children.some(o => o.userData.office)) syncOffice();
  document.getElementById('planSec').hidden = !world.group.children.some(o => o.userData.step);
}
document.getElementById('planSec').addEventListener('click', e => {
  if (e.target.closest('#divSideView')) return setView('dividerEast');
  const df = e.target.closest('#divFrontSec button');
  if (df && !df.disabled) {
    const key = DIV_CHOICES.find(k => df.dataset[k.toLowerCase()] !== undefined);
    if (!key) return;
    const to = { [key]: df.dataset[key.toLowerCase()] };
    const was = Object.fromEntries(Object.keys(to).map(k => [k, world[k]]));
    if (Object.keys(to).some(k => to[k] !== was[k])) {
      Object.assign(world, to);
      syncDivider();
      record({ divider: { was, to } });
      render();
    }
    return;
  }
  const tf = e.target.closest('[data-tvfront]');
  if (tf) {
    const was = world.tvFront || DEF3.tvFront,
      to = tf.dataset.tvfront;
    if (to !== was) {
      setTvFront(to);
      record({ tvf: [was, to] });
      render();
    }
    return;
  }
  const fl = e.target.closest('[data-floor]');
  if (fl) {
    const was = world.floorLine,
      to = fl.dataset.floor;
    if (to !== was) {
      setFloor(to);
      renderRooms();
      record({ floor: [was, to] });
      render();
    }
    return;
  }
  const kp = e.target.closest('[data-piano]'),
    ks = e.target.closest('[data-sofa]'),
    k = kp || ks,
    d = e.target.closest('[data-step]'),
    oc = e.target.closest('[data-office]');
  if (!k && !d && !oc) return;
  let pp = kp ? kp.dataset.piano : pianoNow(),
    ss = ks ? ks.dataset.sofa : sofaNow();
  if (pp === 'sofa' && ss !== 'black') kp ? (ss = 'black') : (pp = 'no'); // G needs the two black sofas
  if (d && !k && !oc && pianoNow() === 'divider') return;
  const flip = (tag, key) =>
    world.group.children
      .filter(o => o.userData[tag])
      .map(o => [o, o.userData.state || 'normal', o.userData[tag] === key ? 'normal' : 'hidden'])
      .filter(([, p, q]) => p !== q);
  const steps = k ? pianoSteps(pp, ss) : oc ? flip('office', oc.dataset.office) : flip('step', d.dataset.step);
  if (!steps.length) return;
  select(null);
  runSteps(steps);
  record({ st: steps, plan: true });
  render();
});
function renderHidden() {
  syncScreens();
  const list = world.hidden || [],
    groups = new Map();
  for (const it of list) {
    const g = it.userData.hideGroup,
      k = g ? g.id : it.uuid;
    if (!groups.has(k)) groups.set(k, { name: g ? g.name : '', items: [] });
    groups.get(k).items.push(it);
  }
  const tag = items => (items.every(it => it.userData.state === 'faded') ? ['50%', ICON_HALF] : ['隱藏', ICON_EYE_OFF]);
  const eye = (attr, name, icon) =>
    `<button type="button" ${attr} title="恢復正常" aria-label="恢復顯示 ${esc(name)}"><span class="off">${icon}</span><span class="on">${ICON_EYE}</span></button>`;
  const row = (it, cls) => {
    const [t, ic] = tag([it]);
    return `<li class="${cls}"><span>${esc(it.userData.name)}</span><em>${t}</em>${eye(`data-i="${list.indexOf(it)}"`, it.userData.name, ic)}</li>`;
  };
  hiddenEl.hidden = !list.length;
  hiddenEl.classList.toggle('closed', !hiddenOpen); // folded by default into a small tab; one click opens the card
  if (!hiddenOpen) {
    hiddenEl.innerHTML = `<button type="button" class="pill" data-open aria-expanded="false">${ICON_EYE_OFF}<span>隱藏 ${list.length} 件</span>${ICON_CHEV}</button>`;
    return;
  }
  hiddenEl.innerHTML =
    `<div class="hh"><b>隱藏 ${list.length} 件</b><span class="acts"><button type="button" data-all>全部恢復</button><button type="button" class="fold" data-close aria-label="收起清單" title="收起">${ICON_CHEV.replace('M9 5l7 7-7 7', 'M15 5l-7 7 7 7')}</button></span></div><ul>` +
    [...groups]
      .map(([k, g]) => {
        if (g.items.length === 1) return row(g.items[0], '');
        const open = openGroups.has(k),
          [t, ic] = tag(g.items);
        return (
          `<li class="grp"><button type="button" class="tgl" data-g="${esc(k)}" aria-expanded="${open}">${ICON_CHEV}<span>${esc(g.name)}</span><small>${g.items.length} 件</small></button><em>${t}</em>${eye(`data-gs="${esc(k)}"`, g.name, ic)}</li>` +
          (open ? g.items.map(it => row(it, 'sub')).join('') : '')
        );
      })
      .join('') +
    '</ul>';
}
hiddenEl.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.hasAttribute('data-open') || b.hasAttribute('data-close')) {
    hiddenOpen = b.hasAttribute('data-open');
    renderHidden();
    const f = hiddenEl.querySelector(hiddenOpen ? '[data-close]' : '[data-open]');
    if (f) f.focus();
    return;
  }
  if (b.dataset.g) {
    const k = b.dataset.g;
    openGroups.has(k) ? openGroups.delete(k) : openGroups.add(k);
    renderHidden();
    [...hiddenEl.querySelectorAll('[data-g]')].find(q => q.dataset.g === k).focus();
  } else if (b.dataset.gs)
    changeState(
      world.hidden.filter(it => it.userData.hideGroup && it.userData.hideGroup.id === b.dataset.gs),
      'normal',
    );
  else if (b.hasAttribute('data-all')) changeState([...world.hidden], 'normal');
  else changeState([world.hidden[+b.dataset.i]], 'normal');
});
// Hiding a piece takes along what belongs to it
let groupSeq = 0;
function changeWhole(it, st) {
  const items = it.userData.kind === 'wall' ? [it] : collectSet(it);
  if (st !== 'normal' && items.length > 1) {
    const g = { id: 'u' + ++groupSeq, name: it.userData.name + '（整組）' };
    for (const o of items) if (!o.userData.hideGroup || /^u/.test(o.userData.hideGroup.id)) o.userData.hideGroup = g;
  }
  changeState(items, st);
}

function resize() {
  const w = stage.clientWidth,
    h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  render();
}
function render() {
  renderer.render(scene, camera);
  placeMeasureLabel();
}
// Measuring tape: two clicks on any surface; near a corner of a piece the point snaps to it
var meas = { on: false, pts: [], obj: null, at: null }; // var: render() can run before this line
function shownChain(o) {
  for (let q = o; q; q = q.parent) if (!q.visible) return false;
  return true;
}
function measurePoint(e) {
  const r = renderer.domElement.getBoundingClientRect(),
    sx = e.clientX - r.left,
    sy = e.clientY - r.top;
  ndc.set((sx / r.width) * 2 - 1, (-sy / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(world.group.children, true).filter(h => h.object.isMesh && shownChain(h.object) && !cutAway(h));
  const hit = hits.find(h => !(h.object.userData.pick && h.object.userData.pick.userData.state === 'faded')) || hits[0];
  let p = null;
  if (hit) {
    p = hit.point.clone();
    const pos = hit.object.geometry && hit.object.geometry.attributes.position;
    if (pos && pos.count < 3000) {
      let best = 12; // px
      const v = new THREE.Vector3(),
        s = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(hit.object.matrixWorld);
        s.copy(v).project(camera);
        const d = Math.hypot(((s.x + 1) / 2) * r.width - sx, ((1 - s.y) / 2) * r.height - sy);
        if (d < best) {
          best = d;
          p = v.clone();
        }
      }
    }
  } else {
    const t = -ray.ray.origin.y / ray.ray.direction.y; // the floor
    if (t > 0) p = ray.ray.origin.clone().addScaledVector(ray.ray.direction, t);
  }
  return p && world.group.worldToLocal(p);
}
function drawMeasure(pts) {
  if (meas.obj) scene.remove(meas.obj);
  meas.obj = null;
  meas.at = null;
  const lab = document.getElementById('mLabel');
  if (!pts.length) {
    lab.hidden = true;
    return render();
  }
  const w = pts.map(p => world.group.localToWorld(p.clone())),
    g = new THREE.Group(),
    m = new THREE.MeshBasicMaterial({ color: 0xc2412d, depthTest: false });
  for (const p of w) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(2.2, 12, 8), m);
    d.position.copy(p);
    d.renderOrder = 999;
    g.add(d);
  }
  if (w.length === 2) {
    const ln = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(w),
      new THREE.LineBasicMaterial({ color: 0xc2412d, depthTest: false }),
    );
    ln.renderOrder = 999;
    g.add(ln);
    const [a, b] = pts,
      f = v => (Math.round(Math.abs(v) * 10) / 10).toString(),
      parts = [
        ['水平', Math.abs(b.y - a.y) >= 0.5 ? Math.hypot(b.x - a.x, b.z - a.z) : 0],
        ['東西', b.x - a.x],
        ['南北', b.z - a.z],
        ['高低', b.y - a.y],
      ].filter(([, v]) => Math.abs(v) >= 0.5);
    lab.innerHTML =
      `${f(a.distanceTo(b))} cm` +
      (parts.length > 1 || (parts[0] && parts[0][0] === '水平')
        ? `<small>${parts.map(([k, v]) => k + ' ' + f(v)).join('・')}</small>`
        : '');
    meas.at = w[0].clone().add(w[1]).multiplyScalar(0.5);
  }
  meas.obj = g;
  scene.add(g);
  render();
}
function placeMeasureLabel() {
  const lab = document.getElementById('mLabel');
  if (!lab) return;
  if (!meas.at) return void (lab.hidden = true);
  const s = meas.at.clone().project(camera);
  lab.hidden = s.z > 1;
  lab.style.left = ((s.x + 1) / 2) * renderer.domElement.clientWidth + 'px';
  lab.style.top = ((1 - s.y) / 2) * renderer.domElement.clientHeight + 'px';
}
function measureTip() {
  const t = document.getElementById('mTip');
  t.hidden = !meas.on;
  t.textContent = ['點第一個點（靠近角落會自動對齊）・Esc 結束', '再點第二個點', '再點一下量下一段・Esc 結束'][meas.pts.length];
}
function measureClick(e) {
  const p = measurePoint(e);
  if (!p) return;
  meas.pts = meas.pts.length === 1 ? [meas.pts[0], p] : [p];
  drawMeasure(meas.pts);
  measureTip();
}
function setMeasure(on) {
  meas.on = on;
  meas.pts = [];
  if (on) select(null);
  drawMeasure([]);
  document.getElementById('measureBtn').setAttribute('aria-pressed', on);
  renderer.domElement.style.cursor = on ? 'crosshair' : '';
  measureTip();
}
document.getElementById('measureBtn').addEventListener('click', () => setMeasure(!meas.on));

const worlds = [];
function showVersion(v) {
  if (current >= 3) toneSets[current] = { ...tones };
  if (v >= 3) Object.assign(tones, toneSets[v] || { ...TONE_DEF, ...TONE_V[v] });
  current = v;
  for (const b of document.querySelectorAll('.versions button')) b.setAttribute('aria-pressed', +b.dataset.v === v);
  document.getElementById('versionNote').textContent = (v ? VERSIONS[v].name.split('・')[1] + '：' : '') + VERSIONS[v].desc;
  const first = !world;
  if (world) {
    select(null);
    if (meas.on) setMeasure(false);
    scene.remove(world.group);
  }
  const fresh = !worlds[v];
  world = worlds[v] = worlds[v] || buildVersion(v);
  scene.add(world.group);
  if (fresh) for (const c of world.group.children) if (c.userData.startHidden) setState(c, 'hidden', false);
  applyToggles();
  if (v >= 3) applyTones(); // plans 3 and 4 share materials
  renderRooms();
  document.getElementById('picked').hidden = true;
  closeCtx();
  renderHidden();
  updateUndoButtons();
  if (first)
    setView(view, true); // switching versions keeps the camera where it is, for a like-for-like comparison
  else if (seated) setView('desk', true);
  else render();
}
function renderRooms() {
  for (const r of world.rooms) if (r.by) r.area = r.by[world.floorLine || DEF3.floor];
  document.getElementById('rooms').innerHTML = world.rooms
    .map(r => {
      const sw = { stone_1105: '#b8705c', wood_15_2: '#d7cebc', tile_1164: '#c9c3b9', tile_1142: '#e3e7e6', stone_1056: '#c2b8b6' }[
        r.floor
      ];
      return `<li><span class="sw" style="background:${sw}"></span><span class="nm">${r.name}<small>${r.en} · ${r.mat}</small></span>
      <span class="ar">${r.area.toFixed(1)} m²<small>${(r.area / PING).toFixed(1)} 坪</small></span></li>`;
    })
    .join('');
}

const seatZ = () => SEAT[current][1];
const SEAT = [
  [-117, -145],
  [-113, -125],
  [-129, -145],
  [48, -152 - NORTH3],
  [48, -152 - NORTH3],
]; // seated eye position at the desk, per version (eye height 118 cm)
// seated on the sofa that faces the TV
function sofaSeat() {
  const sofas = world.group.children
    .filter(o => o.visible && /沙發/.test(o.userData.name || ''))
    .map(o => new THREE.Box3().setFromObject(o));
  const b = sofas.sort((p, q) => q.max.z - q.min.z - (p.max.z - p.min.z))[0];
  if (!b) return { pos: [100, 108, 175], tgt: [-200, 100, 175] };
  const tvz = current >= 3 ? 203 : (b.min.z + b.max.z) / 2,
    z = Math.min(Math.max(tvz, b.min.z + 45), b.max.z - 45);
  return { pos: [b.max.x - 38, 108, z], tgt: [b.max.x - 400, 98, tvz] };
}
let seated = false; // true until the person moves the camera
let boxesBefore = null;
const EYE_VIEWS = D => ({
  front: { pos: [-10, 158, D * 0.5 - 128], tgt: [-25, 112, D * 0.5 - 598] }, // standing just inside the front door (measured 2026-12-08), eye height
  inside: { pos: [186, 188, 350], tgt: [-105, 95, -50] }, // standing in the living room's south-east corner behind the sofa
}); // also the two pictures on the plans' first sheet
function setView(name, instant) {
  seated = name === 'desk';
  view = name;
  for (const b of document.querySelectorAll('.views button[data-view]')) b.setAttribute('aria-pressed', b.dataset.view === name);
  const D = world.size.d,
    W = world.size.w;
  const presets = {
    bird: { pos: [-W * 2.4, D * 0.95, D * 0.5], tgt: [0, 40, 0] },
    top: { pos: [0, D * 1.45, 1], tgt: [0, 0, 0] },
    ...EYE_VIEWS(D),
    divider: { pos: [30, 143, 261], tgt: [-63, 109, -38] },
    dividerEast: { pos: [174, 85, -25], tgt: [54, 45, -51] },
    alley: { pos: [760, 250, D * 0.5 + 330], tgt: [80, 110, D * 0.1] },
    desk: { pos: [SEAT[current][0], 118, seatZ()], tgt: [SEAT[current][0] + (current >= 3 ? -8 : 14), 115, seatZ() + 100] },
    sofa: name === 'sofa' ? sofaSeat() : null,
  }[name];
  camera.fov = name === 'inside' || name === 'front' ? 64 : name === 'desk' || name === 'sofa' ? 70 : 42;
  if (name === 'divider') camera.fov = Math.max(48, THREE.MathUtils.radToDeg(2 * Math.atan(0.56 / camera.aspect)));
  if (name === 'dividerEast') camera.fov = Math.max(55, THREE.MathUtils.radToDeg(2 * Math.atan(0.45 / camera.aspect)));
  camera.updateProjectionMatrix();
  camera.position.set(...presets.pos);
  controls.target.set(...presets.tgt);
  // these views need the whole house
  const cut = document.getElementById('tgCut'),
    front = document.getElementById('tgFront'),
    whole = ['inside', 'divider', 'dividerEast', 'desk', 'sofa', 'alley', 'front'].includes(name);
  if (whole && !boxesBefore) {
    boxesBefore = [cut.checked, front.checked];
    cut.checked = false;
    front.checked = true;
    applyToggles();
  } else if (!whole && boxesBefore) {
    [cut.checked, front.checked] = boxesBefore;
    boxesBefore = null;
    applyToggles();
  }
  controls.update();
  render();
}

// full-height walls: lit like a room under 自然光 (about 4000 K) fluorescent tubes, even and from above, no sun shadows (owner 2026-12-16)
const LIGHTS = {};
function roomLight(on) {
  const { hemi, sun } = LIGHTS;
  if (!hemi) return;
  hemi.color.set(on ? 0xfff6ec : 0xffffff);
  hemi.groundColor.set(on ? 0xd6d0c6 : 0xdddddd);
  hemi.intensity = on ? 0.8 : 0.9;
  sun.color.set(on ? 0xfff3e6 : 0xffffff);
  sun.intensity = on ? 0.3 : 0.35;
  sun.position.set(...(on ? [60, 1400, 120] : [700, 1400, 500]));
  sun.castShadow = !on;
  boardLight(on);
}
function applyToggles() {
  const show = document.getElementById('tgShow').checked;
  const gdn = document.getElementById('tgGarden').checked;
  const cords = document.getElementById('tgCords').checked;
  const cut = document.getElementById('tgCut').checked;
  const frontOn = document.getElementById('tgFront').checked,
    night = document.getElementById('tgNight').checked;
  world.group.traverse(o => {
    if (o.userData.show) o.visible = show;
    if (!o.userData.name) return;
    const off = o.userData.state === 'hidden';
    o.visible =
      o.userData.kind === 'wall'
        ? !off && (frontOn || !o.userData.front) && !(cut && o.userData.high)
        : (o.userData.cord ? cords : o.userData.garden ? gdn : true) &&
          !(cut && o.userData.high && !o.userData.garden) &&
          !off &&
          (night || o.userData.name !== '機車') &&
          (!night || o.userData.name !== '機車（白天停在門口）');
  });
  for (const c of world.caps) c.visible = cut;
  roomLight(!cut);
  world.group.traverse(o => {
    if (!/^(窗戶|樓梯)/.test(o.userData.name || '')) return;
    o.traverse(q => {
      if (!q.material) return;
      const full = (q.userData.fullMat = q.userData.fullMat || q.material),
        clip = m => gardenMat(m, clipPlane, 'cut');
      q.material = !cut ? full : Array.isArray(full) ? full.map(clip) : clip(full);
    });
  }); // windows and stairs are cut at the same height as the walls (owner 2026-12-09)
  for (const m of layers.wallMats) {
    m.clippingPlanes = cut ? [clipPlane] : [];
    m.needsUpdate = true;
  }
  render();
}
