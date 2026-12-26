import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const media = (file: string) => `${import.meta.env.BASE_URL}media/realityfit/${file}`;
const chapters = [
  { name: 'Space', frame: 0, image: 'space.webp', alt: 'An oak and plaster miniature room with an empty corner beside the sofa.' },
  { name: 'Scan', frame: 71, image: 'scan.webp', alt: 'Pale sage scan lines cross the walls and floor of the miniature room.' },
  { name: 'Placement', frame: 101, image: 'placement.webp', alt: 'A translucent sage chair appears in front of the sideboard.' },
  { name: 'Reveal', frame: 169, image: 'reveal.webp', alt: 'The room furnished with a terracotta and oak chair.' },
] as const;
const startFrames = [0, 31, 78, 131];
const fps = 24;
const lastFrame = 179;

function chapterAt(frame: number) {
  let index = startFrames.length - 1;
  while (frame < startFrames[index]) index--;
  return index;
}

export default function RealityScrubber() {
  const video = useRef<HTMLVideoElement>(null);
  const requested = useRef(0);
  const submitted = useRef(-1);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const staticMode = reduced || failed;
  const activeIndex = chapterAt(frame);
  const chapter = chapters[activeIndex];

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      video.current?.pause();
      setPlaying(false);
      setReady(false);
      submitted.current = -1;
      setReduced(query.matches);
    };
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  function seekLatest() {
    const player = video.current;
    if (!player || player.seeking || player.readyState < 1 || requested.current === submitted.current) return;
    submitted.current = requested.current;
    player.currentTime = Math.min((submitted.current + 0.25) / fps, player.duration - 0.01);
  }

  function select(next: number) {
    video.current?.pause();
    requested.current = next;
    setFrame(next);
    seekLatest();
  }

  async function toggle() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    if (player.ended || frame === lastFrame) select(0);
    try {
      await player.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setFailed(true);
      setPlaying(false);
    }
  }

  return (
    <div className="reality-scrubber">
      <div className="room-art">
        <img src={media(staticMode || !ready ? chapter.image : 'space.webp')} alt={chapter.alt} width="960" height="540" />
        {!staticMode && (
          <video ref={video} src={media('experience.mp4')} muted playsInline preload="auto"
            className={ready ? 'room-video is-ready' : 'room-video'}
            aria-hidden="true" disablePictureInPicture
            onLoadedData={() => { setReady(true); seekLatest(); }}
            onSeeked={seekLatest}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              requested.current = lastFrame;
              submitted.current = lastFrame;
              setFrame(lastFrame);
              setPlaying(false);
            }}
            onError={() => { setFailed(true); setPlaying(false); }}
            onTimeUpdate={event => {
              const player = event.currentTarget;
              if (player.paused) return;
              const next = Math.min(lastFrame, Math.floor(player.currentTime * fps));
              requested.current = next;
              submitted.current = next;
              setFrame(next);
            }}
          />
        )}
      </div>
      <div className="room-console" data-no-swipe>
        <div className="scrub-row">
          {!staticMode && (
            <button type="button" className="round-control" onClick={toggle} aria-label={playing ? 'Pause room animation' : 'Play room animation'}>
              {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            </button>
          )}
          <input type="range" aria-label="Room animation position" aria-valuetext={chapter.name}
            min={0} max={staticMode ? chapters.length - 1 : lastFrame}
            value={staticMode ? activeIndex : frame}
            onChange={event => {
              const next = Number(event.currentTarget.value);
              select(staticMode ? chapters[next].frame : next);
            }}
          />
        </div>
        <div className="room-chapters" aria-label="Room chapters" role="group">
          {chapters.map((item, index) => (
            <button type="button" key={item.name} aria-pressed={index === activeIndex}
              onClick={() => select(item.frame)}>{item.name}</button>
          ))}
        </div>
      </div>
      <p className="room-caption">{staticMode ? 'Blender concept study · Still frames' : 'Blender concept study · Drag to explore'}</p>
    </div>
  );
}
