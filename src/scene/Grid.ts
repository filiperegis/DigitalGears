import * as THREE from 'three'
import { GRID_STEP, TABLE_HALF } from '../config'

const CORNER = 0.9
const THICKNESS = 0.7

/** Bancada de madeira clara, com cantos arredondados e uma grade gravada no tampo. */
export function createTable(): THREE.Group {
  const group = new THREE.Group()
  const size = TABLE_HALF + 0.35

  const shape = new THREE.Shape()
  shape.moveTo(-size + CORNER, -size)
  shape.lineTo(size - CORNER, -size)
  shape.quadraticCurveTo(size, -size, size, -size + CORNER)
  shape.lineTo(size, size - CORNER)
  shape.quadraticCurveTo(size, size, size - CORNER, size)
  shape.lineTo(-size + CORNER, size)
  shape.quadraticCurveTo(-size, size, -size, size - CORNER)
  shape.lineTo(-size, -size + CORNER)
  shape.quadraticCurveTo(-size, -size, -size + CORNER, -size)

  const bevel = 0.09
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: THICKNESS - bevel * 2,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 4,
    curveSegments: 16,
  })
  geometry.rotateX(-Math.PI / 2)
  geometry.translate(0, -THICKNESS + bevel, 0)

  // O UV da extrusão vem em unidades da mesa: o tampo inteiro usa a textura uma vez.
  const texture = woodTexture()
  texture.repeat.setScalar(1 / (size * 2))
  texture.offset.setScalar(0.5)

  const top = new THREE.Mesh(geometry, [
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.62 }),
    new THREE.MeshStandardMaterial({ color: 0xc79a63, roughness: 0.7 }),
  ])
  top.receiveShadow = true
  group.add(top)
  return group
}

/** Veios desenhados na hora, com semente fixa: nenhum arquivo para baixar. */
function woodTexture(): THREE.CanvasTexture {
  const px = 2048
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = px
  const ctx = canvas.getContext('2d')!
  let seed = 7
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }

  const planks = 6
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
  const unit = px / ((TABLE_HALF + 0.35) * 2)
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

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping
  texture.anisotropy = 8
  return texture
}
