import {Config} from '@remotion/cli/config';

// La capa se renderiza con transparencia (ProRes 4444) y después
// render.sh la monta sobre el video original con ffmpeg.
Config.setVideoImageFormat('png');
Config.setCodec('prores');
Config.setProResProfile('4444');
Config.setPixelFormat('yuva444p10le');
