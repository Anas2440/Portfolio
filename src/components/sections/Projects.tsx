import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import { Activity, ArrowRight } from 'lucide-react';
import Reveal from '../Reveal';
import { projects, type Project, type ProjectId } from '../../content';
import { gsap, notifyMotionLayoutReady } from '../../motion/gsap';
import { projectTheatre } from './projectTheatre';
import './Projects.css';

const ScenePipeline = ({ projectId }: { projectId: ProjectId }) => {
  const detail = projectTheatre[projectId].scene;

  return (
    <div className="project-scene-pipeline" aria-hidden="true">
      {detail.sequence.map((item, itemIndex) => (
        <div className="project-scene-pipeline-unit" key={item}>
          <div>
            <span>0{itemIndex + 1}</span>
            <strong>{item}</strong>
            <small>{detail.verbs[itemIndex]}</small>
          </div>
          {itemIndex < detail.sequence.length - 1 && <ArrowRight />}
        </div>
      ))}
    </div>
  );
};

const CalmTradeScene = () => {
  const detail = projectTheatre.calmtrade.scene;

  return (
    <div
      className="calmtrade-scene"
      role="img"
      aria-label="Conceptual visualization of CalmTrade connecting wearable biometric signals, HealthKit, live trading context, and premium product access"
    >
      <div className="calmtrade-scene-header">
        <span>{detail.eyebrow}</span>
        <span className="calmtrade-connection"><i /> {detail.status}</span>
      </div>

      <div className="calmtrade-signal-field" aria-hidden="true">
        <div className="calmtrade-orbit calmtrade-orbit-outer" />
        <div className="calmtrade-orbit calmtrade-orbit-inner" />
        <span className="calmtrade-satellite calmtrade-satellite-one">HRV</span>
        <span className="calmtrade-satellite calmtrade-satellite-two">SYNC</span>
        <div className="calmtrade-core">
          <Activity className="h-5 w-5" />
          <strong>{detail.hero}</strong>
          <span>{detail.unit}</span>
        </div>

        <svg className="calmtrade-wave" viewBox="0 0 640 140" preserveAspectRatio="none">
          <defs>
            <linearGradient id="calmtrade-gradient" x1="0" x2="1">
              <stop offset="0" stopColor="#A99BFF" stopOpacity="0" />
              <stop offset="0.28" stopColor="#A99BFF" stopOpacity="0.72" />
              <stop offset="0.72" stopColor="#DCD7FF" stopOpacity="0.86" />
              <stop offset="1" stopColor="#DCD7FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="calmtrade-wave-ghost" d="M0 78 H640" />
          <path
            className="calmtrade-wave-live"
            d="M0 78 H110 L132 78 L146 52 L160 108 L178 28 L197 78 H268 L286 66 L302 88 L320 50 L338 78 H420 L442 78 L456 46 L474 112 L492 38 L510 78 H640"
          />
        </svg>
      </div>

      <ScenePipeline projectId="calmtrade" />

      <div className="calmtrade-scene-footer">
        {detail.footer.map((item, index) => (
          <span className="project-scene-footer-unit" key={item}>
            <span>{item}</span>
            {index < detail.footer.length - 1 && <i />}
          </span>
        ))}
      </div>
    </div>
  );
};

const ConceptScene = ({ project }: { project: Project }) => {
  const presentation = projectTheatre[project.id];
  const detail = presentation.scene;
  const Icon = presentation.icon;
  const style = {
    '--project-highlight': presentation.highlight,
    '--project-accent': presentation.accent,
  } as CSSProperties;

  return (
    <div
      className={`concept-scene concept-scene-${presentation.variant}`}
      style={style}
      role="img"
      aria-label={`Conceptual system visualization for ${project.title}: ${project.tagline}`}
    >
      <div className="concept-scene-header">
        <span>{detail.eyebrow}</span>
        <span className="concept-scene-status"><i /> {detail.status}</span>
      </div>

      <div className="concept-scene-field" aria-hidden="true">
        <div className="concept-scene-grid" />
        <div className="concept-scene-axis concept-scene-axis-one" />
        <div className="concept-scene-axis concept-scene-axis-two" />
        <div className="concept-scene-orbit concept-scene-orbit-outer" />
        <div className="concept-scene-orbit concept-scene-orbit-inner" />

        {detail.sequence.map((item, itemIndex) => (
          <span className={`concept-scene-node concept-scene-node-${itemIndex + 1}`} key={item}>
            {item}
          </span>
        ))}

        <div className="concept-scene-core">
          <Icon />
          <strong dir={project.id === 'chatalif' ? 'rtl' : undefined}>{detail.hero}</strong>
          <span>{detail.unit}</span>
        </div>

        <div className="concept-scene-scan" />
      </div>

      <ScenePipeline projectId={project.id} />

      <div className="concept-scene-footer">
        {detail.footer.map((item, itemIndex) => (
          <span className="project-scene-footer-unit" key={item}>
            <span>{item}</span>
            {itemIndex < detail.footer.length - 1 && <i />}
          </span>
        ))}
      </div>
    </div>
  );
};

