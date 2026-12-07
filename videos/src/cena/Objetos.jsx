import React, {useMemo} from 'react';
import {caixaArredondada, coracao, linhaECG, seta} from './formas';
import {texturaDeTexto} from './textura';

// Objetos-símbolo grandes para os closes: coração, relógio e a placa com setas.
const Mat = ({cor, r = 0.45, ...resto}) => <meshStandardMaterial color={cor} roughness={r} {...resto} />;

// Coração "de brinquedo" com a linha de batimento. batida: 0 a 1 (pulso).
export const Coracao = ({posicao = [0, 0, 0], giro = 0, batida = 0, cor = '#E63946', revela = 1}) => {
  const ecg = linhaECG(9, 1.0);
  ecg.setDrawRange(0, Math.floor((ecg.index.count * revela) / 3) * 3);
  const s = 1 + batida * 0.12;
  return (
    <group position={posicao}>
      <mesh position={[0.5, 1.4, -1.2]} geometry={ecg} castShadow>
        <meshStandardMaterial color="#00A859" emissive="#00A859" emissiveIntensity={0.35} roughness={0.4} />
      </mesh>
      <group rotation={[0.05, giro, 0]} scale={[s, s, s]}>
        <mesh geometry={coracao()} castShadow>
          <Mat cor={cor} r={0.28} />
        </mesh>
        {/* brilho de plástico */}
        <mesh position={[-0.55, 0.45, 0.58]} rotation={[0, -0.4, 0.5]} scale={[1, 0.6, 0.2]}>
          <sphereGeometry args={[0.16, 16, 12]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.55} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};

// Relógio de parede grande. tempo: em "horas" (ponteiro dos minutos dá uma volta por hora).
export const Relogio = ({posicao = [0, 0, 0], tempo = 0, cor = '#E63946'}) => {
  const aMin = -tempo * Math.PI * 2;
  const aHora = -(tempo / 12) * Math.PI * 2 - 1.2;
  return (
    <group position={posicao}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[1.25, 1.25, 0.3, 64]} />
        <Mat cor={cor} r={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.12]}>
        <torusGeometry args={[1.22, 0.1, 16, 64]} />
        <Mat cor={cor} r={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.02, 64]} />
        <Mat cor="#ffffff" r={0.6} />
      </mesh>
      {new Array(12).fill(0).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const grande = i % 3 === 0;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.9, Math.cos(a) * 0.9, 0.18]} rotation={[0, 0, -a]}>
            <boxGeometry args={[grande ? 0.07 : 0.045, grande ? 0.2 : 0.12, 0.03]} />
            <Mat cor="#1b1f2a" />
          </mesh>
        );
      })}
      <group position={[0, 0, 0.2]} rotation={[0, 0, aHora]}>
        <mesh position={[0, 0.25, 0]} geometry={caixaArredondada(0.11, 0.6, 0.04, 0.05)} castShadow>
          <Mat cor="#1b1f2a" />
        </mesh>
      </group>
      <group position={[0, 0, 0.24]} rotation={[0, 0, aMin]}>
        <mesh position={[0, 0.36, 0]} geometry={caixaArredondada(0.08, 0.82, 0.04, 0.04)} castShadow>
          <Mat cor="#1b1f2a" />
        </mesh>
      </group>
      <mesh position={[0, 0, 0.27]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.06, 20]} />
        <Mat cor={cor} />
      </mesh>
      {/* sininhos em cima */}
      {[-1, 1].map((l) => (
        <mesh key={l} position={[l * 0.75, 1.15, -0.05]} rotation={[0, 0, l * -0.5]} castShadow>
          <sphereGeometry args={[0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <Mat cor="#FFD43B" r={0.3} />
        </mesh>
      ))}
    </group>
  );
};

// Uma placa em seta, com texto. pop: escala extra quando é "chamada".
const PlacaSeta = ({y, nome, cor, corTexto, direcao, pop = 1}) => {
  const tex = useMemo(
    () => texturaDeTexto({texto: nome, cor: corTexto, largura: 640, altura: 160, tamanho: nome.length > 5 ? 104 : 120, contorno: false}),
    [nome, corTexto],
  );
  const w = 1.95;
  const h = 0.56;
  return (
    <group position={[0, y, 0.14]} scale={[pop, pop, pop]}>
      <mesh geometry={seta(w, h, 0.16)} scale={[direcao, 1, 1]} castShadow>
        <Mat cor={cor} r={0.5} />
      </mesh>
      <mesh position={[-direcao * 0.16, 0, 0.09]}>
        <planeGeometry args={[1.5, 0.375]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </group>
  );
};

// Poste com três placas: UBS, UPA 24h e HOSPITAL. pops: [ubs, upa, hosp].
export const Placa = ({posicao, giro = 0, placas, pops = [1, 1, 1]}) => (
  <group position={posicao} rotation={[0, giro, 0]}>
    <mesh position={[0, 1.6, 0]} castShadow>
      <cylinderGeometry args={[0.09, 0.11, 3.2, 14]} />
      <Mat cor="#e8ecf2" r={0.35} />
    </mesh>
    <mesh position={[0, 3.25, 0]} castShadow>
      <sphereGeometry args={[0.14, 16, 12]} />
      <Mat cor="#e8ecf2" r={0.35} />
    </mesh>
    <mesh position={[0, 0.08, 0]} castShadow>
      <cylinderGeometry args={[0.25, 0.3, 0.16, 16]} />
      <Mat cor="#c9ced6" r={0.6} />
    </mesh>
    {placas.map((p, i) => (
      <PlacaSeta key={p.nome} {...p} pop={pops[i]} />
    ))}
  </group>
);
