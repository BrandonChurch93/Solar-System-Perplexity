import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { config } from '../src/config'
import type { Shot } from '../src/core/types'
import { FilmDirector } from '../src/director/film'
import { plans } from '../src/director/plans'
import { aimAt, PLATE_REST, STAR_LEVEL, starShare } from '../src/space/aim'

const SECOND: [number, number, number] = [50, -15, 50]
const deg = (a: THREE.Quaternion, b: THREE.Quaternion): number => THREE.MathUtils.radToDeg(a.clone().normalize().angleTo(b.clone().normalize()))

describe('two sky aims of a stop', () => {
  const base = new FilmDirector(plans)
  const plan = [...plans].reverse().find((p) => p.p.skyAim?.terrain && !p.p.skyAim.dive && base.sky.turns[p.id])!
  const id = plan.id
  const seg = (kind: string) => config.segments.find((s) => s.id === id + '.' + kind)!
  const surface = seg('terrain')
  const judged = surface.firstFrame + Math.floor(config.raw.judged.fractions.terrain * surface.frames + 1e-9)
  const span: [number, number] = [judged - 6, judged + 6]
  const kept = plan.p.skyAim
  const build = (aim: typeof kept): FilmDirector => {
    plan.p.skyAim = aim
    try {
      return new FilmDirector(plans)
    } finally {
      plan.p.skyAim = kept
    }
  }
  const film = build({ ...kept, dive: SECOND, turn: span })
  const times: number[] = []
  for (let f = seg('dive').firstFrame; f < seg('rise').endFrame; f += 3.5) times.push(f)
  for (let f = span[0] - 1; f <= span[1] + 2; f += 0.125) times.push(f)
  const pair = (f: number): [Shot, Shot] => [base.shotAt(Math.floor(f), f / config.fps), film.shotAt(Math.floor(f), f / config.fps)]
  const rest = (s: Shot): string => {
    const o = JSON.parse(JSON.stringify(s)) as Record<string, unknown>
    delete o.skyTurn
    delete o.skyTurnSeen
    delete o.skyPlate
    return JSON.stringify(o)
  }
  // What a shot's seen turn of the sky takes out of its star turn (Shot.skyTurnSeen, given after a stop's aim for its way in).
  const stepOut = (s: Shot): THREE.Quaternion => s.skyTurn.clone().invert().multiply(s.skyTurnSeen!)

  it('a stop that names one aim has no second turn and its shots carry no plate aim', () => {
    expect(base.sky.dives[id]).toBeUndefined()
    for (const f of times) expect(base.shotAt(Math.floor(f), f / config.fps).skyPlate).toBeUndefined()
  })

  it('the second aim is read as the first: the judged surface view lies on it under the dive turn', () => {
    const d = film.sky.dives[id]!
    const cam = film.shotAt(judged, judged / config.fps).camera.quaternion
    const seen = film.sky.frame.clone().multiply(d.turn.clone().invert()).multiply(cam)
    expect(Math.abs(seen.dot(aimAt(SECOND[0], SECOND[1], SECOND[2])))).toBeGreaterThan(1 - 1e-6)
    expect(d.from).toBeCloseTo(span[0] / config.fps, 12)
    expect(d.to).toBeCloseTo((span[1] + 1) / config.fps, 12)
    expect(film.sky.turns[id]!.toArray()).toEqual(base.sky.turns[id]!.toArray())
    expect(film.sky.patches[id]!.terrain.toArray()).toEqual(base.sky.patches[id]!.terrain.toArray())
  })

  it('the surface view holds the dive turn before the named frames and the first turn after them', () => {
    const d = film.sky.dives[id]!
    const before = film.shotAt(span[0] - 1, (span[0] - 0.01) / config.fps)
    const after = film.shotAt(span[1] + 1, (span[1] + 1.01) / config.fps)
    expect(before.skyTurn.toArray()).toEqual(d.turn.toArray())
    expect(before.skyPlate).toEqual({ aim: d.aim, turning: false })
    expect(after.skyTurn.toArray()).toEqual(film.sky.turns[id]!.toArray())
    expect(after.skyPlate).toEqual({ aim: film.sky.patches[id]!.terrain, turning: false })
    const mid = film.shotAt(judged, (judged + 0.5) / config.fps)
    expect(mid.skyPlate!.turning).toBe(true)
    expect(deg(mid.skyTurn, d.turn)).toBeCloseTo(deg(d.turn, film.sky.turns[id]!) / 2, 3)
  })

  it('the turn is a function of time without a step', () => {
    const d = film.sky.dives[id]!
    const whole = deg(d.turn, film.sky.turns[id]!)
    expect(whole).toBeGreaterThan(1)
    const step = 1 / 64
    let largest = 0
    let sum = 0
    for (let f = span[0] - 1; f < span[1] + 2; f += step) {
      const a = film.shotAt(Math.floor(f), f / config.fps).skyTurn
      const b = film.shotAt(Math.floor(f + step), (f + step) / config.fps).skyTurn
      largest = Math.max(largest, deg(a, b))
      sum += deg(a, b)
    }
    expect(sum).toBeCloseTo(whole, 3)
    expect(largest).toBeLessThan(((whole * 1.875) / (span[1] + 1 - span[0])) * step * 1.001)
  })

  it('nothing but the star turn and the plate aim moves: the camera, the Sun and the sky of the lens keep their values', () => {
    for (const f of times) {
      const [a, b] = pair(f)
      expect(rest(b)).toBe(rest(a))
      expect(b.sun.dir.toArray()).toEqual(a.sun.dir.toArray())
      expect(b.skyQuaternion.toArray()).toEqual(a.skyQuaternion.toArray())
      // The seen turn is the star turn with a step taken out: it moves with the star turn, and the step is the same.
      expect(b.skyTurnSeen === undefined).toBe(a.skyTurnSeen === undefined)
      if (a.skyTurnSeen) expect(deg(stepOut(b), stepOut(a))).toBeLessThan(1e-5)
    }
  })

  it('after the named frames every shot is the shot of the one aim, to the bit', () => {
    for (const f of times.filter((t) => t >= span[1] + 1)) {
      const [a, b] = pair(f)
      expect(b.skyTurn.toArray()).toEqual(a.skyTurn.toArray())
      expect(b.skyPlate!.aim.toArray()).toEqual(base.sky.patches[id]!.terrain.toArray())
    }
  })

  it('the surface plate keeps its place in the picture while the stars turn under it', () => {
    const place = (s: Shot, aim: THREE.Quaternion): THREE.Quaternion => aim.clone().invert().multiply(film.sky.frame).multiply(s.skyTurn.clone().invert()).multiply(s.skyQuaternion)
    let moved = 0
    for (let f = span[0] - 1; f <= span[1] + 2; f += 0.125) {
      const [a, b] = pair(f)
      expect(b.sets[0]!.view).toBe('terrain')
      moved = Math.max(moved, 1 - Math.abs(place(b, b.skyPlate!.aim).dot(place(a, base.sky.patches[id]!.terrain))))
    }
    expect(moved).toBeLessThan(1e-6)
  })

  it('a second aim without its frames, with frames out of order or outside the stop is refused when the film is built', () => {
    expect(() => build({ ...kept, dive: SECOND })).toThrow(/second sky aim/)
    expect(() => build({ ...kept, dive: SECOND, turn: [span[1], span[0]] })).toThrow(/second sky aim/)
    expect(() => build({ ...kept, dive: SECOND, turn: [seg('dive').firstFrame - 1, span[1]] })).toThrow(/second sky aim/)
    expect(() => build({ ...kept, dive: SECOND, turn: [span[0], seg('rise').endFrame] })).toThrow(/second sky aim/)
    expect(() => build({ ...kept, dive: SECOND, turn: [seg('dive').firstFrame, seg('rise').endFrame - 1] })).not.toThrow()
  })
})

