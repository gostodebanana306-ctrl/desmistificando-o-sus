import React, {useEffect, useLayoutEffect, useState} from 'react';
import {
  AbsoluteFill,
  Easing,
  continueRender,
  delayRender,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {Bonequinho} from './cena/Bonequinho';
import {Predio} from './cena/Predio';
import {Arbusto, Arvore, Banco, Flores, Nuvem, Poste} from './cena/Natureza';
import {Coracao, Placa, Relogio} from './cena/Objetos';
import {Luzes, PosProcesso} from './cena/Acabamento';
import {caixaArredondada, texturaJanelas} from './cena/formas';
import {Legenda} from './Legenda';
import {Selo} from './Selo';
import {Interrogacao} from './Interrogacao';
import {CABELOS, COR, FONTE, PELES, ROUPAS} from './estilo';

// TESTE DE 10 SEGUNDOS (fala do roteiro do Vídeo 1, "Qual porta?"):
// "Passou mal. E agora: postinho, UPA ou hospital? O caminho começa no postinho."
// Cortes a cada 1 a 3 s, como no GUIA_DE_ESTILO.md:
//   coração (close) → relógio (close) → rosto em dúvida → placa com setas
//   → multidão vista de cima → plano aberto do caminho → bonequinho feliz na porta da UBS.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const suave = Easing.inOut(Easing.cubic);

// ---------- cortes (em quadros, 30 por segundo) ----------
const CORTES = [
  {id: 'coracao', de: 0, ate: 36},
  {id: 'relogio', de: 36, ate: 62},
  {id: 'rosto', de: 62, ate: 100},
  {id: 'placa', de: 100, ate: 172},
  {id: 'multidao', de: 172, ate: 222},
  {id: 'aberto', de: 222, ate: 258},
  {id: 'final', de: 258, ate: 300},
];
const corteAtual = (frame) => CORTES.find((c) => frame >= c.de && frame < c.ate) || CORTES[CORTES.length - 1];

// ---------- legenda: uma palavra por vez ----------
const PALAVRAS = [
  ['Passou', 3, 18], ['mal', 18, 36],
  ['E', 38, 50], ['agora?', 50, 92],
  ['postinho', 102, 122], ['UPA', 122, 140], ['ou', 140, 150], ['hospital?', 150, 174],
  ['O', 178, 188], ['caminho', 188, 204], ['começa', 204, 222],
  ['no', 224, 238], ['postinho', 238, 300],
].map(([texto, inicio, fim]) => ({texto, inicio, fim}));

// ---------- o mapa da praça ----------
const BIFURCACAO = [0, 1];
const INICIO_CAMINHO = [0, 30];
const PORTAS = [
  {id: 'ubs', nome: 'UBS', cor: COR.verde, x: -3.4, z: -6.2, giro: 0.32, andares: 1},
  {id: 'upa', nome: 'UPA 24h', cor: COR.amarelo, corTexto: COR.texto, x: 0, z: -7.4, giro: 0, andares: 2},
  {id: 'hosp', nome: 'HOSPITAL', cor: COR.azul, x: 3.4, z: -6.2, giro: -0.32, andares: 3},
];
const entrada = (p, folga = 1.75) => [p.x + Math.sin(p.giro) * folga, p.z + Math.cos(p.giro) * folga];
const PLACA = [-2.3, 2.3];

// Posição de quem anda "d" unidades: início -> bifurcação -> porta. u: faixa lateral (-1 a 1).
const noCaminho = (porta, d, u = 0) => {
  const a = INICIO_CAMINHO;
  const b = BIFURCACAO;
  const c = entrada(porta);
  const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
  const dir2 = [(c[0] - b[0]) / l2, (c[1] - b[1]) / l2];
  if (d <= l1) {
    return {x: lerp(a[0], b[0], d / l1) + u * 1.2, z: lerp(a[1], b[1], d / l1), giro: Math.PI, falta: l1 + l2 - d};
  }
  const t = Math.min(1, (d - l1) / l2);
  const k = Math.min(1, (d - l1) / 2.5);
  const lateral = [lerp(u * 1.2, -dir2[1] * u * 0.7, k), lerp(0, dir2[0] * u * 0.7, k)];
  return {
    x: lerp(b[0], c[0], t) + lateral[0],
    z: lerp(b[1], c[1], t) + lateral[1],
    giro: Math.atan2(dir2[0], dir2[1]),
    falta: l1 + l2 - d,
  };
};

// ---------- a multidão (as mesmas pessoas em todos os cortes) ----------
const CICLO = 40;
const FAIXAS = [-1, -2 / 3, -1 / 3, 0, 1 / 3, 2 / 3, 1];
const FILEIRAS = 36;
const MULTIDAO = new Array(FAIXAS.length * FILEIRAS).fill(0).map((_, i) => {
  const r = (k) => random(`pessoa-${i}-${k}`);
  const sorteio = r('porta');
  return {
    porta: sorteio < 0.62 ? PORTAS[0] : sorteio < 0.84 ? PORTAS[1] : PORTAS[2],
    u: FAIXAS[i % FAIXAS.length] + (r('u') - 0.5) * 0.12,
    d0: Math.floor(i / FAIXAS.length) * (CICLO / FILEIRAS) + (i % 2) * 0.45 + r('d') * 0.3,
    v: 0.042 * (0.96 + r('v') * 0.08),
    roupa: ROUPAS[Math.floor(r('roupa') * ROUPAS.length)],
    pele: PELES[Math.floor(r('pele') * PELES.length)],
    cabelo: CABELOS[Math.floor(r('cabelo') * CABELOS.length)],
    calca: r('calca') < 0.6 ? '#26324a' : r('calca') < 0.8 ? '#3d4a63' : '#5b4636',
    penteado: r('pent') < 0.55 ? 'curto' : r('pent') < 0.8 ? 'longo' : 'coque',
    fase: r('fase') * 6,
    escala: 0.82 + r('e') * 0.1,
  };
});

// distância de um ponto (x, z) ao segmento a-b
const distSegmento = ([x, z], a, b) => {
  const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - (a[0] + dx * t), z - (a[1] + dz * t));
};

