import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// A veil draped over a face that is not there. Lifting it reveals the name.
const g2 = (x, y, sx, sy) => Math.exp(-((x / sx) ** 2 + (y / sy) ** 2))
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

function veilShape(phi, y) {
  // a sculpted bust under cloth: head, the fall from the chin, shoulders
  const hy = (y - 0.45) / 0.52
  const h = hy < 1 ? Math.sqrt(Math.max(0, 1 - hy * hy)) : 0
  const smax = (a, b, k) => (a + b + Math.sqrt((a - b) ** 2 + k * k)) / 2
  const sh = ss(-0.1, -0.9, y)
  const side = Math.abs(Math.sin(phi)) ** 1.5
  const hangX = 0.33 + 0.08 * ss(0.5, 0.0, y) + 0.74 * sh + 0.05 * Math.max(0, -0.9 - y)
  const hangZ = side * (0.28 + 0.1 * ss(0.5, 0.0, y)) + (1 - side) * (0.2 + 0.16 * ss(0.15, -0.5, y)) + 0.16 * sh
  const top = ss(0.97, 0.7, y)
  const on = ss(0.78, 0.4, y)
  let rx = smax(0.36 * h, hangX * on, 0.1 * on + 0.001)
  let rz = smax(0.42 * h, hangZ * on, 0.12 * on + 0.001)
  rx *= top > 0 ? 1 : 0; rz *= top > 0 ? 1 : 0
  let f = 0
  if (Math.cos(phi) > 0 && y > -0.05) {
    const ax = Math.abs(phi)
    f += 0.07 * g2(phi, y - 0.36, 0.2, 0.15) // nose, softened by cloth
    f += 0.025 * g2(phi, y - 0.55, 0.55, 0.07) // brow
    f -= 0.018 * g2(ax - 0.33, y - 0.46, 0.18, 0.08) // eyes
    f += 0.025 * g2(phi, y - 0.21, 0.28, 0.06) // lips
    f += 0.03 * g2(phi, y - 0.1, 0.35, 0.08) // chin
  }
  const below = ss(0.0, -0.7, y)
  const below2 = ss(0.35, -0.4, y) * (0.4 + 0.6 * Math.abs(Math.sin(phi)))
  const fold = below2 * (0.04 * Math.sin(phi * 8 + y * 1.2) + 0.022 * Math.sin(phi * 15 - y * 2.5) + 0.012 * Math.sin(phi * 27))
  return [Math.sin(phi) * (rx + fold), y + below * 0.025 * Math.sin(phi * 7), Math.cos(phi) * (rz + f + fold * 0.6)]
}

function nameTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256
  const x = c.getContext('2d')
  x.clearRect(0, 0, 1024, 256)
  x.font = '300 120px "Cormorant Garamond", Georgia, serif'
  x.textAlign = 'center'; x.textBaseline = 'middle'
  if ('letterSpacing' in x) x.letterSpacing = '40px'
  x.shadowColor = 'rgba(63,99,201,0.9)'; x.shadowBlur = 40
  x.fillStyle = '#E9DFCB'
  x.fillText('VELATA', 532, 128)
  x.shadowBlur = 0; x.fillText('VELATA', 532, 128)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function mountVeil(canvas, state) {
  let renderer
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }) } catch (e) { return null }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.outputColorSpace = THREE.SRGBColorSpace
  const scene = new THREE.Scene()
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50)
  camera.position.set(0, 0.05, 7.2)

  // geometry: a tube of cloth, front and back
  const NP = 160, NY = 150, Y0 = 0.97, Y1 = -1.45
  const base = new Float32Array((NP + 1) * (NY + 1) * 3)
  const front = new Float32Array((NP + 1) * (NY + 1))
  const drop = new Float32Array((NP + 1) * (NY + 1))
  const idx = []
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NP; i++) {
    const phi = -Math.PI + (i / NP) * Math.PI * 2, y = Y0 + (Y1 - Y0) * (j / NY)
    const k = j * (NP + 1) + i
    let [px, py, pz] = veilShape(phi, y)
    base.set([px, py, pz], k * 3)
    front[k] = ss(-0.15, 0.35, Math.cos(phi)) // front panel lifts, back stays
    drop[k] = (Y0 - y) / (Y0 - Y1)
  }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NP; i++) {
    const a = j * (NP + 1) + i, b = a + NP + 1
    idx.push(a, b, a + 1, b, b + 1, a + 1)
  }
  const geo = new THREE.BufferGeometry()
  const pos = new Float32Array(base)
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setIndex(idx); geo.computeVertexNormals()

  const cloth = new THREE.MeshPhysicalMaterial({
    color: 0xb4a891, roughness: 0.75, sheen: 1, sheenColor: new THREE.Color(0xf3e6cc), sheenRoughness: 0.35,
    side: THREE.DoubleSide, transparent: false, opacity: 1,
  })
  const veil = new THREE.Mesh(geo, cloth)
  const fig = new THREE.Group(); fig.add(veil)

  // what is inside: nothing, and a name
  const name = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.325), new THREE.MeshBasicMaterial({ map: nameTexture(), transparent: true, opacity: 0, depthWrite: false }))
  name.position.set(0, 0.42, 0.1)
  fig.add(name)
  const inner = new THREE.PointLight(0x3f63c9, 0, 3); inner.position.set(0, 0.35, 0); fig.add(inner)
  fig.position.y = -0.05
  scene.add(fig)

  // motes
  const N = 200, mp = new Float32Array(N * 3), sp = new Float32Array(N)
  for (let i = 0; i < N; i++) { mp[i * 3] = (Math.random() - 0.5) * 6; mp[i * 3 + 1] = (Math.random() - 0.5) * 6; mp[i * 3 + 2] = (Math.random() - 0.5) * 3; sp[i] = 0.1 + Math.random() * 0.3 }
  const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(mp, 3))
  const dt = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,240,215,1)'); g.addColorStop(1, 'rgba(255,240,215,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c) })()
  scene.add(new THREE.Points(mg, new THREE.PointsMaterial({ size: 0.035, map: dt, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })))

  const key = new THREE.DirectionalLight(0xffe6c4, 1.35); key.position.set(-3, 3, 4); scene.add(key)
  const rim = new THREE.PointLight(0x3f63c9, 22, 10); rim.position.set(2.4, 1, -2.2); scene.add(rim)
  const fill = new THREE.DirectionalLight(0x8090c0, 0.35); fill.position.set(3, -1, 3); scene.add(fill)
  scene.add(new THREE.AmbientLight(0xffffff, 0.08))

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false); camera.aspect = w / h
    camera.position.z = w / h < 0.62 ? 8.6 : 7.2
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize()

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const PIV = new THREE.Vector3(0, 1.0, 0)
  let raf, cur = 0, visible = true, normT = 0
  const t0 = performance.now()
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(canvas)
  const loop = (now) => {
    raf = requestAnimationFrame(loop)
    if (!visible) return
    const t = (now - t0) / 1000
    cur += (state.progress - cur) * 0.06
    const p = cur
    // lift: drawn upward from the crown by an unseen hand, the hem rising fastest and gathering in
    const e = p * p * (3 - 2 * p)
    for (let k = 0, n = pos.length / 3; k < n; k++) {
      const bx = base[k * 3], by = base[k * 3 + 1], bz = base[k * 3 + 2], d = drop[k]
      const breathe = still ? 0 : Math.sin(t * 0.9 + by * 2) * 0.006 * d
      const g = 1 - 0.5 * e * Math.pow(d, 0.8)
      const rip = still ? 0 : Math.sin(t * 2.4 + by * 5 + bx * 3) * 0.035 * e * d
      pos[k * 3] = bx * g + rip
      pos[k * 3 + 1] = by + e * (0.12 + 3.0 * Math.pow(d, 1.25)) + rip * 0.5
      pos[k * 3 + 2] = bz * g + e * Math.sin(d * Math.PI) * 0.45 + breathe
    }
    geo.attributes.position.needsUpdate = true
    if (++normT % 2 === 0) geo.computeVertexNormals()
    const reveal = ss(0.45, 0.95, p)
    name.material.opacity = reveal
    name.scale.setScalar(0.92 + reveal * 0.08)
    inner.intensity = reveal * 6
    const fade = ss(0.4, 0.92, p)
    cloth.transparent = fade > 0.001; cloth.opacity = 1 - fade; cloth.depthWrite = fade < 0.001
    fig.rotation.y = state.mx * 0.35 * (1 - p * 0.6) + (still ? 0 : Math.sin(t * 0.35) * 0.04)
    fig.rotation.x = state.my * 0.08
    for (let i = 0; i < N; i++) { mp[i * 3 + 1] += still ? 0 : sp[i] * 0.003; if (mp[i * 3 + 1] > 3) mp[i * 3 + 1] = -3 }
    mg.attributes.position.needsUpdate = true
    renderer.render(scene, camera)
  }
  raf = requestAnimationFrame(loop)
  return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); renderer.dispose() }
}
