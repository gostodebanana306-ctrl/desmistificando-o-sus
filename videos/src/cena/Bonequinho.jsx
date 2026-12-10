import React from 'react';
import * as THREE from 'three';

// Bonequinho estilo brinquedo, identidade própria do projeto:
// corpo em cápsula (a camisa), calça escura com pernas curtas, sapatos,
// braços curtos, cabeça grande, olhos de ponto com brilho, sobrancelhas e boca
// que mudam com a expressão. Os pés ficam no chão (y = 0) e a frente aponta para +z.
//
// expressao: 'neutro' | 'duvida' | 'alegria'
// olhar: [x, y] desloca os olhos (-1 a 1) para "olhar" para os lados.
// passo: fase da caminhada (radianos); andando = true mexe pernas e braços.
// bracoE / bracoD: [frente, abertura] em radianos, sobrescreve a pose do braço.

const Mat = ({cor, rugosidade = 0.55}) => <meshStandardMaterial color={cor} roughness={rugosidade} metalness={0} />;

const PRETO = '#1b1f2a';

// Perna com sapato. Gira a partir do quadril.
const Perna = ({x, giro, calca, sapato}) => (
  <group position={[x, 0.44, 0]} rotation={[giro, 0, 0]}>
    <mesh position={[0, -0.17, 0]} castShadow>
      <capsuleGeometry args={[0.1, 0.18, 6, 14]} />
      <Mat cor={calca} rugosidade={0.8} />
    </mesh>
    <mesh position={[0, -0.39, 0.05]} scale={[1, 0.62, 1.45]} castShadow>
      <sphereGeometry args={[0.115, 20, 14]} />
      <Mat cor={sapato} rugosidade={0.35} />
    </mesh>
  </group>
);

// Braço curto (manga da cor da roupa) com a mão na ponta. Gira a partir do ombro.
const Braco = ({lado, pose, roupa, pele}) => (
  <group position={[lado * 0.27, 1.12, 0]} rotation={[-pose[0], 0, lado * pose[1]]}>
    <mesh position={[0, -0.16, 0]} castShadow>
      <capsuleGeometry args={[0.078, 0.2, 6, 14]} />
      <Mat cor={roupa} />
    </mesh>
    <mesh position={[0, -0.33, 0]} castShadow>
      <sphereGeometry args={[0.082, 16, 12]} />
      <Mat cor={pele} />
    </mesh>
  </group>
);

// Sobrancelha em arco. "altura" sobe/desce, "inclina" gira (positivo = ponta de fora para cima).
const Sobrancelha = ({lado, altura, inclina, arco}) => (
  <group position={[lado * 0.125, 1.715 + altura, 0.305]} rotation={[-0.3, lado * 0.38, lado * inclina]}>
    <mesh rotation={[0, 0, Math.PI / 2 - arco / 2]}>
      <torusGeometry args={[0.08, 0.024, 8, 16, arco]} />
      <Mat cor={PRETO} rugosidade={0.7} />
    </mesh>
  </group>
);