// livre: segmento [a, b] onde ninguém da multidão pode ficar (para não tapar a câmera).
const Multidao = ({detalhe, livre = null}) => {
  const frame = useCurrentFrame();
  return MULTIDAO.map((p, i) => {
    const d = (p.d0 + frame * p.v) % CICLO;
    const pos = noCaminho(p.porta, d, p.u);
    if (pos.falta <= 0) return null; // já entrou
    if (livre && distSegmento([pos.x, pos.z], livre[0], livre[1]) < 0.85) return null;
    const escala = Math.min(1, pos.falta / 0.6, d / 0.6);
    return (
      <Bonequinho
        key={i}
        posicao={[pos.x, 0, pos.z]}
        giro={pos.giro}
        roupa={p.roupa}
        pele={p.pele}
        cabelo={p.cabelo}
        calca={p.calca}
        penteado={p.penteado}
        escala={p.escala * escala}
        andando
        passo={frame * 0.42 + p.fase}
        detalhe={detalhe}
      />
    );
  });
};

// ---------- o bonequinho principal (camisa vermelha, como no site) ----------
const H0 = [-4.0, 3.6];

// No corte final o bonequinho fica ao lado da porta da UBS, olhando para a câmera.
const FINAL = (() => {
  const p = PORTAS[0];
  const n = [Math.sin(p.giro), Math.cos(p.giro)];
  const lado = [n[1], -n[0]];
  const [ex, ez] = entrada(p, 2.1);
  const heroi = [ex + lado[0] * 0.95, ez + lado[1] * 0.95];
  const camera = (dist) => [heroi[0] + n[0] * dist + lado[0] * 0.55, heroi[1] + n[1] * dist + lado[1] * 0.55];
  return {heroi, camera, n};
})();
const caminhoHeroi = (d) => {
  const pontos = [H0, [-1.0, 1.4], entrada(PORTAS[0], 1.2)];
  for (let i = 0; i < pontos.length - 1; i++) {
    const [a, b] = [pontos[i], pontos[i + 1]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (d <= l || i === pontos.length - 2) {
      const t = Math.min(1, d / l);
      return {x: lerp(a[0], b[0], t), z: lerp(a[1], b[1], t), giro: Math.atan2(b[0] - a[0], b[1] - a[1])};
    }
    d -= l;
  }
  return null;
};

const Heroi = ({corte}) => {
  const frame = useCurrentFrame();
  const comum = {roupa: COR.vermelho, pele: '#C68B59', cabelo: '#1b1f2a'};
  if (corte === 'final') {
    // chegou na UBS: vira para a câmera, pula de alegria com os braços para cima
    const [ex, ez] = FINAL.heroi;
    const t = frame - 258;
    const pulo = Math.abs(Math.sin(t * 0.32)) * 0.22 * Math.min(1, t / 6);
    const bracos = interpolate(t, [0, 8], [0.3, 2.55], clamp);
    return (
      <Bonequinho
        {...comum}
        posicao={[ex, pulo, ez]}
        giro={PORTAS[0].giro + 0.12}
        expressao="alegria"
        bracoE={[0.25, bracos]}
        bracoD={[0.25, bracos]}
      />
    );
  }
  if (frame < 172) {
    // parado, em dúvida, coçando a cabeça
    return (
      <Bonequinho
        {...comum}
        posicao={[H0[0], 0, H0[1]]}
        giro={-0.57 + Math.sin(frame * 0.07) * 0.06}
        expressao="duvida"
        olhar={[-0.7, 0.7]}
        inclinaCabeca={0.1 + Math.sin(frame * 0.09) * 0.04}
        bracoD={[0.35 + Math.sin(frame * 0.6) * 0.06, 2.95]}
      />
    );
  }
  const pos = caminhoHeroi((frame - 172) * 0.1);
  return <Bonequinho {...comum} posicao={[pos.x, 0, pos.z]} giro={pos.giro} expressao="neutro" andando passo={frame * 0.45} />;
};

// ---------- chão, caminhos e cenário da praça ----------
const Faixa = ({de, ate, largura}) => {
  const dx = ate[0] - de[0];
  const dz = ate[1] - de[1];
  const comp = Math.hypot(dx, dz);
  const meio = [(de[0] + ate[0]) / 2, (de[1] + ate[1]) / 2];
  return (
    <group position={[meio[0], 0, meio[1]]} rotation={[0, Math.atan2(dx, dz), 0]}>
      <mesh position={[0, 0.025, 0]} receiveShadow>
        <boxGeometry args={[largura + 0.36, 0.05, comp]} />
        <meshStandardMaterial color="#d9cdb4" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.045, 0]} receiveShadow>
        <boxGeometry args={[largura, 0.05, comp + 0.01]} />
        <meshStandardMaterial color={COR.caminho} roughness={0.95} />
      </mesh>
    </group>
  );
};

