import {Composition} from 'remotion';
import {TierList} from './TierList';
import {DURATION_SECONDS, FPS} from './config';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="TierList"
    component={TierList}
    durationInFrames={Math.round(DURATION_SECONDS * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
