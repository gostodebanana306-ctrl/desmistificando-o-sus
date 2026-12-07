import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONTE} from './estilo';

// Legenda de uma palavra por vez: amarela, contorno preto grosso, com um "pop" ao entrar.
// palavras: [{texto, inicio, fim}] em quadros.
export const Legenda = ({palavras}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const atual = palavras.find((p) => frame >= p.inicio && frame < p.fim);
  if (!atual) return null;

  const pop = spring({frame: frame - atual.inicio, fps, config: {damping: 12, stiffness: 220}});
  const escala = 0.6 + 0.4 * pop;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: '60%',
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          fontFamily: FONTE,
          fontWeight: 800,
          fontSize: 150,
          lineHeight: 1,
          color: '#FFD43B',
          WebkitTextStroke: '18px #111',
          paintOrder: 'stroke fill',
          textShadow: '0 10px 0 rgba(0,0,0,0.35)',
          transform: `scale(${escala})`,
          whiteSpace: 'nowrap',
        }}
      >
        {atual.texto}
      </span>
    </div>
  );
};

// Distribui as palavras de uma frase a partir de um quadro, com a mesma duração cada.
export const frase = (texto, inicio, quadrosPorPalavra, segurarUltima = 0) => {
  const lista = texto.split(' ');
  return lista.map((t, i) => ({
    texto: t,
    inicio: inicio + i * quadrosPorPalavra,
    fim: inicio + (i + 1) * quadrosPorPalavra + (i === lista.length - 1 ? segurarUltima : 0),
  }));
};