const ARVORES = [
  [-6.2, -2.5], [-7.4, 2.5], [-6.0, 7], [-7.6, 11], [-5.4, 15], [-7.0, 19], [-5.8, 23],
  [6.2, -2.0], [7.2, 3.0], [5.8, 7.5], [7.6, 12], [5.6, 16], [7.2, 20], [6.0, 24],
  [-8.8, -8.5], [-6.4, -10.5], [-2.0, -11.5], [2.2, -11.8], [6.6, -10.5], [9.0, -8.5],
  [-10, 6], [10, 9], [-10.5, -2], [10.5, -3],
];
const ARBUSTOS = [
  [-1.9, 7], [-2.0, 12.5], [-1.9, 17], [1.9, 9.5], [2.0, 14], [1.9, 19], [-5.6, -4.0], [5.6, -4.0],
];
const POSTES = [[-2.1, 11], [2.1, 11], [-2.1, 17], [2.1, 17], [-2.1, 23], [2.1, 23]];
const PREDIOS_FUNDO = [
  [-9, -17, 3.2, 6.5, '#ffd8a8'], [-5.2, -19, 3.4, 9, '#cfe6ff'], [-1.4, -18, 3, 7.5, '#ffe3ec'],
  [2.4, -19.5, 3.4, 10, '#d8f3dc'], [6.2, -17.5, 3.2, 7, '#fff1b8'], [10, -18.5, 3.4, 8.5, '#e5dcff'],
];

