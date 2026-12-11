import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import type { MotionValue } from 'framer-motion'

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = r * p * 2.0;
      a *= 0.5;
    }
    return v;
  }

  float sdSegment(vec2 p, vec2 a, vec2 b, float r) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - r;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.05;
    float sc = uProgress * 2.0;

    vec3 cA = vec3(0.78, 0.96, 0.32);
    vec3 cB = vec3(1.0, 0.45, 0.24);
    vec3 cC = vec3(0.35, 0.52, 1.0);
    vec3 accent = mix(cA, cB, clamp(sc, 0.0, 1.0));
    accent = mix(accent, cC, clamp(sc - 1.0, 0.0, 1.0));

    vec2 q = vec2(uv.x * 1.6, uv.y * 2.4);
    q.y += uProgress * 0.6;

    float n1 = fbm(q + vec2(t * 2.0, -t));
    float n2 = fbm(q * 1.7 + vec2(-t * 1.6, t * 1.2) + 4.1);
    float flow = smoothstep(0.28, 0.95, n1 * 0.65 + n2 * 0.55);

    vec3 col = vec3(0.015, 0.015, 0.02);
    col = mix(col, accent * 0.13, n2 * 0.9);
    col = mix(col, accent * 0.75, pow(flow, 2.4));

    float core = smoothstep(0.62, 1.0, n1 + n2 * 0.5);
    col += accent * core * 0.55;
    col += accent * 0.05 * smoothstep(1.0, 0.35, uv.y);

    col *= 1.0 - 0.035 * step(0.5, fract(uv.y * 180.0));
    col += (hash(uv + uTime) - 0.5) * 0.035;

    float vx = smoothstep(0.0, 0.35, uv.x) * smoothstep(1.0, 0.65, uv.x);
    float vy = smoothstep(0.0, 0.33, uv.y) * smoothstep(1.0, 0.7, uv.y);
    col *= mix(0.45, 1.0, vx * vy);
    col *= mix(0.3, 1.0, smoothstep(0.0, 0.22, uv.y));

    float py = 0.045;
    float barMask = (1.0 - smoothstep(0.0, 0.0018, abs(uv.y - py))) * step(0.08, uv.x) * step(uv.x, 0.92);
    col = mix(col, vec3(1.0), barMask * 0.16);
    float fillMask = (1.0 - smoothstep(0.0, 0.0018, abs(uv.y - py))) * step(0.08, uv.x) * step(uv.x, 0.08 + 0.84 * fract(uTime * 0.055));
    col = mix(col, accent + 0.22, fillMask);

    // Reel UI: auto-captions
    vec2 sp = vec2(uv.x / 2.18, uv.y);
    float cap1 = 1.0 - smoothstep(0.0, 0.003, sdSegment(sp, vec2(0.042, 0.235), vec2(0.36, 0.235), 0.009));
    float cap2 = 1.0 - smoothstep(0.0, 0.003, sdSegment(sp, vec2(0.042, 0.192), vec2(0.27, 0.192), 0.009));
    col = mix(col, vec3(1.0), cap1 * 0.78);
    col = mix(col, vec3(1.0), cap2 * 0.5);

    gl_FragColor = vec4(col, 1.0);
  }