const Olho = ({lado, olhar, fechado}) => {
  const x = lado * 0.118 + olhar[0] * 0.035;
  const y = 1.635 + olhar[1] * 0.03;
  const z = Math.sqrt(Math.max(0, 0.34 * 0.34 - x * x - (y - 1.6) * (y - 1.6)));
  const giroY = Math.asin(x / 0.34);
  if (fechado) {
    // olho feliz "^": arco
    return (
      <group position={[x, y, z]} rotation={[0, giroY, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2 - 1.3]}>
          <torusGeometry args={[0.042, 0.015, 8, 14, 2.6]} />
          <Mat cor={PRETO} />
        </mesh>
      </group>
    );
  }
  return (
    <group position={[x, y, z]} rotation={[0, giroY, 0]}>
      <mesh scale={[1, 1.3, 0.45]}>
        <sphereGeometry args={[0.052, 20, 16]} />
        <meshStandardMaterial color={PRETO} roughness={0.15} />
      </mesh>
      <mesh position={[0.016, 0.026, 0.02]}>
        <sphereGeometry args={[0.015, 10, 8]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
    </group>
  );
};

// "Adesivo" colado na superfície da cabeça (esfera de raio R, centro na origem):
// uma elipse (ou parte dela) projetada de frente sobre a esfera. Serve para boca e bochechas.
const adesivo = ({cx, cy, rx, ry, a0 = 0, a1 = Math.PI * 2, R = 0.343, aneis = 6, segs = 36}) => {
  const pos = [];
  const idx = [];
  for (let k = 0; k <= aneis; k++) {
    for (let j = 0; j <= segs; j++) {
      const a = a0 + ((a1 - a0) * j) / segs;
      const x = cx + ((rx * k) / aneis) * Math.cos(a);
      const y = cy + ((ry * k) / aneis) * Math.sin(a);
      pos.push(x, y, Math.sqrt(Math.max(0, R * R - x * x - y * y)));
    }
  }
  for (let k = 0; k < aneis; k++) {
    for (let j = 0; j < segs; j++) {
      const a = k * (segs + 1) + j;
      const b = a + segs + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};

const GEO = {
  sorrisoAberto: adesivo({cx: 0, cy: -0.07, rx: 0.1, ry: 0.09, a0: Math.PI, a1: Math.PI * 2}),
  lingua: adesivo({cx: 0, cy: -0.135, rx: 0.048, ry: 0.024, R: 0.3445}),
  bocaO: adesivo({cx: 0.05, cy: -0.11, rx: 0.032, ry: 0.042}),
  bochechaE: adesivo({cx: -0.2, cy: -0.07, rx: 0.055, ry: 0.038, R: 0.3415}),
  bochechaD: adesivo({cx: 0.2, cy: -0.07, rx: 0.055, ry: 0.038, R: 0.3415}),
};

const Boca = ({expressao}) => {
  if (expressao === 'alegria') {
    // sorriso aberto com língua
    return (
      <group position={[0, 1.6, 0]}>
        <mesh geometry={GEO.sorrisoAberto}>
          <meshStandardMaterial color="#5e1820" roughness={0.6} />
        </mesh>
        <mesh geometry={GEO.lingua}>
          <meshStandardMaterial color="#ff7a8a" roughness={0.6} />
        </mesh>
      </group>
    );
  }
  if (expressao === 'duvida') {
    // boquinha "o" puxada para o lado
    return (
      <mesh position={[0, 1.6, 0]} geometry={GEO.bocaO}>
        <meshStandardMaterial color="#5e1820" roughness={0.6} />
      </mesh>
    );
  }
  return (
    <group position={[0, 1.53, 0.334]} rotation={[0.35, 0, 0]}>
      <mesh rotation={[0, 0, -Math.PI / 2 - 0.9]}>
        <torusGeometry args={[0.065, 0.014, 8, 18, 1.8]} />
        <Mat cor={PRETO} />
      </mesh>
    </group>
  );
};

export const Bonequinho = ({
  posicao = [0, 0, 0],
  giro = 0,
  roupa = '#E63946',
  pele = '#C68B59',
  cabelo = '#1b1f2a',
  calca = '#26324a',
  sapato = '#1b1f2a',
  escala = 1,
  expressao = 'neutro',
  olhar = [0, 0],
  andando = false,
  passo = 0,
  bracoE = null,
  bracoD = null,
  inclinaCabeca = 0,
  bochecha = true,
  penteado = 'curto',
  detalhe = true,
}) => {
  const balanco = andando ? Math.sin(passo) : 0;
  const pulo = andando ? Math.abs(Math.sin(passo)) * 0.06 : 0;
  const poseE = bracoE || [balanco * 0.6, 0.16];
  const poseD = bracoD || [-balanco * 0.6, 0.16];

  const sobr =
    expressao === 'duvida'
      ? {E: {altura: 0.035, inclina: 0.3, arco: 1.6}, D: {altura: -0.015, inclina: -0.12, arco: 1.0}}
      : expressao === 'alegria'
        ? {E: {altura: 0.04, inclina: -0.08, arco: 2.0}, D: {altura: 0.04, inclina: -0.08, arco: 2.0}}
        : {E: {altura: 0, inclina: 0, arco: 1.5}, D: {altura: 0, inclina: 0, arco: 1.5}};

  return (
    <group position={[posicao[0], posicao[1] + pulo, posicao[2]]} rotation={[0, giro, balanco * 0.04]} scale={escala}>
      {/* pernas e sapatos */}
      <Perna x={-0.12} giro={balanco * 0.55} calca={calca} sapato={sapato} />
      <Perna x={0.12} giro={-balanco * 0.55} calca={calca} sapato={sapato} />
      {/* calça (parte de baixo do corpo) */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <capsuleGeometry args={[0.272, 0.06, 8, 24]} />
        <Mat cor={calca} rugosidade={0.8} />
      </mesh>
      {/* camisa (cápsula) */}
      <mesh position={[0, 0.94, 0]} castShadow>
        <capsuleGeometry args={[0.28, 0.3, 10, 28]} />
        <Mat cor={roupa} />
      </mesh>
      <Braco lado={-1} pose={poseE} roupa={roupa} pele={pele} />
      <Braco lado={1} pose={poseD} roupa={roupa} pele={pele} />

      {/* cabeça (inclina a partir do pescoço) */}
      <group position={[0, 1.3, 0]} rotation={[0, 0, inclinaCabeca]}>
      <group position={[0, -1.3, 0]}>
        <group position={[0, 1.6, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.34, 40, 30]} />
            <Mat cor={pele} />
          </mesh>
          {/* orelhas */}
          {detalhe
            ? [-1, 1].map((l) => (
                <mesh key={l} position={[l * 0.33, -0.02, 0]} scale={[0.5, 1, 0.8]}>
                  <sphereGeometry args={[0.07, 12, 10]} />
                  <Mat cor={pele} />
                </mesh>
              ))
            : null}
          {penteado === 'coque' ? (
            <mesh position={[0, 0.3, -0.2]} castShadow>
              <sphereGeometry args={[0.15, 18, 14]} />
              <Mat cor={cabelo} rugosidade={0.6} />
            </mesh>
          ) : null}
          {penteado === 'longo' ? (
            <mesh position={[0, -0.08, -0.1]} scale={[1.06, 1.12, 0.85]} castShadow>
              <sphereGeometry args={[0.35, 28, 20]} />
              <Mat cor={cabelo} rugosidade={0.6} />
            </mesh>
          ) : null}
          {/* cabelo: calota que cobre topo e nuca, com franja */}
          <mesh rotation={[-0.72, 0, 0]} castShadow>
            <sphereGeometry args={[0.355, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.47]} />
            <Mat cor={cabelo} rugosidade={0.6} />
          </mesh>
          <mesh position={[0.07, 0.29, 0.14]} rotation={[0.95, 0, -0.25]} scale={[1.4, 0.45, 0.85]}>
            <sphereGeometry args={[0.13, 16, 12]} />
            <Mat cor={cabelo} rugosidade={0.6} />
          </mesh>
        </group>
        <Olho lado={-1} olhar={olhar} fechado={false} />
        <Olho lado={1} olhar={olhar} fechado={false} />
        {detalhe ? <Sobrancelha lado={-1} {...sobr.E} /> : null}
        {detalhe ? <Sobrancelha lado={1} {...sobr.D} /> : null}
        <Boca expressao={expressao} />
        {bochecha && detalhe
          ? [GEO.bochechaE, GEO.bochechaD].map((g, i) => (
              <mesh key={i} position={[0, 1.6, 0]} geometry={g}>
                <meshStandardMaterial color="#ff7f91" transparent opacity={expressao === 'alegria' ? 0.7 : 0.35} roughness={0.8} depthWrite={false} />
              </mesh>
            ))
          : null}
      </group>
      </group>
    </group>
  );
};