const PredioFundo = ({x, z, w, h, cor}) => {
  const tex = texturaJanelas(cor, 3, Math.round(h / 1.6));
  return (
    <group position={[x, h / 2, z]}>
      <mesh geometry={caixaArredondada(w, h, w * 0.8, 0.15)} castShadow receiveShadow>
        <meshStandardMaterial color={cor} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, w * 0.4 + 0.005]}>
        <planeGeometry args={[w * 0.9, h * 0.94]} />
        <meshStandardMaterial map={tex} roughness={0.8} />
      </mesh>
    </group>
  );
};

const Praca = ({brilhoPortas = [0, 0, 0], popPlacas = [1, 1, 1], multidao = true, detalheMultidao = false, corte}) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[160, 160]} />
      <meshStandardMaterial color="#8fd16a" roughness={1} />
    </mesh>
    <Faixa de={INICIO_CAMINHO} ate={BIFURCACAO} largura={3.0} />
    <mesh position={[BIFURCACAO[0], 0.03, BIFURCACAO[1]]} receiveShadow>
      <cylinderGeometry args={[1.95, 1.95, 0.06, 48]} />
      <meshStandardMaterial color="#d9cdb4" roughness={0.95} />
    </mesh>
    <mesh position={[BIFURCACAO[0], 0.05, BIFURCACAO[1]]} receiveShadow>
      <cylinderGeometry args={[1.78, 1.78, 0.06, 48]} />
      <meshStandardMaterial color={COR.caminho} roughness={0.95} />
    </mesh>
    {PORTAS.map((p) => (
      <Faixa key={p.id} de={BIFURCACAO} ate={entrada(p, 1.2)} largura={1.9} />
    ))}
    {PORTAS.map((p, i) => (
      <Predio key={p.id} posicao={[p.x, 0, p.z]} giro={p.giro} cor={p.cor} corTexto={p.corTexto} nome={p.nome} andares={p.andares} brilho={brilhoPortas[i]} />
    ))}
    <Placa
      posicao={[PLACA[0], 0, PLACA[1]]}
      giro={-0.12}
      pops={popPlacas}
      placas={[
        {y: 3.05, nome: 'UBS', cor: COR.verde, corTexto: '#fff', direcao: -1},
        {y: 2.4, nome: 'UPA 24h', cor: COR.amarelo, corTexto: COR.texto, direcao: 1},
        {y: 1.75, nome: 'HOSPITAL', cor: COR.azul, corTexto: '#fff', direcao: 1},
      ]}
    />
    {ARVORES.map(([x, z], i) => (
      <Arvore key={i} posicao={[x, 0, z]} escala={1.05 + random(`arv-${i}`) * 0.55} semente={i} />
    ))}
    {ARBUSTOS.map(([x, z], i) => (
      <Arbusto key={i} posicao={[x * 1.05, 0, z]} escala={0.9 + random(`arb-${i}`) * 0.4} cor={i % 2 ? '#3fae55' : '#5cc06a'} />
    ))}
    {POSTES.map(([x, z], i) => (
      <Poste key={i} posicao={[x * 1.15, 0, z]} />
    ))}
    <Banco posicao={[-3.2, 0, 10]} giro={Math.PI / 2} />
    <Banco posicao={[3.2, 0, 11.5]} giro={-Math.PI / 2} />
    <Banco posicao={[-4.6, 0, 0.2]} giro={1.1} />
    <Flores centro={[-4.6, 5.5]} raio={1.1} quantas={14} semente={1} />
    <Flores centro={[4.4, 4.5]} raio={1.2} quantas={14} semente={2} />
    <Flores centro={[-4.2, 12.5]} raio={1} quantas={10} semente={3} />
    <Flores centro={[4.2, 17]} raio={1} quantas={10} semente={4} />
    <Flores centro={[0, -3.6]} raio={0.9} quantas={12} semente={5} />
    {PREDIOS_FUNDO.map(([x, z, w, h, cor], i) => (
      <PredioFundo key={i} x={x} z={z} w={w} h={h} cor={cor} />
    ))}
    <Nuvem posicao={[-5, 12, -26]} escala={2.2} />
    <Nuvem posicao={[5, 14, -28]} escala={2.6} />
    <Nuvem posicao={[0.5, 10.5, -22]} escala={1.5} />
    {multidao ? <Multidao detalhe={detalheMultidao} livre={corte === 'final' ? [FINAL.heroi, FINAL.camera(4.6)] : null} /> : null}
    <Heroi corte={corte} />
  </group>
);

