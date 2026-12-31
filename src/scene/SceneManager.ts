import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { TABLE_HALF, type ThemeId } from '../config'
import { CameraRig, type Insets } from './CameraRig'
import { SCENERIES } from './themes'
import { discard, type Scenery, type Stage } from './themes/kit'

/** Maior passo de tempo aceito num frame — evita salto ao voltar de outra aba. */
const MAX_DELTA = 1 / 20

/** O que está enquadrado agora. `null` = a criança mexeu na câmera. */
export type Framing = 'maquina' | 'mesa' | null

export class SceneManager {
  readonly scene = new THREE.Scene()
  readonly renderer: THREE.WebGLRenderer
  readonly rig = new CameraRig()

  private readonly sun = new THREE.DirectionalLight()
  private scenery: Scenery | null = null
  private theme: ThemeId | null = null
  private room: THREE.Texture | null = null
  private surroundings: THREE.WebGLRenderTarget | null = null
  private disposed = false
  private frame = 0
  private lastTime = 0
  private framing: Framing = null
  private readonly onFrame: Array<(dt: number) => void> = []
  private readonly resizeObserver: ResizeObserver

  /** Pontos que a máquina montada ocupa; quem sabe disso é o Workshop. */
  machinePoints: () => THREE.Vector3[] = () => []

  private readonly stage: Stage = {
    camera: this.rig.camera,
    ceiling: () => this.machinePoints().reduce((top, point) => Math.max(top, point.y), 0),
  }

  constructor(
    private readonly container: HTMLElement,
    theme: ThemeId,
  ) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    // Segura os brilhos sem desbotar as cores vivas das peças.
    this.renderer.toneMapping = THREE.NeutralToneMapping
    this.renderer.domElement.style.touchAction = 'none'
    this.renderer.domElement.style.display = 'block'
    container.appendChild(this.renderer.domElement)

