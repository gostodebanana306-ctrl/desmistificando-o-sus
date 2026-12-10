import React from 'react';
import {Composition} from 'remotion';
import {Teste} from './Teste';

// Formato dos reels: vertical 9:16, 30 quadros por segundo.
export const RemotionRoot = () => (
  <Composition
    id="Teste"
    component={Teste}
    durationInFrames={300}
    fps={30}
    width={1080}
    height={1920}
  />
);
