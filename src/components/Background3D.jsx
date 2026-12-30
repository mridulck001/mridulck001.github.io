import { useEffect, useRef } from 'react'

// Build a triangulated 3D wireframe Torus Knot (p=2, q=3 trefoil)
function createTorusKnot(scale, tubeRadius, tubularSegs = 110, radialSegs = 14) {
  const vertices = []
  const edges = []

  const p = 2
  const q = 3

  const getPoint = (t) => {
    const r = 0.5 * (2 + Math.sin(q * t))
    return [
      scale * r * Math.cos(p * t),
      scale * r * Math.sin(p * t),
      scale * Math.cos(q * t) * 0.7,
    ]
  }

  for (let i = 0; i < tubularSegs; i++) {
    const t = (i / tubularSegs) * Math.PI * 2
    const tNext = ((i + 0.01) / tubularSegs) * Math.PI * 2
    const pos = getPoint(t)
    const next = getPoint(tNext)

    let tx = next[0] - pos[0]
    let ty = next[1] - pos[1]
    let tz = next[2] - pos[2]
    const tLen = Math.hypot(tx, ty, tz) || 1
    tx /= tLen
    ty /= tLen
    tz /= tLen

    let nx = -ty
    let ny = tx
    let nz = 0
    const nLen = Math.hypot(nx, ny, nz) || 1
    nx /= nLen
    ny /= nLen

    const bx = ty * nz - tz * ny
    const by = tz * nx - tx * nz
    const bz = tx * ny - ty * nx

    for (let j = 0; j < radialSegs; j++) {
      const theta = (j / radialSegs) * Math.PI * 2
      const cosT = Math.cos(theta) * tubeRadius
      const sinT = Math.sin(theta) * tubeRadius

      vertices.push([
        pos[0] + cosT * nx + sinT * bx,
        pos[1] + cosT * ny + sinT * by,
        pos[2] + cosT * nz + sinT * bz,
      ])

      const nextI = (i + 1) % tubularSegs
      const nextJ = (j + 1) % radialSegs
      const curr = i * radialSegs + j
      // Quad + diagonal triangulation for crisp 3D mesh density
      edges.push([curr, nextI * radialSegs + j])
      edges.push([curr, i * radialSegs + nextJ])
      edges.push([curr, nextI * radialSegs + nextJ])
    }
  }

  return { vertices, edges }
}

// Subdivided outer geodesic wireframe sphere
function createGeodesicOuter(radius, subdivisions = 1) {
  const t = (1 + Math.sqrt(5)) / 2
  let vertices = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z)
    return [x / len, y / len, z / len]
  })

  let faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ]

  for (let s = 0; s < subdivisions; s++) {
    const midCache = new Map()
    const getMid = (i1, i2) => {
      const key = i1 < i2 ? `${i1}-${i2}` : `${i2}-${i1}`
      if (midCache.has(key)) return midCache.get(key)
      const [x1, y1, z1] = vertices[i1]
      const [x2, y2, z2] = vertices[i2]
      const mx = (x1 + x2) / 2
      const my = (y1 + y2) / 2
      const mz = (z1 + z2) / 2
      const len = Math.hypot(mx, my, mz)
      const idx = vertices.length
      vertices.push([mx / len, my / len, mz / len])
      midCache.set(key, idx)
      return idx
    }

    const nextFaces = []
    for (const [a, b, c] of faces) {
      const ab = getMid(a, b)
      const bc = getMid(b, c)
      const ca = getMid(c, a)
      nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca])
    }
    faces = nextFaces
  }

  const scaled = vertices.map(([x, y, z]) => [x * radius, y * radius, z * radius])

  const edgeSet = new Set()
  const edges = []
  for (const [a, b, c] of faces) {
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      const key = u < v ? `${u}-${v}` : `${v}-${u}`
      if (!edgeSet.has(key)) {
        edgeSet.add(key)
        edges.push([u, v])
      }
    }
  }

  return { vertices: scaled, edges }
}