    this.setupLights()
    this.setTheme(theme)

    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(container)
    this.resize()
  }

  private setupLights(): void {
    this.furnish()
    // O iPad pode apagar a memória de vídeo com o app em segundo plano. O three refaz
    // as texturas, mas não o que foi calculado nela: sem isto a sombra voltaria preta.
    this.renderer.domElement.addEventListener('webglcontextrestored', () => {
      this.furnish()
      this.reflect(this.scenery?.environment)
    })

    const key = this.sun
    key.position.set(8, 16, 10)
    key.castShadow = true
    key.shadow.mapSize.set(3072, 3072)
    key.shadow.radius = 3
    key.shadow.bias = -0.0004
    key.shadow.normalBias = 0.02
    const size = TABLE_HALF * 1.4
    key.shadow.camera.left = -size
    key.shadow.camera.right = size
    key.shadow.camera.top = size
    key.shadow.camera.bottom = -size
    key.shadow.camera.near = 1
    key.shadow.camera.far = 60
    this.scene.add(key)
  }

  /**
   * O aço dos eixos só parece aço se tiver um ambiente para refletir. A sala é gerada
   * por código, sem arquivo para baixar.
   */
  private furnish(): void {
    const pmrem = new THREE.PMREMGenerator(this.renderer)
    const room = new RoomEnvironment()
    this.room = pmrem.fromScene(room, 0.03).texture
    room.dispose()
    pmrem.dispose()
  }

  /** Troca a mesa e o que existe em volta dela. As peças não são tocadas. */
  setTheme(theme: ThemeId): void {
    if (theme === this.theme) return
    this.theme = theme
    const scenery = SCENERIES[theme]()
    if (!scenery.ready) return this.showScenery(scenery)
    // Enquanto as fotos chegam, continua o cenário de antes (ou só a cor de fundo).
    if (!this.scenery) this.scene.background = scenery.background
    void scenery.ready.then(() => {
      if (this.theme === theme && !this.disposed) this.showScenery(scenery)
      else discardScenery(scenery)
    })
  }

  private showScenery(scenery: Scenery): void {
    if (this.scenery) {
      this.scene.remove(this.scenery.group)
      discardScenery(this.scenery)
    }
    this.scenery = scenery
    this.scene.add(scenery.group)
    this.scene.background = scenery.background
    this.scene.fog = scenery.fog ?? null
    this.reflect(scenery.environment)
    this.scene.environmentIntensity = scenery.ambient
    this.sun.color.set(scenery.sun.color)
    this.sun.intensity = scenery.sun.intensity
  }

  /** O que os metais refletem: o panorama do tema ou a sala neutra. */
  private reflect(panorama: THREE.Texture | undefined): void {
    this.surroundings?.dispose()
    this.surroundings = null
    if (panorama) {
      const pmrem = new THREE.PMREMGenerator(this.renderer)
      this.surroundings = pmrem.fromEquirectangular(panorama)
      pmrem.dispose()
    }
    this.scene.environment = this.surroundings?.texture ?? this.room
  }

  /** Só para testes: não espera o acaso para mostrar um acontecimento raro do tema. */
  surprise(name: string): boolean {
    return this.scenery?.surprise?.(name, this.stage) ?? false
  }

  addFrameListener(listener: (dt: number) => void): void {
    this.onFrame.push(listener)
  }

  start(): void {
    this.lastTime = performance.now()
    const tick = (now: number) => {
      this.frame = requestAnimationFrame(tick)
      const dt = Math.min((now - this.lastTime) / 1000, MAX_DELTA)
      this.lastTime = now
      for (const listener of this.onFrame) listener(dt)
      this.scenery?.update?.(now / 1000, this.stage)
      this.rig.update(dt)
      this.renderer.render(this.scene, this.rig.camera)
    }
    this.frame = requestAnimationFrame(tick)
  }

  resize(): void {
    const width = this.container.clientWidth || window.innerWidth
    const height = this.container.clientHeight || window.innerHeight
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    // O setSize PRECISA escrever o tamanho CSS (terceiro argumento ausente).
    // Com `false`, numa tela retina o canvas aparece com o dobro do tamanho, só
    // o quarto superior esquerdo fica visível e o centro da cena vai parar no
    // canto da tela. Em monitor comum (densidade 1) o erro é invisível.
    this.renderer.setSize(width, height)
    this.rig.setViewport(width, height)
    this.reframe()
    this.renderer.render(this.scene, this.rig.camera)
  }

  /** Avisa quanto da borda da tela está coberto por controles. */
  setInsets(insets: Insets): void {
    this.rig.setInsets(insets)
    this.reframe()
  }

  // -- enquadramento ------------------------------------------------------------

  /** A criança mexeu na câmera: a partir daqui a vista é dela. */
  releaseFraming(): void {
    this.framing = null
  }

  /** Enquadra a máquina; se ela já está enquadrada, mostra a mesa inteira. */
  center(): void {
    this.frameOn(this.framing === 'maquina' ? 'mesa' : 'maquina')
  }

  frameOn(framing: 'maquina' | 'mesa', animate = true): void {
    const points = framing === 'mesa' ? tablePoints() : this.machineArea()
    this.rig.goTo(this.rig.viewFitting(points), animate)
    this.framing = framing
  }

  /** Traz os pontos para a vista só se algum estiver fora dela. */
  reveal(points: THREE.Vector3[]): void {
    if (this.framing === 'maquina' || !this.rig.sees(points)) this.frameOn('maquina')
  }

  /** Tela girou ou os controles mudaram: refaz o enquadramento, se ainda vale. */
  private reframe(): void {
    if (this.framing) this.frameOn(this.framing, false)
  }

  /** A máquina, com uma área mínima para uma peça só não encher a tela. */
  private machineArea(): THREE.Vector3[] {
    const points = this.machinePoints()
    const box = new THREE.Box3()
    if (points.length > 0) box.setFromPoints(points)
    else box.set(new THREE.Vector3(), new THREE.Vector3())
    const middle = box.getCenter(new THREE.Vector3())
    return [...points, ...rectangle(middle.x, middle.z, 9, 5.5)]
  }

  dispose(): void {
    cancelAnimationFrame(this.frame)
    this.resizeObserver.disconnect()
    this.disposed = true
    if (this.scenery) discardScenery(this.scenery)
    this.surroundings?.dispose()
    this.renderer.dispose()
    this.renderer.domElement.remove()
  }
}

function discardScenery(scenery: Scenery): void {
  discard(scenery.group)
  scenery.environment?.dispose()
  scenery.dispose?.()
}

function rectangle(x: number, z: number, halfX: number, halfZ: number): THREE.Vector3[] {
  return [-1, 1].flatMap((sx) => [-1, 1].map((sz) => new THREE.Vector3(x + sx * halfX, 0, z + sz * halfZ)))
}

function tablePoints(): THREE.Vector3[] {
  return rectangle(0, 0, TABLE_HALF, TABLE_HALF)
}
