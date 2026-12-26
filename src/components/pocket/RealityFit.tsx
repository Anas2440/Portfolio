import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { ScrollTrigger } from '../../motion/gsap';
import { scrollToAnchor } from '../../motion/scroll';
import './RealityFit.css';

const media = (file: string) => `${import.meta.env.BASE_URL}media/realityfit/${file}`;
const reducedQuery = '(prefers-reduced-motion: reduce)';
const desktopQuery = '(min-width: 56.25rem) and (min-height: 35rem) and (hover: hover) and (pointer: fine)';
const fps = 24;
const lastFrame = 179;

const chapters = [
  {
    name: 'Space', title: 'Start with the room.', image: 'space.webp', frame: 0, sample: 15,
    detail: 'The room gives the chair a sense of scale. One corner is still open.',
    alt: 'An oak-and-plaster miniature living room with an empty corner to the right of its sofa.',
  },
  {
    name: 'Scan', title: 'Read the space.', image: 'scan.webp', frame: 31, sample: 71,
    detail: 'A fine line sweeps across the floor and walls, marking the shape of the room.',
    alt: 'Pale sage scan lines cross the floor and walls of the miniature room.',
  },
  {
    name: 'Placement', title: 'Try the chair.', image: 'placement.webp', frame: 78, sample: 101,
    detail: 'A translucent chair moves into the open corner so you can judge how it fits.',
    alt: 'A translucent sage chair and placement marks appear in front of the sideboard.',
  },
  {
    name: 'Reveal', title: 'See it in place.', image: 'reveal.webp', frame: 131, sample: 169,
    detail: 'The guides fade. Terracotta fabric and oak bring the chair into the room.',
    alt: 'The completed miniature living room with a terracotta-and-oak chair in place.',
  },
] as const;

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener('change', notify);
      return () => mediaQuery.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
  );
}

function Artwork({ final = false }: { final?: boolean }) {
  return (
    <picture>
      <source media="(max-width: 680px)" srcSet={media(final ? 'beauty-small.webp' : 'space-small.webp')} />
      <img className="artwork" src={media(final ? 'beauty.webp' : 'space.webp')}
        alt={final ? chapters[3].alt : chapters[0].alt}
        width={final ? 1920 : 960} height={final ? 1080 : 540} loading="lazy" decoding="async" />
    </picture>
  );
}

