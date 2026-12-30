import * as THREE from 'three'
import { COLORS, GRID_STEP, TABLE_HALF } from '../../config'
import { paint, seeded, slab, TABLE_EDGE, type Scenery } from './kit'

/** Bancada de madeira clara com uma grade gravada no tampo. */
export function oficina(): Scenery {
  const group = new THREE.Group()
  group.add(
    slab(
      0.7,
      new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.62 }),
      new THREE.MeshStandardMaterial({ color: 0xc79a63, roughness: 0.7 }),
    ),
  )
  return {
    group,
    background: new THREE.Color(COLORS.background),
    sun: { color: 0xfff1dc, intensity: 2.1 },
    ambient: 0.42,
  }
}

function woodTexture(): THREE.CanvasTexture {
  return paint(2048, (ctx, px) => {
    const random = seeded(7)
    const planks = 8
    const width = px / planks
    for (let p = 0; p < planks; p++) {
      const y0 = p * width
      ctx.save()
      ctx.beginPath()
      ctx.rect(0, y0, px, width)
      ctx.clip()
      ctx.fillStyle = `hsl(${33 + random() * 3} ${44 + random() * 6}% ${76 + random() * 4}%)`
      ctx.fillRect(0, y0, px, width)
      for (let i = 0; i < 70; i++) {
        const y = y0 + random() * width
        const wave = 4 + random() * 16
        const phase = random() * 6
        ctx.strokeStyle = `hsla(29, 48%, ${50 + random() * 16}%, ${0.08 + random() * 0.16})`
        ctx.lineWidth = 1 + random() * 3
        ctx.beginPath()
        for (let x = 0; x <= px; x += 64) ctx.lineTo(x, y + Math.sin(x / 420 + phase) * wave)
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(110, 72, 34, 0.35)'
      ctx.fillRect(0, y0, px, 3)
      ctx.restore()
    }

    // Grade: ajuda a comparar distâncias sem competir com as peças.
    const unit = px / (TABLE_EDGE * 2)
    ctx.strokeStyle = 'rgba(120, 82, 44, 0.16)'
    ctx.lineWidth = 2
    for (let i = -TABLE_HALF; i <= TABLE_HALF; i += GRID_STEP) {
      const at = px / 2 + i * unit
      ctx.beginPath()
      ctx.moveTo(at, 0)
      ctx.lineTo(at, px)
      ctx.moveTo(0, at)
      ctx.lineTo(px, at)
      ctx.stroke()
    }
  })
}
