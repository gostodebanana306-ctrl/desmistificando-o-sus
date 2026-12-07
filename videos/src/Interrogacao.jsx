import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COR, FONTE} from './estilo';

// "?" vermelho de dúvida, com contorno branco, que pula ao entrar e balança.
// x, y: posição na tela (em % da largura/altura). inicio/fim: quadros.
export const Interrogacao = ({x, y, inicio, fim, tamanho = 260, giro = 12}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < inicio || frame >= fim) return null;
  const s = spring({frame: frame - inicio, fps, config: {damping: 8, stiffness: 170}});
  const balanco = Math.sin((frame - inicio) * 0.18) * 6;
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${s}) rotate(${giro + balanco}deg)`,
        fontFamily: FONTE,
        fontWeight: 800,
        fontSize: tamanho,
        lineHeight: 1,
        color: COR.vermelho,
        WebkitTextStroke: `${tamanho * 0.09}px #fff`,
        paintOrder: 'stroke fill',
        filter: 'drop-shadow(0 12px 10px rgba(0,0,0,0.25))',
      }}
    >
      ?
    </div>
  );
};
