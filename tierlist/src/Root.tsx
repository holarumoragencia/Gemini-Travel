import {Composition} from 'remotion';
import {TierList} from './TierList';
import {DURATION_SECONDS, FPS} from './config';

const common = {
  component: TierList,
  durationInFrames: Math.round(DURATION_SECONDS * FPS),
  fps: FPS,
  width: 1080,
  height: 1920,
};

export const RemotionRoot: React.FC = () => (
  <>
    {/* Vista previa en el Studio, con el video de fondo */}
    <Composition id="TierList" {...common} defaultProps={{withVideo: true}} />
    {/* Capa transparente que se monta sobre el original con ffmpeg */}
    <Composition id="Overlay" {...common} defaultProps={{withVideo: false}} />
  </>
);