const ProjectScene = ({ project }: { project: Project }) => (
  project.id === 'calmtrade' ? <CalmTradeScene /> : <ConceptScene project={project} />
);

const Projects = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const stageRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const switchTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasMountedRef = useRef(false);
  const activeProject = projects[activeProjectIndex];
  const activePresentation = projectTheatre[activeProject.id];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => notifyMotionLayoutReady('nodes'));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        stage.querySelectorAll<HTMLElement>('[data-project-animate]'),
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      );
    }, stage);

    return () => context.revert();
  }, [activeProjectIndex]);

  useEffect(() => () => {
    switchTimelineRef.current?.kill();
  }, []);

  const selectProject = (index: number) => {
    if (index === activeProjectIndex || !stageRef.current) return;

    switchTimelineRef.current?.kill();
    const stage = stageRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setActiveProjectIndex(index);
      return;
    }

    switchTimelineRef.current = gsap.timeline({
      onComplete: () => {
        setActiveProjectIndex(index);
        switchTimelineRef.current = null;
      },
    }).to(stage.querySelectorAll<HTMLElement>('[data-project-animate]'), {
      autoAlpha: 0,
      y: -14,
      duration: 0.22,
      stagger: 0.025,
      ease: 'power2.in',
    });
  };

  const handleSelectorKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % projects.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + projects.length) % projects.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = projects.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    tabRefs.current[nextIndex]?.focus();
    selectProject(nextIndex);
  };

  return (
    <section className="scene content-section editorial-section work-section work-theatre-section relative overflow-hidden py-24 md:py-36">
      <div className="section-glow section-glow-warm" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="editorial-heading work-transition-heading max-w-6xl">
          <div className="work-heading-meta">
            <p className="editorial-kicker">Selected work</p>
            <span>09 native product systems</span>
          </div>
          <h2
            className="editorial-title mt-6"
            aria-label="Every product has an invisible system. I make it felt."
          >
            <span className="work-title-line"><span>Every product has</span></span>
            <span className="work-title-line"><span>an invisible system.</span></span>
            <span className="work-title-line"><span>I make it felt.</span></span>
          </h2>
          <p className="editorial-intro mt-8 max-w-3xl">
            Choose a product and step inside the signals, decisions, and architecture behind its interface.
            These are conceptual system stories built from the real product scope — not fabricated screenshots.
          </p>
        </div>

        <div className="work-theatre-layout">
          <div
            className="work-theatre-selector"
            role="tablist"
            aria-label="Select a project"
          >
            {projects.map((project, index) => (
              <button
                ref={(button) => { tabRefs.current[index] = button; }}
                id={`project-tab-${project.id}`}
                type="button"
                role="tab"
                tabIndex={activeProjectIndex === index ? 0 : -1}
                aria-selected={activeProjectIndex === index}
                aria-controls="project-stage"
                className={activeProjectIndex === index ? 'is-active' : ''}
                onClick={() => selectProject(index)}
                onKeyDown={(event) => handleSelectorKeyDown(event, index)}
                key={project.id}
              >
                <span>{project.displayId}</span>
                <strong>{project.title}</strong>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>

          <article
            ref={stageRef}
            id="project-stage"
            className="work-theatre-stage"
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`project-tab-${activeProject.id}`}
            aria-live="polite"
            style={{
              '--project-highlight': activePresentation.highlight,
              '--project-accent': activePresentation.accent,
            } as CSSProperties}
          >
            <header className="work-stage-header" data-project-animate>
              <div className="work-stage-meta">
                <span>{activeProject.displayId}</span>
                <span>{activeProject.category}</span>
              </div>
              <h3>{activeProject.title}</h3>
              <p>{activeProject.tagline}</p>
            </header>

            <div className="work-stage-visual" data-project-animate>
              <ProjectScene project={activeProject} />
            </div>

            <div className="work-stage-story" data-project-animate>
              <div className="work-stage-narrative">
                <p>{activeProject.shortDescription}</p>
                {activeProject.theatre?.story && <blockquote>{activeProject.theatre.story}</blockquote>}
              </div>

              <dl className="work-stage-decisions">
                <div>
                  <dt>Problem</dt>
                  <dd>{activeProject.problem}</dd>
                </div>
                <div>
                  <dt>Decision</dt>
                  <dd>{activeProject.decisions?.[0]}</dd>
                </div>
                <div>
                  <dt>System</dt>
                  <dd>{activeProject.solution}</dd>
                </div>
                <div>
                  <dt>Outcome</dt>
                  <dd>{activeProject.outcomes?.[0]}</dd>
                </div>
              </dl>
            </div>

            <footer className="work-stage-footer" data-project-animate>
              <div aria-label={`${activeProject.title} technologies`}>
                {activeProject.technologies?.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <a href="#contact">Discuss a similar product</a>
            </footer>
          </article>
        </div>

        <Reveal className="project-closing" delay={100}>
          <p className="editorial-kicker">The common thread</p>
          <h3>Complex underneath. Calm in the hand.</h3>
          <p>
            Realtime wellness, event operations, AI, social systems, education, fitness, and logistics —
            each project is an exercise in making demanding product behavior understandable.
          </p>
          <a href="#contact" className="editorial-link">Discuss an iOS product</a>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
