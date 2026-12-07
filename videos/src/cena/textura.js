import * as THREE from 'three';
import {FONTE} from '../estilo';

// Cria uma textura com texto (placas das portas, "?"), sem precisar de bibliotecas extras.
// A fonte já foi carregada antes da cena aparecer (ver Teste.jsx).
export const texturaDeTexto = ({texto, cor = '#fff', fundo = null, largura = 512, altura = 160, tamanho = 110, contorno = true}) => {
  const canvas = document.createElement('canvas');
  canvas.width = largura;
  canvas.height = altura;
  const ctx = canvas.getContext('2d');
  if (fundo) {
    ctx.fillStyle = fundo;
    const r = altura * 0.3;
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.arcTo(largura, 0, largura, altura, r);
    ctx.arcTo(largura, altura, 0, altura, r);
    ctx.arcTo(0, altura, 0, 0, r);
    ctx.arcTo(0, 0, largura, 0, r);
    ctx.closePath();
    ctx.fill();
  }
  ctx.font = `800 ${tamanho}px ${FONTE}, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  if (!fundo && contorno) {
    ctx.lineWidth = tamanho * 0.16;
    ctx.strokeStyle = '#ffffff';
    ctx.strokeText(texto, largura / 2, altura / 2 + tamanho * 0.06);
  }
  ctx.fillStyle = cor;
  ctx.fillText(texto, largura / 2, altura / 2 + tamanho * 0.06);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
};
