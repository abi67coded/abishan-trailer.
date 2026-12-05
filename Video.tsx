import { Composition, AbsoluteFill, Audio, OffthreadVideo, Sequence, Loop, staticFile, useCurrentFrame, interpolate, random } from 'remotion';

const CoolText: React.FC<{ words: string }> = ({ words }) => {
  const frame = useCurrentFrame();
  const size = interpolate(frame, [0, 90], [0.9, 1.15]);
  const fade = interpolate(frame, [0, 12, 75, 90], [0, 1, 1, 0]);
  const flash = interpolate(frame, [0, 8], [0.65, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: 'white', opacity: flash }} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '60px' }}>
        <h1 style={{
          fontFamily: 'Impact, sans-serif',
          fontSize: '120px',
          letterSpacing: '6px',
          textAlign: 'center',
          color: 'silver',
          textShadow: '0px 12px 30px black',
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
  const shakeX = (random(`x-${frame}`) - 0.5) * 6;
  const shakeY = (random(`y-${frame}`) - 0.5) * 6;
  const musicVolume = interpolate(frame, [3990, 4140], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      <Audio src={staticFile('music.mp3')} volume={musicVolume} />
      
      {/* Loops 1m 57s (3510 frames) footage seamlessly across the 2.3m trailer */}
      <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px) scale(1.04)` }}>
        <Loop durationInFrames={3510}>
          <OffthreadVideo
            src={staticFile('footage.mp4')}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.3) brightness(0.75)' }}
          />
        </Loop>
      </AbsoluteFill>

      {/* Loops 20s (600 frames) fire sparks continuously */}
      <Loop durationInFrames={600}>
        <OffthreadVideo
          src={staticFile('particles.mp4')}
          muted
          style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'screen' }}
        />
      </Loop>

      {/* Act 1: The Awakening (0:04 - 0:36) */}
      <Sequence from={120} durationInFrames={95}>
        <CoolText words="ONE OF ONE" />
      </Sequence>

      <Sequence from={420} durationInFrames={95}>
        <CoolText words="KOENIGSEGG JESKO ODIN" />
      </Sequence>

      <Sequence from={750} durationInFrames={95}>
        <CoolText words="FORGED IN EXPOSED CARBON" />
      </Sequence>

      {/* Act 2: The Power & Gold (0:38 - 1:15) */}
      <Sequence from={1140} durationInFrames={95}>
        <CoolText words="BUILT OF REAL 24K GOLD" />
      </Sequence>

      <Sequence from={1530} durationInFrames={95}>
        <CoolText words="1600 HORSEPOWER" />
      </Sequence>

      <Sequence from={1920} durationInFrames={95}>
        <CoolText words="5.0L TWIN-TURBO V8" />
      </Sequence>

      {/* Act 3: Speed & Aerodynamics (1:18 - 1:55) */}
      <Sequence from={2340} durationInFrames={95}>
        <CoolText words="LIGHT SPEED TRANSMISSION" />
      </Sequence>

      <Sequence from={2760} durationInFrames={95}>
        <CoolText words="OVER 300 MPH" />
      </Sequence>

      <Sequence from={3180} durationInFrames={95}>
        <CoolText words="THE GOD OF SPEED" />
      </Sequence>

      {/* Finale & Branding (1:58 - 2:18) */}
      <Sequence from={3540} durationInFrames={110}>
        <CoolText words="BOW TO ODIN" />
      </Sequence>

      <Sequence from={3840} durationInFrames={240}>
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
      durationInFrames={4140}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};