`

type Keyframes = [number, number][]

function sample(p: number, keys: Keyframes) {
  if (p <= keys[0][0]) return keys[0][1]
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i][0]) {
      const [p0, v0] = keys[i - 1]
      const [p1, v1] = keys[i]
      const t = (p - p0) / (p1 - p0 || 1)
      const smooth = t * t * (3 - 2 * t)
      return v0 + (v1 - v0) * smooth
    }
  }
  return keys[keys.length - 1][1]
}

const phoneX: Keyframes = [
  [0, 1.8],
  [0.3, 1.8],
  [0.44, -1.8],
  [0.62, -1.8],
  [0.78, 1.6],
  [1, 1.6],
]

const phoneRotY: Keyframes = [
  [0, -0.42],
  [0.3, -0.42],
  [0.44, 0.4],
  [0.62, 0.4],
  [0.78, -0.32],
  [1, -0.32],
]

const phoneRotZ: Keyframes = [
  [0, 0.06],
  [0.3, 0.06],
  [0.44, -0.06],
  [0.62, -0.06],
  [0.78, 0.03],
  [1, 0.03],
]

function Phone({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null)
  const smooth = useRef(0)
  const { size } = useThree()
  const mobile = size.width <= 900

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
    }),
    [],
  )

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        toneMapped: false,
      }),
    [uniforms],
  )

  useEffect(() => () => material.dispose(), [material])

  useFrame((state, delta) => {
    smooth.current = THREE.MathUtils.damp(smooth.current, progress.get(), 5, delta)
    const p = smooth.current
    const t = state.clock.elapsedTime

    if (group.current) {
      const targetX = mobile ? 0 : sample(p, phoneX)
      const targetY = mobile ? -3.05 : Math.sin(p * Math.PI) * 0.12
      const targetScale = mobile ? 0.55 : 0.92

      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX, 6, delta)
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 6, delta)
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        sample(p, phoneRotY) + state.pointer.x * 0.08,
        6,
        delta,
      )
      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        -state.pointer.y * 0.06 + Math.sin(t * 0.6) * 0.02,
        6,
        delta,
      )
      group.current.rotation.z = THREE.MathUtils.damp(
        group.current.rotation.z,
        sample(p, phoneRotZ),
        6,
        delta,
      )

      const s = THREE.MathUtils.damp(group.current.scale.x, targetScale, 6, delta)
      group.current.scale.setScalar(s)
    }

    material.uniforms.uTime.value = t
    material.uniforms.uProgress.value = p
  })

  return (
    <group ref={group}>
      <RoundedBox args={[2.3, 4.7, 0.24]} radius={0.3} smoothness={8}>
        <meshStandardMaterial color="#111113" metalness={0.9} roughness={0.3} envMapIntensity={1.4} />
      </RoundedBox>

      <mesh position={[0, 0, 0.122]}>
        <planeGeometry args={[2.02, 4.4]} />
        <primitive object={material} attach="material" />
      </mesh>

      <mesh position={[0, 0, 0.129]}>
        <planeGeometry args={[2.02, 4.4]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.055} roughness={0.06} metalness={0} />
      </mesh>

      <pointLight position={[0, 0, 1.1]} intensity={9} distance={6} color="#c9f24d" />
    </group>
  )
}

function Rings({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null)
  const mobile = useThree((state) => state.size.width <= 900)

  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const p = progress.get()
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, sample(p, phoneX) * 0.85, 4, delta)
    group.current.rotation.x = 1.3 + Math.sin(t * 0.18) * 0.06
    group.current.rotation.y = 0.16 + Math.sin(t * 0.12) * 0.08
    group.current.rotation.z = 0.18 + t * 0.03 + p * 0.4
  })

  return (
    <group ref={group} position={[1.5, 0.05, -2.6]} scale={mobile ? 0.72 : 1}>
      <mesh>
        <torusGeometry args={[2.15, 0.011, 12, 220]} />
        <meshBasicMaterial color="#c9f24d" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[0.2, 0.1, 0.08]}>
        <torusGeometry args={[2.55, 0.005, 8, 200]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.11} />
      </mesh>
    </group>
  )
}

function SceneContents({ progress }: { progress: MotionValue<number> }) {
  const mobile = useThree((state) => state.size.width <= 900)

  useFrame((state, delta) => {
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.22, 2.5, delta)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.14, 2.5, delta)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} />
      <spotLight position={[-6, 3, 4]} angle={0.5} penumbra={1} intensity={30} color="#c9f24d" distance={30} />
      <pointLight position={[6, -2, 3]} intensity={12} color="#ff8a5c" distance={20} />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.6} position={[0, 5, -4]} scale={[10, 6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2} position={[4, 0, 2]} scale={[3, 7, 1]} color="#d6ff8a" />
        <Lightformer form="rect" intensity={1.6} position={[-5, 1, 1]} scale={[2, 8, 1]} color="#ffb38a" />
        <Lightformer form="ring" intensity={2.2} position={[0, 0, 5]} scale={3.5} color="#ffffff" />
      </Environment>

      <Phone progress={progress} />
      <Rings progress={progress} />

      <group scale={mobile ? 0.72 : 1}>
        <Float speed={1.4} rotationIntensity={0.45} floatIntensity={0.9}>
          <mesh position={[3.15, 0.85, 0.3]} rotation={[0.4, 0.2, 0.9]}>
            <capsuleGeometry args={[0.12, 0.56, 8, 24]} />
            <meshStandardMaterial color="#c9f24d" metalness={0.55} roughness={0.28} envMapIntensity={1.2} />
          </mesh>
        </Float>

        <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.7}>
          <mesh position={[3.05, -1.75, 0.7]}>
            <sphereGeometry args={[0.22, 48, 48]} />
            <meshStandardMaterial color="#dfe0dc" metalness={1} roughness={0.08} envMapIntensity={1.7} />
          </mesh>
        </Float>
      </group>

      <Sparkles count={70} scale={[11, 7, 6]} size={1.5} speed={0.3} opacity={0.55} color="#dcff7d" noise={0.6} />
    </>
  )
}

export default function Scene({ progress, active = true }: { progress: MotionValue<number>; active?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.5], fov: 35 }}
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="scene-canvas"
    >
      <Suspense fallback={null}>
        <SceneContents progress={progress} />
      </Suspense>
    </Canvas>
  )
}
