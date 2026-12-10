import {Config} from '@remotion/cli/config';

// WebGL (3D) no Windows renderiza melhor com o ANGLE.
Config.setChromiumOpenGlRenderer('angle');
Config.setVideoImageFormat('jpeg');