// ---------- estúdios dos closes de objetos ----------
const Parede = ({cor, z = -2.2}) => (
  <group>
    <mesh position={[0, 0, z]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color={cor} roughness={0.95} />
    </mesh>
  </group>
);

const EstudioCoracao = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const batida = [2, 17].reduce((acc, b) => {
    const s = spring({frame: frame - b, fps, config: {damping: 6, stiffness: 260}});
    return frame >= b ? acc + Math.sin(s * Math.PI) : acc;
  }, 0);
  return (
    <group>
      <Parede cor="#bfe3ff" />
      <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#a8d6fa" roughness={0.95} />
      </mesh>
      <Coracao posicao={[0, 0.35, 0]} giro={Math.sin(frame * 0.08) * 0.25} batida={batida} revela={interpolate(frame, [0, 30], [0.05, 1], clamp)} />
    </group>
  );
};

const EstudioRelogio = () => {
  const frame = useCurrentFrame();
  const t = frame - 36;
  // ponteiros girando rápido: o tempo passando
  const tempo = interpolate(t, [0, 26], [0.1, 1.6], {...clamp, easing: Easing.in(Easing.quad)});
  const tremor = Math.sin(t * 2.2) * 0.02;
  return (
    <group>
      <Parede cor="#fff1c9" z={-0.35} />
      <mesh position={[0, -2.3, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#f1dfb0" roughness={0.95} />
      </mesh>
      <group rotation={[0, 0, tremor]}>
        <Relogio posicao={[0, 0.55, 0]} tempo={tempo} />
      </group>
    </group>
  );
};

// ---------- câmera de cada corte ----------
const CAMERAS = {
  coracao: {de: [0.5, 0.9, 10.2], ate: [0, 0.6, 8.8], alvoDe: [0, -0.1, 0], alvoAte: [0, -0.05, 0], fov: 42},
  relogio: {de: [0.7, -0.6, 8.2], ate: [0.15, -0.4, 6.9], alvoDe: [0, -0.45, 0], alvoAte: [0, -0.4, 0], fov: 42},
  rosto: {de: [-6.1, 1.55, 6.9], ate: [-5.85, 1.52, 6.5], alvoDe: [-4.0, 1.3, 3.6], alvoAte: [-4.0, 1.33, 3.6], fov: 35},
  placa: {de: [-3.25, 1.3, 9.4], ate: [-3.0, 1.45, 8.4], alvoDe: [-2.3, 2.0, 2.3], alvoAte: [-2.3, 2.12, 2.3], fov: 40},
  multidao: {de: [1.5, 19, 9.5], ate: [0.5, 16, 7.0], alvoDe: [0, 0, -0.5], alvoAte: [-0.4, 0, -1.2], fov: 48},
  aberto: {de: [3.2, 6.8, 13.5], ate: [2.2, 6.0, 11.5], alvoDe: [-0.8, 0.5, -2.0], alvoAte: [-1.2, 0.6, -2.6], fov: 46},
  final: null, // calculada a partir da porta da UBS
};

const cameraFinal = (t) => {
  const [cx, cz] = FINAL.camera(lerp(4.3, 3.7, t));
  return {pos: [cx, 1.35, cz], alvo: [FINAL.heroi[0], lerp(1.5, 1.6, t), FINAL.heroi[1]], fov: 40};
};

const Camera = ({corte}) => {
  const frame = useCurrentFrame();
  const {camera} = useThree();
  const t = interpolate(frame, [corte.de, corte.ate], [0, 1], {...clamp, easing: suave});
  let pos;
  let alvo;
  let fov;
  if (corte.id === 'final') {
    ({pos, alvo, fov} = cameraFinal(t));
  } else {
    const c = CAMERAS[corte.id];
    pos = lerp3(c.de, c.ate, t);
    alvo = lerp3(c.alvoDe, c.alvoAte, t);
    fov = c.fov;
  }
  useLayoutEffect(() => {
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.fov = fov;
    // near maior = profundidade mais precisa (evita listras na oclusão de ambiente)
    camera.near = 0.8;
    camera.far = 110;
    camera.updateProjectionMatrix();
    camera.lookAt(alvo[0], alvo[1], alvo[2]);
    camera.updateMatrixWorld();
  });
  return null;
};

// ---------- cena completa de cada corte ----------
const Fundo = ({cor}) => {
  const {scene} = useThree();
  useLayoutEffect(() => {
    scene.background = new THREE.Color(cor);
    scene.fog = cor === COR.ceu ? new THREE.Fog(cor, 30, 75) : null;
  });
  return null;
};

const Cena = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const corte = corteAtual(frame);

  if (corte.id === 'coracao') {
    return (
      <>
        <Fundo cor="#bfe3ff" />
        <Luzes alvo={[0, 0, 0]} area={4} direcao={[3, 6, 7]} />
        <EstudioCoracao />
        <Camera corte={corte} />
        <PosProcesso raioAO={0.5} />
      </>
    );
  }
  if (corte.id === 'relogio') {
    return (
      <>
        <Fundo cor="#fff1c9" />
        <Luzes alvo={[0, 0, 0]} area={4} direcao={[3, 6, 7]} />
        <EstudioRelogio />
        <Camera corte={corte} />
        <PosProcesso raioAO={0.5} />
      </>
    );
  }

  // cortes na praça
  const pop = (inicio) => 1 + 0.18 * Math.sin(Math.min(1, Math.max(0, (frame - inicio) / 9)) * Math.PI);
  const popPlacas = corte.id === 'placa' ? [pop(102), pop(122), pop(150)] : [1, 1, 1];
  const acende = (inicio) => (frame < inicio ? 0 : spring({frame: frame - inicio, fps, config: {damping: 14}}));
  const brilhoPortas = [acende(240) * 0.9, 0, 0];
  const alvoLuz = {
    rosto: [-3.4, 0, 3.0],
    placa: [-2.3, 0, 2.3],
    multidao: [0, 0, 3],
    aberto: [-0.5, 0, 0],
    final: [FINAL.heroi[0], 0, FINAL.heroi[1]],
  }[corte.id];
  const areaLuz = {rosto: 6, placa: 7, multidao: 18, aberto: 16, final: 6}[corte.id];

  return (
    <>
      <Fundo cor={COR.ceu} />
      <Luzes alvo={alvoLuz} area={areaLuz} />
      <Praca corte={corte.id} brilhoPortas={brilhoPortas} popPlacas={popPlacas} detalheMultidao={corte.id === 'rosto'} />
      <Camera corte={corte} />
      <PosProcesso raioAO={corte.id === 'multidao' ? 0.6 : 0.45} />
    </>
  );
};

// ---------- composição ----------
export const Teste = () => {
  const {width, height} = useVideoConfig();
  const [espera] = useState(() => delayRender('Carregando a fonte Baloo 2'));
  const [pronta, setPronta] = useState(false);

  useEffect(() => {
    const fonte = new FontFace(FONTE, `url('${staticFile('fontes/baloo2-800.woff2')}') format('woff2')`, {weight: '800'});
    fonte
      .load()
      .then((f) => document.fonts.add(f))
      .catch((e) => console.error('Fonte não carregou', e))
      .finally(() => {
        setPronta(true);
        continueRender(espera);
      });
  }, [espera]);

  return (
    <AbsoluteFill style={{backgroundColor: COR.ceu}}>
      {pronta ? (
        <>
          <ThreeCanvas
            width={width}
            height={height}
            shadows="soft"
            camera={{fov: 40, near: 0.1, far: 140, position: [0, 2, 8]}}
            onCreated={({gl}) => {
              // cores mais vivas que o padrão (ACES)
              gl.toneMapping = THREE.NeutralToneMapping;
              gl.toneMappingExposure = 1.05;
            }}
          >
            <Cena />
          </ThreeCanvas>
          <Interrogacao x={72} y={19} inicio={66} fim={100} />
          <Interrogacao x={85} y={11} inicio={72} fim={100} tamanho={150} giro={-14} />
          <Selo texto="PORTA DE ENTRADA" cor={COR.verde} inicio={262} />
          <Legenda palavras={PALAVRAS} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
