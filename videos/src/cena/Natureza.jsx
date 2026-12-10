import React from 'react';
import {random} from 'remotion';
import {caixaArredondada} from './formas';

// Elementos do cenário (praça): árvores low-poly, arbustos, flores, nuvens, postes e bancos.
const Mat = ({cor, r = 0.8, ...resto}) => <meshStandardMaterial color={cor} roughness={r} {...resto} />;

const VERDES = ['#4cb85a', '#62c46a', '#3fa653', '#7bd06f'];

export const Arvore = ({posicao, escala = 1, semente = 0}) => {
  const r = (k) => random(`arvore-${semente}-${k}`);
  const c1 = VERDES[Math.floor(r('c1') * VERDES.length)];
  const c2 = VERDES[Math.floor(r('c2') * VERDES.length)];
  return (
    <group position={posicao} scale={escala} rotation={[0, r('g') * 6, 0]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 1.1, 8]} />
        <Mat cor="#9a6a3c" />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow>
        <icosahedronGeometry args={[0.75, 1]} />
        <Mat cor={c1} flatShading />
      </mesh>
      <mesh position={[0.45, 1.2, 0.15]} castShadow>
        <icosahedronGeometry args={[0.48, 1]} />
        <Mat cor={c2} flatShading />
      </mesh>
      <mesh position={[-0.35, 1.9, -0.1]} castShadow>
        <icosahedronGeometry args={[0.45, 1]} />
        <Mat cor={c2} flatShading />
      </mesh>
    </group>
  );
};

export const Arbusto = ({posicao, escala = 1, cor = '#4cb85a'}) => (
  <group position={posicao} scale={escala}>
    {[[0, 0.3, 0, 0.38], [0.35, 0.22, 0.05, 0.28], [-0.32, 0.22, -0.02, 0.27]].map(([x, y, z, s], i) => (
      <mesh key={i} position={[x, y, z]} castShadow>
        <icosahedronGeometry args={[s, 1]} />
        <Mat cor={cor} flatShading />
      </mesh>
    ))}
  </group>
);

const CORES_FLOR = ['#ff6b8b', '#ffd43b', '#ffffff', '#b388ff', '#ff8c42'];

export const Flores = ({centro, raio = 1.2, quantas = 10, semente = 0}) => (
  <group position={[centro[0], 0, centro[1]]}>
    {new Array(quantas).fill(0).map((_, i) => {
      const r = (k) => random(`flor-${semente}-${i}-${k}`);
      const a = r('a') * Math.PI * 2;
      const d = Math.sqrt(r('d')) * raio;
      return (
        <group key={i} position={[Math.cos(a) * d, 0, Math.sin(a) * d]}>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.18, 4]} />
            <Mat cor="#3fa653" />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <icosahedronGeometry args={[0.065, 0]} />
            <Mat cor={CORES_FLOR[Math.floor(r('c') * CORES_FLOR.length)]} r={0.6} flatShading />
          </mesh>
        </group>
      );
    })}
  </group>
);

export const Nuvem = ({posicao, escala = 1}) => (
  <group position={posicao} scale={escala}>
    {[[0, 0, 0, 0.9], [0.9, -0.15, 0, 0.7], [-0.9, -0.2, 0, 0.65], [0.3, 0.45, 0, 0.6]].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]}>
        <icosahedronGeometry args={[r, 2]} />
        <Mat cor="#ffffff" r={1} emissive="#ffffff" emissiveIntensity={0.25} />
      </mesh>
    ))}
  </group>
);

export const Poste = ({posicao}) => (
  <group position={posicao}>
    <mesh position={[0, 1.2, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.07, 2.4, 10]} />
      <Mat cor="#2f6b5a" r={0.4} />
    </mesh>
    <mesh position={[0, 0.06, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.16, 0.12, 12]} />
      <Mat cor="#2f6b5a" r={0.4} />
    </mesh>
    <mesh position={[0, 2.5, 0]} castShadow>
      <sphereGeometry args={[0.19, 20, 14]} />
      <Mat cor="#fffbe8" r={0.2} emissive="#fff3c4" emissiveIntensity={0.35} />
    </mesh>
  </group>
);

export const Banco = ({posicao, giro = 0}) => (
  <group position={posicao} rotation={[0, giro, 0]}>
    {[0.42, 0.56].map((z, i) => (
      <mesh key={i} position={[0, 0.42, z - 0.5]} geometry={caixaArredondada(1.4, 0.07, 0.13, 0.03)} castShadow>
        <Mat cor="#c98b4a" r={0.7} />
      </mesh>
    ))}
    {[0.68, 0.84].map((y, i) => (
      <mesh key={i} position={[0, y, -0.12]} geometry={caixaArredondada(1.4, 0.11, 0.06, 0.03)} castShadow>
        <Mat cor="#c98b4a" r={0.7} />
      </mesh>
    ))}
    {[-0.55, 0.55].map((x) => (
      <mesh key={x} position={[x, 0.3, 0]} geometry={caixaArredondada(0.08, 0.6, 0.4, 0.03)} castShadow>
        <Mat cor="#3a3f4b" r={0.5} />
      </mesh>
    ))}
  </group>
);