export function Background3D() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const getMeshes = () => {
      const base = Math.min(width, height)
      return {
        knot: createTorusKnot(base * 0.36, base * 0.11, 108, 14),
        outer: createGeodesicOuter(base * 0.72, 1),
      }
    }

    let meshes = getMeshes()

    const stars = Array.from({ length: 190 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 1.1,
      speed: Math.random() * 0.14 + 0.04,
      alpha: Math.random() * 0.65 + 0.25,
    }))

    let mouseX = 0
    let mouseY = 0
    let targetMouseX = 0
    let targetMouseY = 0

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / width - 0.5) * 0.5
      targetMouseY = (e.clientY / height - 0.5) * 0.5
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    let rotX = 0.45
    let rotY = 0.25
    let rotZ = 0.12
    let animId

    const project = ([x, y, z], ax, ay, az, cx, cy) => {
      const cosZ = Math.cos(az)
      const sinZ = Math.sin(az)
      const x0 = x * cosZ - y * sinZ
      const y0 = x * sinZ + y * cosZ

      const cosY = Math.cos(ay)
      const sinY = Math.sin(ay)
      const x1 = x0 * cosY - z * sinY
      const z1 = z * cosY + x0 * sinY

      const cosX = Math.cos(ax)
      const sinX = Math.sin(ax)
      const y2 = y0 * cosX - z1 * sinX
      const z2 = z1 * cosX + y0 * sinX

      const fov = 920
      const scale = fov / (fov + z2 + 340)
      return [cx + x1 * scale, cy + y2 * scale]
    }

    const drawMesh = (mesh, ax, ay, az, cx, cy, strokeColor, lineWidth) => {
      const projected = mesh.vertices.map((v) => project(v, ax, ay, az, cx, cy))
      ctx.strokeStyle = strokeColor
      ctx.lineWidth = lineWidth
      ctx.beginPath()
      for (const [u, v] of mesh.edges) {
        ctx.moveTo(projected[u][0], projected[u][1])
        ctx.lineTo(projected[v][0], projected[v][1])
      }
      ctx.stroke()
    }

    const render = () => {
      const isLight = document.documentElement.dataset.theme === 'light'
      const scrollY = window.scrollY
      ctx.clearRect(0, 0, width, height)

      mouseX += (targetMouseX - mouseX) * 0.045
      mouseY += (targetMouseY - mouseY) * 0.045

      // Starfield
      ctx.fillStyle = isLight ? 'rgba(37, 99, 235, 0.35)' : 'rgba(130, 175, 255, 0.85)'
      for (const s of stars) {
        if (!prefersReduced) {
          s.y -= s.speed
          if (s.y < 0) {
            s.y = height
            s.x = Math.random() * width
          }
        }
        ctx.globalAlpha = s.alpha
        ctx.fillRect(s.x, s.y, s.size, s.size)
      }
      ctx.globalAlpha = 1

      const cx = width * 0.5
      const cy = height * 0.52
      const scrollPhase = scrollY * 0.001

      if (!prefersReduced) {
        rotY += 0.0022
        rotX += 0.0011
        rotZ += 0.0005
      }

      drawMesh(
        meshes.knot,
        rotX + mouseY + scrollPhase,
        rotY + mouseX + scrollPhase * 0.7,
        rotZ,
        cx,
        cy,
        isLight ? 'rgba(37, 99, 235, 0.28)' : 'rgba(108, 148, 255, 0.44)',
        0.75
      )
      drawMesh(
        meshes.outer,
        -rotX * 0.45 + mouseY,
        -rotY * 0.55 + mouseX,
        rotZ * 0.7,
        cx,
        cy,
        isLight ? 'rgba(2, 132, 199, 0.2)' : 'rgba(108, 148, 255, 0.28)',
        0.9
      )

      if (!prefersReduced) {
        animId = requestAnimationFrame(render)
      }
    }

    render()

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      meshes = getMeshes()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
