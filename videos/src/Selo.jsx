import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONTE} from './estilo';

// Selo de conceito: pílula colorida com texto branco em caixa alta.
export const Selo = ({texto, cor, inicio, topo = '14%'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < inicio) return null;
  const s = spring({frame: frame - inicio, fps, config: {damping: 11, stiffness: 180}});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: topo, display: 'flex', justifyContent: 'center'}}>
      <div
        style={{
          fontFamily: FONTE,
          fontWeight: 800,
          fontSize: 76,
          color: '#fff',
          background: cor,
          padding: '18px 48px',
          borderRadius: 999,
          border: '8px solid #fff',
          boxShadow: '0 12px 0 rgba(0,0,0,0.18)',
          transform: `scale(${s})`,
          letterSpacing: 1,
        }}
      >
        {texto}
      </div>
    </div>
  );
};