describe('the share of the stars a plate leaves in the frame', () => {
  const frame = new THREE.Quaternion()
  const still = new THREE.Quaternion()
  const tan = Math.tan(THREE.MathUtils.degToRad(30))
  const plate = (margin: number, more: Partial<{ add: boolean; ring: [number, number, number, number]; unfold: [number, number] }> = {}, vfovDeg = 60) => {
    const wide = 1 + 2 * margin
    const reach = Math.tan(THREE.MathUtils.degToRad(vfovDeg / 2)) * wide
    return { aim: new THREE.Quaternion(), tan: [(reach * 16) / 9, reach] as [number, number], add: false, ring: [0.5, 0.5, -1, 0] as [number, number, number, number], edge: margin / wide, ...more }
  }
  const shot = (yawDeg: number, vfov = 60) => ({ skyQuaternion: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(yawDeg)), skyTurn: still, camera: { vfov } })
  const share = (yawDeg: number, weight = 1, p = plate(0.125)): number => starShare(p, weight, shot(yawDeg), frame, 16 / 9)

  it('is nothing where every corner lies inside the full plate and grows as a corner leaves it', () => {
    expect(share(0, 1, plate(0.125, {}, 80))).toBe(0)
    expect(share(2, 1, plate(0.125, {}, 80))).toBe(0)
    expect(share(0, 1, plate(0.25))).toBeLessThan(1e-9)
    expect(share(0)).toBeLessThan(1e-9)
    let last = share(0)
    for (const yaw of [0.5, 1, 2, 3, 4, 5]) {
      const now = share(yaw)
      expect(now).toBeGreaterThan(last)
      last = now
    }
    expect(share(40)).toBe(1)
    expect(share(180)).toBe(1)
  })

  it('follows the feather of the sky shader at a corner', () => {
    const p = plate(0.125)
    const yaw = 3
    const v = new THREE.Vector3(-tan * 16 / 9, tan, -1).applyQuaternion(shot(yaw).skyQuaternion)
    const u = (v.x / -v.z / p.tan[0]) * 0.5 + 0.5
    const k = Math.min(u, 1 - u) / p.edge
    expect(share(-yaw)).toBeCloseTo(share(yaw), 12)
    expect(share(yaw)).toBeCloseTo(1 - k * k * (3 - 2 * k), 9)
  })

  it('counts the plate\'s weight, and an additive plate or a plate with a hole hides nothing', () => {
    expect(share(0, 0.4, plate(0.125, {}, 80))).toBeCloseTo(0.6, 12)
    expect(share(0, 1, plate(0.125, { add: true }, 80))).toBe(1)
    expect(share(0, 1, plate(0.125, { ring: [0.5, 0.5, 0.1, 0.3] }, 80))).toBe(1)
    expect(share(0, 1, plate(0.125, { ring: [0.5, 0.5, 0, -1] }, 80))).toBe(1)
  })

  it('the level under which the stars may turn is one percent', () => {
    expect(STAR_LEVEL).toBe(0.01)
  })
})

