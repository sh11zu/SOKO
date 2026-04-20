'use client'

import { useEffect, useRef } from 'react'

const ORBS = [
  { x: 0.15, y: 0.28, vx:  0.00038, vy:  0.00026, r: 550, rgb: [85,  55,  210] as [number,number,number], a: 0.10 },
  { x: 0.74, y: 0.52, vx: -0.00028, vy:  0.00032, r: 490, rgb: [70,  40,  175] as [number,number,number], a: 0.08 },
  { x: 0.42, y: 0.07, vx:  0.00022, vy: -0.00022, r: 430, rgb: [38,  32,  148] as [number,number,number], a: 0.07 },
  { x: 0.88, y: 0.18, vx: -0.00032, vy:  0.00016, r: 370, rgb: [148, 28,  62]  as [number,number,number], a: 0.055 },
  { x: 0.06, y: 0.80, vx:  0.00026, vy: -0.00016, r: 410, rgb: [18,  72,  108] as [number,number,number], a: 0.05 },
  { x: 0.58, y: 0.90, vx: -0.00018, vy: -0.00032, r: 350, rgb: [108, 62,  22]  as [number,number,number], a: 0.045 },
  { x: 0.32, y: 0.55, vx:  0.00014, vy:  0.00028, r: 380, rgb: [60,  50,  180] as [number,number,number], a: 0.055 },
]

export function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0.4, y: 0.4 })
  const orbs = useRef(ORBS.map(o => ({ ...o })))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let w = 0, h = 0, raf = 0

    const resize = () => {
      w = canvas.width  = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    resize()

    const draw = () => {
      const os = orbs.current
      os.forEach(o => {
        o.x += o.vx; o.y += o.vy
        if (o.x < 0 || o.x > 1) { o.vx *= -1; o.x = Math.max(0, Math.min(1, o.x)) }
        if (o.y < 0 || o.y > 1) { o.vy *= -1; o.y = Math.max(0, Math.min(1, o.y)) }
      })
      const m = mouse.current
      os[0].x += (m.x - os[0].x) * 0.0018
      os[0].y += (m.y - os[0].y) * 0.0018
      os[1].x += (m.x - os[1].x) * 0.0008
      os[1].y += (m.y - os[1].y) * 0.0008

      ctx.fillStyle = '#09090f'
      ctx.fillRect(0, 0, w, h)

      os.forEach(o => {
        const ox = o.x * w, oy = o.y * h
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r)
        const [r, gr, b] = o.rgb
        g.addColorStop(0,   `rgba(${r},${gr},${b},${o.a})`)
        g.addColorStop(0.5, `rgba(${r},${gr},${b},${o.a * 0.4})`)
        g.addColorStop(1,   'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      })

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  )
}
