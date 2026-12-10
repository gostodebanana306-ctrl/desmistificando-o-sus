import * as THREE from 'three';

// Geometrias reutilizáveis (feitas uma vez e guardadas).
const cache = new Map();
const guardado = (chave, fazer) => {
  if (!cache.has(chave)) cache.set(chave, fazer());
  return cache.get(chave);
};

const retanguloArredondado = (w, h, r) => {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
};

// Caixa com cantos arredondados (estilo brinquedo). Centro na origem, frente para +z.
export const caixaArredondada = (w, h, d, r = 0.08) =>
  guardado(`caixa-${w}-${h}-${d}-${r}`, () => {
    const b = Math.min(r * 0.6, d * 0.3);
    const g = new THREE.ExtrudeGeometry(retanguloArredondado(w - 2 * b, h - 2 * b, Math.max(0.001, r - b)), {
      depth: d - 2 * b,
      bevelEnabled: true,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: 4,
      curveSegments: 6,
    });
    g.center();
    g.computeVertexNormals();
    return g;
  });

// Coração "fofo" (com bastante chanfro). Altura aproximada de 2 unidades, frente para +z.
export const coracao = () =>
  guardado('coracao', () => {
    const s = new THREE.Shape();
    s.moveTo(5, 5);
    s.bezierCurveTo(5, 5, 4, 0, 0, 0);
    s.bezierCurveTo(-6, 0, -6, 7, -6, 7);
    s.bezierCurveTo(-6, 11, -3, 15.4, 5, 19);
    s.bezierCurveTo(12, 15.4, 16, 11, 16, 7);
    s.bezierCurveTo(16, 7, 16, 0, 10, 0);
    s.bezierCurveTo(7, 0, 5, 5, 5, 5);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 2,
      bevelEnabled: true,
      bevelThickness: 3.2,
      bevelSize: 2.6,
      bevelSegments: 28,
      curveSegments: 72,
    });
    g.center();
    g.rotateZ(Math.PI);
    g.scale(0.1, 0.1, 0.1);
    g.computeVertexNormals();
    return g;
  });

// Placa em forma de seta (ponta para +x). Centro no meio do retângulo.
export const seta = (w, h, d, ponta = 0.45) =>
  guardado(`seta-${w}-${h}-${d}-${ponta}`, () => {
    const s = new THREE.Shape();
    const x0 = -w / 2;
    const x1 = w / 2 - ponta;
    s.moveTo(x0, -h / 2);
    s.lineTo(x1, -h / 2);
    s.lineTo(w / 2, 0);
    s.lineTo(x1, h / 2);
    s.lineTo(x0, h / 2);
    s.lineTo(x0, -h / 2);
    const b = 0.05;
    const g = new THREE.ExtrudeGeometry(s, {depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 4});
    g.translate(0, 0, -(d - 2 * b) / 2);
    g.computeVertexNormals();
    return g;
  });

// Linha de batimento (eletrocardiograma) como um tubo, para revelar aos poucos.
export const linhaECG = (largura = 6, altura = 1) =>
  guardado(`ecg-${largura}-${altura}`, () => {
    const p = [
      [0, 0], [0.18, 0], [0.24, 0.12], [0.28, 0], [0.33, 0], [0.36, -0.15], [0.4, 1], [0.44, -0.35], [0.48, 0],
      [0.56, 0], [0.62, 0.2], [0.68, 0], [1, 0],
    ];
    const caminho = new THREE.CurvePath();
    for (let i = 0; i < p.length - 1; i++) {
      const a = new THREE.Vector3((p[i][0] - 0.5) * largura, p[i][1] * altura, 0);
      const b = new THREE.Vector3((p[i + 1][0] - 0.5) * largura, p[i + 1][1] * altura, 0);
      caminho.add(new THREE.LineCurve3(a, b));
    }
    return new THREE.TubeGeometry(caminho, 400, 0.085, 10, false);
  });

// Textura de fachada com janelas (prédios ao fundo).
export const texturaJanelas = (cor, colunas = 4, linhas = 6) =>
  guardado(`janelas-${cor}-${colunas}-${linhas}`, () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 384;
    const ctx = c.getContext('2d');
    ctx.fillStyle = cor;
    ctx.fillRect(0, 0, c.width, c.height);
    const mx = 26;
    const my = 26;
    const w = (c.width - mx * (colunas + 1)) / colunas;
    const h = (c.height - my * (linhas + 1)) / linhas;
    for (let i = 0; i < colunas; i++) {
      for (let j = 0; j < linhas; j++) {
        const x = mx + i * (w + mx);
        const y = my + j * (h + my);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
        ctx.fillStyle = '#9ccfff';
        ctx.fillRect(x, y, w, h);
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(x, y, w * 0.35, h);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
