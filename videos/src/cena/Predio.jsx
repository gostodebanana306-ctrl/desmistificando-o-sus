import React, {useMemo} from 'react';
import {texturaDeTexto} from './textura';
import {caixaArredondada} from './formas';

// Prédio de saúde estilo brinquedo: fachada clara, faixa e telhado na cor do serviço,
// janelas, marquise, porta colorida que "acende", placa com o nome, degrau e vasos.
// A frente aponta para +z. andares: 1 (UBS), 2 (UPA) ou 3 (hospital).
const Mat = ({cor, r = 0.6, ...resto}) => <meshStandardMaterial color={cor} roughness={r} {...resto} />;

const Janela = ({x, y, z, w = 0.55, h = 0.6}) => (
  <group position={[x, y, z]}>
    <mesh geometry={caixaArredondada(w + 0.12, h + 0.12, 0.08, 0.05)} castShadow>
      <Mat cor="#ffffff" />
    </mesh>
    <mesh position={[0, 0, 0.03]} geometry={caixaArredondada(w, h, 0.06, 0.03)}>
      <Mat cor="#8fd0ff" r={0.15} />
    </mesh>
    <mesh position={[-w * 0.18, 0, 0.065]}>
      <planeGeometry args={[w * 0.18, h * 0.9]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.45} toneMapped={false} />
    </mesh>
  </group>
);

const Vaso = ({x, z}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, 0.16, 0]} castShadow>
      <cylinderGeometry args={[0.17, 0.13, 0.32, 16]} />
      <Mat cor="#e07a5f" />
    </mesh>
    <mesh position={[0, 0.48, 0]} castShadow>
      <icosahedronGeometry args={[0.26, 1]} />
      <Mat cor="#3fae55" r={0.8} flatShading />
    </mesh>
  </group>
);

export const Predio = ({posicao, giro = 0, cor, corTexto = '#fff', nome, andares = 1, brilho = 0, pop = 1}) => {
  const placa = useMemo(
    () => texturaDeTexto({texto: nome, cor: corTexto, fundo: cor, largura: 640, altura: 180, tamanho: nome.length > 5 ? 96 : 124}),
    [nome, cor, corTexto],
  );
  const W = 2.7;
  const D = 1.8;
  const alturaAndar = 1.35;
  const H = 0.5 + andares * alturaAndar;
  const frente = D / 2;
  const colunasJanela = [-0.85, 0.85];

  return (
    <group position={posicao} rotation={[0, giro, 0]} scale={[1, pop, 1]}>
      {/* base (calçada do prédio) */}
      <mesh position={[0, 0.04, 0.25]} geometry={caixaArredondada(W + 0.6, 0.08, D + 1.1, 0.12)} receiveShadow>
        <Mat cor="#e9e2d4" r={0.9} />
      </mesh>
      {/* corpo */}
      <mesh position={[0, H / 2, 0]} geometry={caixaArredondada(W, H, D, 0.12)} castShadow receiveShadow>
        <Mat cor="#fffaf1" r={0.75} />
      </mesh>
      {/* faixa colorida embaixo */}
      <mesh position={[0, 0.18, 0]} geometry={caixaArredondada(W + 0.04, 0.24, D + 0.04, 0.1)} castShadow>
        <Mat cor={cor} />
      </mesh>
      {/* telhado */}
      <mesh position={[0, H + 0.12, 0]} geometry={caixaArredondada(W + 0.3, 0.26, D + 0.3, 0.12)} castShadow>
        <Mat cor={cor} />
      </mesh>
      {/* janelas */}
      {new Array(andares).fill(0).map((_, a) =>
        colunasJanela.map((x) => {
          const y = 0.5 + a * alturaAndar + alturaAndar * 0.55;
          if (a === 0) return <Janela key={`${a}-${x}`} x={x} y={y - 0.05} z={frente + 0.02} w={0.5} h={0.55} />;
          return <Janela key={`${a}-${x}`} x={x} y={y} z={frente + 0.02} />;
        }),
      )}
      {new Array(Math.max(0, andares - 1)).fill(0).map((_, a) => (
        <Janela key={`m-${a}`} x={0} y={0.5 + (a + 1) * alturaAndar + alturaAndar * 0.55} z={frente + 0.02} />
      ))}
      {/* porta */}
      <mesh position={[0, 0.72, frente + 0.03]} geometry={caixaArredondada(0.95, 1.3, 0.1, 0.08)} castShadow>
        <Mat cor="#ffffff" />
      </mesh>
      <mesh position={[0, 0.7, frente + 0.07]} geometry={caixaArredondada(0.78, 1.18, 0.06, 0.06)}>
        <Mat cor={cor} emissive={cor} emissiveIntensity={0.1 + brilho * 1.6} r={0.4} />
      </mesh>
      <mesh position={[0.25, 0.7, frente + 0.12]}>
        <sphereGeometry args={[0.045, 12, 10]} />
        <Mat cor="#ffffff" r={0.2} />
      </mesh>
      {/* marquise */}
      <mesh position={[0, 1.5, frente + 0.3]} rotation={[0.12, 0, 0]} geometry={caixaArredondada(1.4, 0.1, 0.65, 0.05)} castShadow>
        <Mat cor={cor} />
      </mesh>
      {/* placa */}
      <group position={[0, H + 0.62, frente - 0.15]}>
        <mesh geometry={caixaArredondada(2.2, 0.72, 0.14, 0.18)} castShadow>
          <Mat cor={cor} />
        </mesh>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[2.05, 0.58]} />
          <meshBasicMaterial map={placa} transparent toneMapped={false} />
        </mesh>
        {[-0.7, 0.7].map((x) => (
          <mesh key={x} position={[x, -0.42, -0.02]}>
            <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
            <Mat cor="#c9ced6" r={0.3} />
          </mesh>
        ))}
      </group>
      {/* degrau e vasos */}
      <mesh position={[0, 0.1, frente + 0.4]} geometry={caixaArredondada(1.3, 0.1, 0.5, 0.05)} receiveShadow castShadow>
        <Mat cor="#f3efe6" r={0.9} />
      </mesh>
      <Vaso x={-0.95} z={frente + 0.45} />
      <Vaso x={0.95} z={frente + 0.45} />
      {/* luz da porta quando acende */}
      {brilho > 0.01 ? <pointLight position={[0, 1.0, frente + 1.2]} color={cor} intensity={brilho * 5} distance={4.5} /> : null}
    </group>
  );
};
