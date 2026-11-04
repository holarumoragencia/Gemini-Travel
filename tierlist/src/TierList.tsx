import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  BIG,
  BOARD,
  DESTINATIONS,
  EMPTY_TIER_PULSE,
  FLY_DURATION,
  IMAGE_RATIO,
  TIERS,
} from './config';

const rowTop = (index: number) => BOARD.y + index * (BOARD.rowHeight + BOARD.gap);
const boardHeight = TIERS.length * BOARD.rowHeight + (TIERS.length - 1) * BOARD.gap;
const thumbH = BOARD.rowHeight - BOARD.thumbPadding * 2;
const thumbW = thumbH * IMAGE_RATIO;

// Cada destino ocupa el siguiente lugar libre de su fila, en orden de aparición.
const slots = DESTINATIONS.map((d, i) => {
  const before = DESTINATIONS.slice(0, i).filter((o) => o.tier === d.tier).length;
  const row = TIERS.findIndex((t) => t.id === d.tier);
  return {
    x: BOARD.x + BOARD.labelWidth + BOARD.thumbPadding + before * (thumbW + BOARD.thumbPadding),
    y: rowTop(row) + BOARD.thumbPadding,
  };
});

const Board: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: frame - BOARD.appearAt * fps, fps, config: {damping: 16}});
  const pulseRow = TIERS.findIndex((t) => t.id === EMPTY_TIER_PULSE.tier);
  const pulse = spring({
    frame: frame - EMPTY_TIER_PULSE.at * fps,
    fps,
    config: {damping: 8, stiffness: 180},
    durationInFrames: 20,
  });
  const pulseScale = 1 + 0.12 * Math.sin(Math.PI * Math.min(pulse, 1));

  return (
    <div
      style={{
        position: 'absolute',
        left: BOARD.x,
        top: BOARD.y,
        width: BOARD.width,
        height: boardHeight,
        background: '#0d0d0d',
        boxShadow: '0 18px 50px rgba(0,0,0,0.45)',
        opacity: enter,
        transform: `translateY(${(1 - enter) * 120}px)`,
      }}
    >
      {TIERS.map((t, i) => (
        <div
          key={t.id}
          style={{
            position: 'absolute',
            left: 0,
            top: rowTop(i) - BOARD.y,
            width: BOARD.width,
            height: BOARD.rowHeight,
            background: '#1a1a1a',
          }}
        >
          <div
            style={{
              width: BOARD.labelWidth,
              height: '100%',
              background: t.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Arial, Helvetica, sans-serif',
              fontWeight: 900,
              fontSize: 78,
              color: '#1b1b1b',
              transform: i === pulseRow ? `scale(${pulseScale})` : undefined,
            }}
          >
            {t.id}
          </div>
        </div>
      ))}
    </div>
  );
};

const Destination: React.FC<{index: number}> = ({index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const d = DESTINATIONS[index];
  const slot = slots[index];

  const nameFrame = d.nameAt * fps;
  if (frame < nameFrame) return null;

  // Aparición en grande (pop).
  const pop = spring({frame: frame - nameFrame, fps, config: {damping: 12, stiffness: 160}});

  // Vuelo hacia la fila.
  const flyStart = (d.tierAt - 0.15) * fps;
  const fly = interpolate(frame, [flyStart, flyStart + FLY_DURATION * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  // Pequeño rebote al aterrizar.
  const land = spring({
    frame: frame - (flyStart + FLY_DURATION * fps),
    fps,
    config: {damping: 9, stiffness: 220},
    durationInFrames: 14,
  });
  const landScale = fly >= 1 ? 1 + 0.08 * Math.sin(Math.PI * Math.min(land, 1)) : 1;

  const bigW = BIG.width;
  const bigH = bigW / IMAGE_RATIO;
  const bigX = BIG.centerX - bigW / 2;
  const bigY = BIG.centerY - bigH / 2;

  const w = interpolate(fly, [0, 1], [bigW, thumbW]);
  const h = interpolate(fly, [0, 1], [bigH, thumbH]);
  const x = interpolate(fly, [0, 1], [bigX, slot.x]);
  const y = interpolate(fly, [0, 1], [bigY, slot.y]);
  const border = interpolate(fly, [0, 1], [8, 0]);
  const radius = interpolate(fly, [0, 1], [18, 4]);
  const scale = (fly > 0 ? 1 : pop) * landScale;
  const labelOpacity = interpolate(fly, [0, 0.3], [1, 0], {extrapolateRight: 'clamp'}) * pop;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: h,
          transform: `scale(${scale})`,
          borderRadius: radius,
          border: `${border}px solid white`,
          overflow: 'hidden',
          boxShadow: `0 ${interpolate(fly, [0, 1], [24, 2])}px ${interpolate(fly, [0, 1], [60, 6])}px rgba(0,0,0,0.5)`,
          boxSizing: 'border-box',
        }}
      >
        <Img src={staticFile(d.image)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      {labelOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            width: 1080,
            top: BOARD.y - 95,
            textAlign: 'center',
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontWeight: 900,
            fontSize: 64,
            color: 'white',
            textShadow: '0 0 18px rgba(0,0,0,0.9), 0 3px 6px rgba(0,0,0,0.9)',
            opacity: labelOpacity,
            transform: `scale(${0.8 + 0.2 * pop})`,
          }}
        >
          {d.name}
        </div>
      )}
    </>
  );
};

export const TierList: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Las que ya aterrizaron se dibujan primero; la que está en grande queda arriba.
  const order = DESTINATIONS.map((_, i) => i).sort((a, b) => {
    const active = (i: number) => frame >= DESTINATIONS[i].nameAt * fps && frame < (DESTINATIONS[i].tierAt + FLY_DURATION) * fps;
    return Number(active(a)) - Number(active(b));
  });
  return (
    <AbsoluteFill style={{background: 'black'}}>
      <OffthreadVideo src={staticFile('video-base.mp4')} />
      <Board />
      {order.map((i) => (
        <Destination key={i} index={i} />
      ))}
    </AbsoluteFill>
  );
};
