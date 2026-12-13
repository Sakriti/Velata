import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// "The Given": a gold cornicello whose cobalt lens faces the wearer.
function hornGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.1, 0), new THREE.Vector3(0.03, 0.6, 0), new THREE.Vector3(0.16, 0.0, 0),
    new THREE.Vector3(0.42, -0.55, 0), new THREE.Vector3(0.8, -0.92, 0),
  ])
  const seg = 180, rad = 56
  const fr = curve.computeFrenetFrames(seg, false)
  const pos = [], idx = []
  const p = new THREE.Vector3(), v = new THREE.Vector3()
  for (let i = 0; i <= seg; i++) {
    const t = i / seg
    curve.getPointAt(t, p)
    const N = fr.normals[i], B = fr.binormals[i]
    const r = 0.23 * Math.pow(1 - t, 0.85) + 0.004
    const tw = t * Math.PI * 3.2
    for (let j = 0; j <= rad; j++) {
      const a = (j / rad) * Math.PI * 2
      const rr = r * (1 + 0.07 * Math.sin(6 * (a + tw)))
      v.copy(p).addScaledVector(N, Math.cos(a) * rr).addScaledVector(B, Math.sin(a) * rr)
      pos.push(v.x, v.y, v.z)
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) {
    const a = i * (rad + 1) + j, b = a + rad + 1
    idx.push(a, a + 1, b, b, a + 1, b + 1)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

export function mountPendant(canvas, state, view = {}) {
  const VZ = view.z || 7.4, VY = view.y || 0
  let renderer
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }) } catch (e) { return null }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer)
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60)
  camera.position.set(0, 0, VZ)

  const gold = new THREE.MeshPhysicalMaterial({ color: 0xd4af6a, metalness: 1, roughness: 0.24, clearcoat: 0.4, clearcoatRoughness: 0.2 })
  const cordM = new THREE.MeshStandardMaterial({ color: 0x0d0b0a, roughness: 0.55, metalness: 0.1 })
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x2a4fb8, roughness: 0.04, transmission: 0.55, thickness: 0.6, ior: 1.52, clearcoat: 1, attenuationColor: new THREE.Color(0x1b3a8c), attenuationDistance: 0.4 })

  const obj = new THREE.Group()
  obj.add(new THREE.Mesh(hornGeometry(), gold))
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.265, 0.18, 64), gold)
  collar.position.set(0, 1.12, 0); obj.add(collar)
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.275, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), gold)
  cap.scale.set(1, 0.35, 1); cap.position.set(0, 1.2, 0); obj.add(cap)
  const bail = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 20, 64), gold)
  bail.position.set(0, 1.38, 0); obj.add(bail)
  const lens = new THREE.Group()
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.02, 20, 64), gold)
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.085, 48), new THREE.MeshStandardMaterial({ color: 0xd8ccb4, roughness: 0.35 }))
  disc.position.z = 0.012
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.04, 40), new THREE.MeshStandardMaterial({ color: 0x14110f, roughness: 0.3 }))
  dot.position.z = 0.016
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.13, 48, 32), glass)
  dome.scale.set(1, 1, 0.42); dome.position.z = 0.01
  lens.add(bezel, disc, dot, dome)
  lens.position.set(0.012, 0.8, -0.215); lens.rotation.y = Math.PI
  obj.add(lens)
  const cc = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.1, 4.2, -0.2), new THREE.Vector3(-0.3, 2.1, -0.05), new THREE.Vector3(0, 1.38, 0),
    new THREE.Vector3(0.3, 2.1, 0.05), new THREE.Vector3(1.1, 4.2, 0.2)])
  obj.add(new THREE.Mesh(new THREE.TubeGeometry(cc, 120, 0.016, 12, false), cordM))
  scene.add(obj)

  // drifting motes of kiln ash
  const N = 260, mp = new Float32Array(N * 3), sp = new Float32Array(N)
  for (let i = 0; i < N; i++) { mp[i * 3] = (Math.random() - 0.5) * 14; mp[i * 3 + 1] = (Math.random() - 0.5) * 9; mp[i * 3 + 2] = (Math.random() - 0.5) * 6; sp[i] = 0.1 + Math.random() * 0.3 }
  const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(mp, 3))
  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,236,205,1)'); g.addColorStop(1, 'rgba(255,236,205,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c) })()
  const motes = new THREE.Points(mg, new THREE.PointsMaterial({ size: 0.06, map: dotTex, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }))
  scene.add(motes)

  const key = new THREE.DirectionalLight(0xffd9a8, 2.3); key.position.set(3, 4, 5); scene.add(key)
  const rim = new THREE.PointLight(0x3f63c9, 18, 12); rim.position.set(-2.5, 0.5, -3); scene.add(rim)
  const candle = new THREE.PointLight(0xff9a4a, 3, 8); candle.position.set(2.5, -1.5, 2); scene.add(candle)
  scene.add(new THREE.AmbientLight(0xffffff, 0.12))

  let sc = 1
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h; camera.updateProjectionMatrix()
    sc = 1
    obj.scale.setScalar(sc)
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize()

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let raf, cur = 0, visible = true
  const t0 = performance.now()
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(canvas)
  const loop = (now) => {
    raf = requestAnimationFrame(loop)
    if (!visible) return
    const t = (now - t0) / 1000
    const target = -0.45 + state.progress * (Math.PI + 0.45)
    cur += (target - cur) * 0.07
    obj.rotation.y = cur + state.mx * 0.3
    obj.rotation.x = state.my * 0.12
    obj.rotation.z = -0.3 + (still ? 0 : Math.sin(t * 0.6) * 0.03)
    obj.position.x = -0.22 * Math.sin(cur) * sc
    obj.position.y = -0.25 + VY + (still ? 0 : Math.sin(t * 0.8) * 0.05)
    rim.intensity = 10 + state.progress * 34
    candle.intensity = 2.6 + (still ? 0 : Math.sin(t * 9) * 0.25 + Math.sin(t * 23) * 0.2)
    if (!still) for (let i = 0; i < N; i++) { mp[i * 3 + 1] += sp[i] * 0.004; mp[i * 3] += Math.sin(t * 0.3 + i) * 0.0015; if (mp[i * 3 + 1] > 4.5) mp[i * 3 + 1] = -4.5 }
    mg.attributes.position.needsUpdate = true
    motes.position.x = state.mx * -0.4; motes.position.y = state.my * 0.25
    renderer.render(scene, camera)
  }
  raf = requestAnimationFrame(loop)
  return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); renderer.dispose() }
}
