import { Composition, AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, random } from 'remotion';

const CoolText: React.FC<{ words: string }> = ({ words }) => {
  const frame = useCurrentFrame();
  const size = interpolate(frame, [0, 60], [0.85, 1.2]);
  const fade = interpolate(frame, [0, 8, 45, 60], [0, 1, 1, 0]);
  const flash = interpolate(frame, [0, 6], [0.7, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: 'white', opacity: flash }} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '40px' }}>
        <h1 style={{
          fontFamily: 'Impact, sans-serif',
          fontSize: '100px',
          textAlign: 'center',
          color: 'silver',
          textShadow: '0px 10px 20px black',
          transform: `scale(${size})`,
          opacity: fade,
        }}>
          {words}
        </h1>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MovieScene: React.FC = () => {
  const frame = useCurrentFrame();
  const shakeX = (random(`x-${frame}`) - 0.5) * 8;
  const shakeY = (random(`y-${frame}`) - 0.5) * 8;

  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      <Audio src={staticFile('music.mp3')} />
      
      <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px) scale(1.05)` }}>
        <OffthreadVideo
          src={staticFile('footage.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.3) brightness(0.7)' }}
        />
      </AbsoluteFill>

      <OffthreadVideo
        src={staticFile('particles.mp4')}
        style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'screen' }}
      />

      <Sequence from={30} durationInFrames={65}>
        <CoolText words="1600 HORSEPOWER" />
      </Sequence>

      <Sequence from={105} durationInFrames={65}>
        <CoolText words="BUILT OF REAL GOLD" />
      </Sequence>

      <Sequence from={180} durationInFrames={65}>
        <CoolText words="THE GOD OF SPEED" />
      </Sequence>

      <Sequence from={255} durationInFrames={90}>
        <CoolText words="COOKED BY ABISHAN" />
      </Sequence>
    </AbsoluteFill>
  );
};

export const MyVideo: React.FC = () => {
  return (
    <Composition
      id="Trailer"
      component={MovieScene}
      durationInFrames={360}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};