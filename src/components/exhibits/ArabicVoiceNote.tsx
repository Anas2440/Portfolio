import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

// RMS levels measured from the local synthetic sample.
const waveform = [19, 16, 11, 12, 13, 4, 9, 22, 17, 20, 12, 17, 15, 16, 17, 11, 18, 16, 12, 15, 14, 9, 12, 12, 14, 17, 16, 15, 16, 7, 21, 20, 9, 18, 4, 13, 15, 19, 9, 2];
const sample = `${import.meta.env.BASE_URL}media/exhibits/chatalif-sample.wav`;

function clock(seconds: number) {
  return `0:${String(Math.round(seconds)).padStart(2, '0')}`;
}

export default function ArabicVoiceNote({ transcript }: { transcript: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    try {
      await player.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setFailed(true);
    }
  }

  return (
    <div className="voice-note">
      <audio ref={audio} src={sample} preload="none"
        onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
        onTimeUpdate={event => setElapsed(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setFailed(true)} />
      <div className="voice-console">
        <button type="button" className="voice-play" onClick={toggle} disabled={failed}
          aria-label={playing ? 'Pause the Arabic sample' : 'Play the Arabic sample'}>
          {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
        </button>
        <div className="voice-track">
          <svg viewBox="0 0 240 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            {waveform.map((height, index) => (
              <rect key={index} x={index * 6 + 1} y={(24 - height) / 2} width="3" height={height} rx="1"
                className={duration && index / waveform.length < elapsed / duration ? 'voice-elapsed' : undefined} />
            ))}
          </svg>
          <input type="range" aria-label="Voice note playback position" aria-valuetext={`${clock(elapsed)} of ${clock(duration || 6)}`}
            min={0} max={duration || 6} step=".05" value={elapsed} disabled={!duration || failed}
            onChange={event => {
              const player = audio.current;
              if (player) {
                player.currentTime = Number(event.target.value);
                setElapsed(player.currentTime);
              }
            }} />
        </div>
        <span className="voice-clock" aria-hidden="true">{clock(elapsed)} / {clock(duration || 6)}</span>
      </div>
      {failed && <a className="voice-fallback" href={sample}>Open the audio sample ↗</a>}
      <div className="voice-transcript">
        <p lang="ar" dir="rtl">{transcript}</p>
        <p className="example-gloss">“Hello, can you help me write a short message?”</p>
      </div>
    </div>
  );
}
