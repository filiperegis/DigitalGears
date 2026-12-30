import { beforeEach, describe, expect, it, vi } from 'vitest'
import { signature, type SavedBuild, type SavedPart } from '../../parts/savedBuild'
import { Storage } from '../../services/Storage'
import { READY_SETS } from '../../sets/sets'
import type { Workshop } from '../../Workshop'
import { FreeMode } from '../FreeMode'

const MINE: SavedPart[] = [
  { id: 'p1', kind: 'spur', x: 0, z: 0, level: 0, teeth: 24, color: '#fff' },
  { id: 'p2', kind: 'spur', x: 5.4, z: 0, level: 0, teeth: 12, color: '#000' },
  { id: 'p3', kind: 'crank', x: 0, z: 0, level: 0, mountedOn: 'p1' },
]

/** Uma mesa de mentira: só lembra o que foi posto nela. */
function table(parts: SavedPart[]) {
  const fake = {
    parts,
    messages: [] as string[],
    serialize: (name: string): SavedBuild => ({ v: 1, name, savedAt: 0, parts: fake.parts, driverAngle: 0 }),
    load: (build: SavedBuild) => void (fake.parts = build.parts),
    clear: () => void (fake.parts = []),
    toast: (message: string) => fake.messages.push(message),
    setSpeed: vi.fn(),
    setPlaying: vi.fn(),
    scene: { frameOn: vi.fn() },
  }
  return fake
}

let full = false
beforeEach(() => {
  full = false
  const store = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (full) throw new Error('cota cheia')
      store.set(key, value)
    },
  })
})

/** Modo livre já aberto, com estas peças na mesa. */
function open(parts: SavedPart[]) {
  const workshop = table(parts)
  Storage.saveDraft(workshop.serialize(''))
  const free = new FreeMode(workshop as unknown as Workshop)
  free.enter()
  return { workshop, free }
}

describe('abrir uma máquina pronta', () => {
  it('guarda antes a máquina que estava na mesa e avisa', () => {
    const { workshop, free } = open(MINE)
    expect(free.openReady(READY_SETS[0])).toBe(true)
    expect(free.list().map((b) => b.name)).toEqual(['Máquina 1'])
    expect(free.list()[0].parts).toEqual(MINE)
    expect(workshop.parts).toEqual(READY_SETS[0].parts)
    expect(workshop.messages[0]).toContain('Máquina 1')
    expect(workshop.setPlaying).toHaveBeenCalledWith(true)
  })

  it('não guarda de novo o que já está salvo, nem uma pronta que ninguém mexeu', () => {
    const { workshop, free } = open(MINE)
    free.save('Minha')
    workshop.messages.length = 0
    for (const set of READY_SETS) free.openReady(set)
    expect(free.list().map((b) => b.name)).toEqual(['Minha'])
    expect(workshop.messages).toEqual([])
  })

  it('guarda uma pronta que foi modificada', () => {
    const { workshop, free } = open([])
    free.openReady(READY_SETS[0])
    workshop.parts = [...READY_SETS[0].parts, { id: 'novo', kind: 'spur', x: 12, z: 12, level: 0, teeth: 8 }]
    free.openReady(READY_SETS[1])
    expect(free.list()).toHaveLength(1)
  })

  it('sem espaço para guardar, deixa a mesa como está', () => {
    const { workshop, free } = open(MINE)
    full = true
    expect(free.openReady(READY_SETS[0])).toBe(false)
    expect(workshop.parts).toEqual(MINE)
  })
})

describe('assinatura', () => {
  it('ignora ids, cores e quanto a cremalheira já andou', () => {
    const rack = (x: number, id: string): SavedPart[] => [
      { id, kind: 'rack', x: x * Math.cos(0.5), z: -x * Math.sin(0.5) + 3, level: 0, teeth: 8, angle: 0.5, color: id },
    ]
    expect(signature(rack(0, 'a'))).toBe(signature(rack(2.7, 'b')))
  })

  it('percebe a manivela em outra peça', () => {
    const moved = MINE.map((p) => (p.mountedOn ? { ...p, mountedOn: 'p2' } : p))
    expect(signature(moved)).not.toBe(signature(MINE))
  })
})
