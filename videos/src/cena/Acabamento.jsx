import React, {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {useFrame, useThree} from '@react-three/fiber';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/examples/jsm/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';

// Acabamento: oclusão de ambiente (GTAO, que escurece cantos e o contato entre objetos)
// e antisserrilhado, usando só o que já vem com o three.js.
export const PosProcesso = ({raioAO = 0.45, forcaAO = 1}) => {
  const {gl, scene, camera, size} = useThree();
  const composer = useMemo(() => {
    const alvo = new THREE.WebGLRenderTarget(size.width, size.height, {type: THREE.HalfFloatType, samples: 4});
    const c = new EffectComposer(gl, alvo);
    c.setPixelRatio(1);
    c.setSize(size.width, size.height);
    c.addPass(new RenderPass(scene, camera));
    const ao = new GTAOPass(scene, camera, size.width, size.height);
    ao.output = GTAOPass.OUTPUT.Default;
    c.addPass(ao);
    c.addPass(new OutputPass());
    c.ao = ao;
    return c;
  }, [gl, scene, camera, size.width, size.height]);

  useLayoutEffect(() => {
    composer.ao.blendIntensity = forcaAO;
    composer.ao.updateGtaoMaterial({radius: raioAO, distanceExponent: 1.2, thickness: 1.5, scale: 1.2, samples: 16, distanceFallOff: 1});
    composer.ao.updatePdMaterial({lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16});
  });

  useLayoutEffect(() => () => composer.dispose(), [composer]);
  useFrame(() => composer.render(), 1);
  return null;
};

// Luz do sol com sombra suave (PCF soft; a VSM deixava listras nas paredes).
// O "quadro" da sombra acompanha o ponto que a câmera olha.
export const Luzes = ({alvo = [0, 0, 0], area = 10, direcao = [5, 10, 6], forca = 2.6}) => {
  const sol = useRef();
  const {scene} = useThree();
  useLayoutEffect(() => {
    const l = sol.current;
    if (!l) return;
    if (!l.target.parent) scene.add(l.target);
    l.target.position.set(alvo[0], alvo[1], alvo[2]);
    l.position.set(alvo[0] + direcao[0], alvo[1] + direcao[1], alvo[2] + direcao[2]);
    const cam = l.shadow.camera;
    cam.left = -area;
    cam.right = area;
    cam.top = area;
    cam.bottom = -area;
    cam.near = 0.5;
    cam.far = 60;
    cam.updateProjectionMatrix();
    l.target.updateMatrixWorld();
  });
  return (
    <>
      <hemisphereLight args={['#e6f4ff', '#8cc46e', 1.35]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        ref={sol}
        color="#fff4e2"
        intensity={forca}
        castShadow
        shadow-mapSize={[4096, 4096]}
        shadow-bias={-0.002}
        shadow-normalBias={0.03}
      />
      {/* luz de preenchimento, do lado oposto, sem sombra */}
      <directionalLight position={[-6, 4, 8]} intensity={0.55} color="#dbeaff" />
    </>
  );
};
