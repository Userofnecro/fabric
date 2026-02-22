import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

function FloatingOrb({ position, color, scale, speed, distort }) {
    const meshRef = useRef();
    useFrame(state => {
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3;
            meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * speed * 0.3) * 0.2;
        }
    });
    return (
        <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.8}>
            <Sphere ref={meshRef} args={[scale, 64, 64]} position={position}>
                <MeshDistortMaterial
                    color={color}
                    attach="material"
                    distort={distort}
                    speed={2}
                    roughness={0.1}
                    metalness={0.8}
                    transparent
                    opacity={0.85}
                />
            </Sphere>
        </Float>
    );
}

function FabricRibbon() {
    const meshRef = useRef();
    const geometry = useMemo(() => {
        const geo = new THREE.PlaneGeometry(6, 2, 64, 32);
        return geo;
    }, []);

    useFrame(state => {
        if (!meshRef.current) return;
        const positions = meshRef.current.geometry.attributes.position;
        const time = state.clock.elapsedTime;
        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i);
            const y = positions.getY(i);
            const wave = Math.sin(x * 1.5 + time) * 0.3 + Math.cos(y * 2 + time * 0.7) * 0.15;
            positions.setZ(i, wave);
        }
        positions.needsUpdate = true;
        meshRef.current.geometry.computeVertexNormals();
        meshRef.current.rotation.y = time * 0.1;
    });

    return (
        <mesh ref={meshRef} geometry={geometry} position={[0, 0, 0]}>
            <meshStandardMaterial
                color="#c9a96e"
                metalness={0.9}
                roughness={0.1}
                side={THREE.DoubleSide}
                transparent
                opacity={0.6}
            />
        </mesh>
    );
}

function ParticleField() {
    const points = useRef();
    const particleCount = 800;

    const [positions, colors] = useMemo(() => {
        const pos = new Float32Array(particleCount * 3);
        const col = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
            const gold = new THREE.Color('#c9a96e');
            const white = new THREE.Color('#f5f3ef');
            const mix = Math.random() > 0.7 ? gold : white;
            col[i * 3] = mix.r;
            col[i * 3 + 1] = mix.g;
            col[i * 3 + 2] = mix.b;
        }
        return [pos, col];
    }, []);

    useFrame(state => {
        if (points.current) {
            points.current.rotation.y = state.clock.elapsedTime * 0.03;
            points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
        }
    });

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-color" args={[colors, 3]} />
            </bufferGeometry>
            <pointsMaterial size={0.03} vertexColors transparent opacity={0.6} sizeAttenuation />
        </points>
    );
}

export default function HeroCanvas() {
    return (
        <Canvas
            camera={{ position: [0, 0, 6], fov: 60 }}
            style={{ width: '100%', height: '100%' }}
            gl={{ antialias: true, alpha: true }}
        >
            <ambientLight intensity={0.1} />
            <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
            <pointLight position={[-3, 2, 3]} intensity={1.2} color="#c9a96e" />
            <pointLight position={[3, -2, -3]} intensity={0.6} color="#a07840" />

            <Stars radius={80} depth={50} count={2000} factor={3} saturation={0} fade speed={0.5} />
            <ParticleField />
            <FabricRibbon />

            <FloatingOrb
                position={[-3.5, 1.2, -1]}
                color="#c9a96e"
                scale={0.9}
                speed={1.2}
                distort={0.5}
            />
            <FloatingOrb
                position={[3.2, -1.5, -2]}
                color="#1a1a2e"
                scale={1.2}
                speed={0.8}
                distort={0.4}
            />
            <FloatingOrb
                position={[0.5, 2.5, -3]}
                color="#4a3020"
                scale={0.6}
                speed={1.5}
                distort={0.6}
            />
        </Canvas>
    );
}