function DesktopSequence() {
  const panel = useRef<HTMLElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const seekAnchor = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!panel.current || near) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNear(true);
    }, { rootMargin: '900px' });
    observer.observe(panel.current);
    return () => observer.disconnect();
  }, [near]);

  useLayoutEffect(() => {
    const element = panel.current;
    const video = player.current;
    if (!element || !spacer.current || !video || failed) return;

    let requested = 0;
    let submitted = 0;
    let frameRequest = 0;
    let presentationRequest = 0;
    let activeIndex = 0;

    const present = (frame: number) => {
      element.dataset.presentedFrame = String(frame);
      let index = chapters.length - 1;
      while (frame < chapters[index].frame) index--;
      if (index !== activeIndex) {
        activeIndex = index;
        setActive(index);
      }
    };
    const draw = () => {
      frameRequest = 0;
      if (video.readyState < HTMLMediaElement.HAVE_METADATA || video.seeking || submitted === requested) return;
      submitted = requested;
      video.currentTime = Math.min((submitted + 0.25) / fps, video.duration - 0.01);
    };
    const schedule = () => {
      if (!frameRequest) frameRequest = requestAnimationFrame(draw);
    };
    const onReady = () => {
      element.dataset.videoReady = 'true';
      schedule();
    };
    const onSeeked = () => {
      if (!('requestVideoFrameCallback' in HTMLVideoElement.prototype)) present(submitted);
      schedule();
    };
    const onError = () => setFailed(true);

    if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
      const trackFrame: VideoFrameRequestCallback = (_now, metadata) => {
        present(Math.max(0, Math.min(lastFrame, Math.round(metadata.mediaTime * fps))));
        presentationRequest = video.requestVideoFrameCallback(trackFrame);
      };
      presentationRequest = video.requestVideoFrameCallback(trackFrame);
    }
    element.dataset.presentedFrame = '0';
    video.addEventListener('loadeddata', onReady);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('error', onError);
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) onReady();

    const sync = (instance: ScrollTrigger) => {
      requested = Math.round(instance.progress * lastFrame);
      element.dataset.requestedFrame = String(requested);
      schedule();
    };
    const trigger = ScrollTrigger.create({
      trigger: element,
      start: () => `top top+=${Math.round(Math.min(104, Math.max(16, (window.innerHeight - element.offsetHeight) / 2)))}`,
      end: () => `+=${Math.round(window.innerHeight * 2.3)}`,
      pin: true,
      pinSpacer: spacer.current,
      anticipatePin: 1,
      onUpdate: sync,
      onRefresh: sync,
    });
    triggerRef.current = trigger;
    sync(trigger);

    return () => {
      triggerRef.current = null;
      trigger.kill();
      cancelAnimationFrame(frameRequest);
      if (presentationRequest) video.cancelVideoFrameCallback(presentationRequest);
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      delete element.dataset.videoReady;
    };
  }, [failed]);

  const selectChapter = (frame: number) => {
    const trigger = triggerRef.current;
    if (!trigger || !seekAnchor.current) return;
    seekAnchor.current.style.top = `${trigger.start + (trigger.end - trigger.start) * frame / lastFrame}px`;
    scrollToAnchor('#sequence-seek', { immediate: true });
    ScrollTrigger.update();
  };

  if (failed) return <StaticSequence reduced={false} />;

  const chapter = chapters[active];
  return (
    <div ref={spacer}>
      <section ref={panel} className="sequence" aria-label="RealityFit room sequence" data-mode="video">
        {createPortal(<span ref={seekAnchor} id="sequence-seek" className="sequence-seek" aria-hidden="true" />, document.body)}
        <div className="sequence-layout">
          <figure className="sequence-figure">
            <div className="stage-art">
              <Artwork />
              <video ref={player} width="960" height="540" src={near ? media('experience.mp4') : undefined}
                muted playsInline preload="auto" aria-hidden="true" disablePictureInPicture />
            </div>
            <figcaption className="art-caption">
              <span>RealityFit / The living room</span>
              <span>Blender study</span>
            </figcaption>
          </figure>
          <aside className="chapter">
            <p className="chapter-label"><span>{String(active + 1).padStart(2, '0')}</span> / {chapter.name}</p>
            <div className="chapter-note">
              <h3>{chapter.title}</h3>
              <p>{chapter.detail}</p>
            </div>
            <nav className="chapters" aria-label="Sequence chapters">
              {chapters.map((item, index) => (
                <button key={item.name} aria-current={index === active ? 'step' : undefined}
                  type="button" onClick={() => selectChapter(item.sample)}>{item.name}</button>
              ))}
            </nav>
          </aside>
        </div>
      </section>
    </div>
  );
}

function StaticSequence({ reduced }: { reduced: boolean }) {
  return (
    <section className={reduced ? 'static-sequence static-sequence--reduced' : 'static-sequence'}
      aria-label="RealityFit room sequence" data-mode={reduced ? 'reduced' : 'stills'}>
      {reduced ? (
        <figure>
          <Artwork final />
          <figcaption className="art-caption"><span>RealityFit / The furnished room</span><span>Blender study</span></figcaption>
        </figure>
      ) : (
        <ol className="stills">
          {chapters.map((chapter, index) => (
            <li key={chapter.name}>
              <figure>
                {index === 0 ? <Artwork /> :
                  <img className="artwork" src={media(chapter.image)} alt={chapter.alt} loading="lazy"
                    width="960" height="540" decoding="async" />}
                <figcaption className="still-caption">
                  <p className="chapter-label"><span>{String(index + 1).padStart(2, '0')}</span> / {chapter.name}</p>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.detail}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export default function RealityFit() {
  const reduced = useMedia(reducedQuery);
  const desktop = useMedia(desktopQuery);

  return (
    <section className="reality" id="realityfit" tabIndex={-1} aria-labelledby="reality-title">
      <div className="shell">
        <div className="reality-intro">
          <div>
            <p className="eyebrow">Independent product · In development</p>
            <h2 id="reality-title" data-reveal>RealityFit</h2>
          </div>
          <div>
            <p className="reality-lead">See how it fits <em>before you buy.</em></p>
            <p>A spatial shopping concept that explores how room scanning and augmented reality could help you judge furniture in your own space.</p>
            {desktop && !reduced && <p className="eyebrow scroll-cue">↓ Scroll through the room</p>}
          </div>
        </div>
        {desktop && !reduced ? <DesktopSequence /> : <StaticSequence reduced={reduced} />}
        <p className="concept-note">An animated Blender concept study of the scan, placement, and furnished reveal.</p>
      </div>
    </section>
  );
}