describe('a turn between two sky aims counts as standing a hair off an aim', () => {
  const film = new FilmDirector(plans)
  const ids = Object.keys(film.sky.dives)
  const rad = (a: THREE.Quaternion, b: THREE.Quaternion): number => a.clone().normalize().angleTo(b.clone().normalize())

  it('the film has a stop with two sky aims', () => {
    expect(ids.length).toBeGreaterThan(0)
  })

  for (const id of ids) {
    const d = film.sky.dives[id]!
    const to = film.sky.patches[id]!.terrain
    const first = Math.round(d.from * config.fps)
    const end = Math.round(d.to * config.fps)
    const at = (f: number): Shot => film.shotAt(Math.floor(f), f / config.fps)
    const left = (f: number): number => Math.min(rad(at(f).skyPlate!.aim, d.aim), rad(at(f).skyPlate!.aim, to))

    it(id + ': each middle of a shutter, at 30 and at 60 frames a second, is judged by what is left of the turn', () => {
      // The shutter of a film frame is open for its first half, so its middle is a quarter in; at 60 frames a second the middles are a quarter and three quarters in.
      let turning = 0
      for (let f = first - 2; f <= end + 2; f++) {
        for (const part of [0.25, 0.75]) {
          const p = at(f + part).skyPlate!
          expect(p.turning).toBe(left(f + part) > PLATE_REST)
          if (p.turning) turning++
        }
      }
      expect(turning).toBe((end - first) * 2 - 2)
    })

    it(id + ': the last middle at 60 frames a second stands, the one before it turns, and so at the start', () => {
      expect(left(end - 0.25)).toBeGreaterThan(0)
      expect(left(end - 0.25)).toBeLessThan(PLATE_REST / 2)
      expect(at(end - 0.25).skyPlate!.turning).toBe(false)
      expect(left(end - 0.75)).toBeGreaterThan(PLATE_REST * 10)
      expect(at(end - 0.75).skyPlate!.turning).toBe(true)
      expect(at(first + 0.25).skyPlate!.turning).toBe(false)
      expect(at(first + 0.75).skyPlate!.turning).toBe(true)
      expect(at(first - 0.25).skyPlate!.turning).toBe(false)
      expect(at(end + 0.25).skyPlate!.turning).toBe(false)
    })

    it(id + ': the aim itself is what it was: the turn eases from the first aim to the second over the named frames', () => {
      const whole = rad(d.aim, to)
      for (const f of [first + 0.25, first + 4.75, (first + end) / 2, end - 4.75, end - 0.25]) {
        const x = (f - first) / (end - first)
        const k = x * x * x * (x * (x * 6 - 15) + 10)
        expect(rad(at(f).skyPlate!.aim, d.aim)).toBeCloseTo(k * whole, 6)
      }
    })

    it(id + ': a star moves less than half a pixel of a picture of 3840 by 2160 inside the standing band, in the corner too', () => {
      const t = Math.tan(THREE.MathUtils.degToRad(at(end - 0.25).camera.vfov) / 2)
      const corner = (2160 / 2 / t) * (1 + t * t * (1 + (3840 / 2160) ** 2))
      expect(PLATE_REST * corner).toBeLessThan(0.5)
      expect(left(end - 0.25) * corner).toBeLessThan(0.25)
    })
  }
})
