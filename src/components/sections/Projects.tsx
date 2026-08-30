import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  ChevronDown,
  Code2,
  Dumbbell,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
  Shield,
  Users,
} from 'lucide-react';
import Reveal from '../Reveal';
import { projects } from '../../data/resumeData';
import { usePrefersReducedMotion } from '../../hooks/useReveal';

const projectIcons = [Activity, Users, Heart, BookOpen, MessageCircle, Shield, Bell, Dumbbell, MapPin];

const sceneDetails = [
  {
    eyebrow: 'Biometric signal',
    status: 'wearable connected',
    hero: '72',
    unit: 'BPM',
    sequence: ['CoreBluetooth', 'HealthKit', 'Socket.IO', 'StoreKit'],
    verbs: ['capture', 'context', 'synchronize', 'access'],
    footer: ['BODY SIGNAL', 'TRADING MOMENT', 'BETTER CONTEXT'],
  },
  {
    eyebrow: 'Live show system',
    status: 'run of show active',
    hero: 'SHOW',
    unit: 'OPERATIONS',
    sequence: ['Casting', 'Fittings', 'Look order', 'Backstage'],
    verbs: ['organize', 'prepare', 'sequence', 'coordinate'],
    footer: ['PEOPLE', 'TIMING', 'SHOW READY'],
  },
  {
    eyebrow: 'Discovery loop',
    status: 'profile state current',
    hero: 'MATCH',
    unit: 'CLEAR INTENT',
    sequence: ['Profile', 'Discover', 'Match', 'Update'],
    verbs: ['express', 'explore', 'decide', 'synchronize'],
    footer: ['PROFILE SIGNAL', 'SHARED INTENT', 'CONNECTION'],
  },
  {
    eyebrow: 'Learning network',
    status: 'library synchronized',
    hero: 'STUDY',
    unit: 'ONE CONNECTED SPACE',
    sequence: ['Notes', 'Summaries', 'Tutors', 'Marketplace'],
    verbs: ['capture', 'understand', 'ask', 'exchange'],
    footer: ['KNOWLEDGE', 'SUPPORT', 'PROGRESS'],
  },
  {
    eyebrow: 'Arabic-first AI',
    status: 'task context ready',
    hero: 'مرحباً',
    unit: 'ASSISTANT',
    sequence: ['Arabic UI', 'Conversation', 'Tasks', 'Premium'],
    verbs: ['localize', 'respond', 'organize', 'unlock'],
    footer: ['LANGUAGE', 'INTENT', 'USEFUL ACTION'],
  },
  {
    eyebrow: 'Trust boundary',
    status: 'access protected',
    hero: 'TRUST',
    unit: 'INVITE ONLY',
    sequence: ['Invite', 'Verify', 'Connect', 'Share'],
    verbs: ['enter', 'protect', 'relate', 'control'],
    footer: ['PERMISSION', 'CONNECTION', 'PRIVATE SPACE'],
  },
  {
    eyebrow: 'School rhythm',
    status: 'family view current',
    hero: 'TODAY',
    unit: 'SCHOOL AT A GLANCE',
    sequence: ['Events', 'Homework', 'Notices', 'Roles'],
    verbs: ['schedule', 'complete', 'inform', 'publish'],
    footer: ['SCHOOL UPDATE', 'PARENT CONTEXT', 'READY'],
  },
  {
    eyebrow: 'Coaching loop',
    status: 'training plan synced',
    hero: 'MOVE',
    unit: 'VISIBLE PROGRESS',
    sequence: ['Plan', 'Train', 'Track', 'Coach'],
    verbs: ['design', 'perform', 'measure', 'adjust'],
    footer: ['PROGRAM', 'EFFORT', 'COACHING SIGNAL'],
  },
  {
    eyebrow: 'Logistics network',
    status: 'route state live',
    hero: '3 APPS',
    unit: 'ONE DELIVERY FLOW',
    sequence: ['Request', 'Assign', 'Navigate', 'Deliver'],
    verbs: ['capture', 'coordinate', 'locate', 'complete'],
    footer: ['REQUEST', 'MOVEMENT', 'DELIVERED'],
  },
] as const;

const guideNarratives = [
  {
    story:
      'Start with a heartbeat. CalmTrade places biometric shifts beside trading moments, so a hidden body signal becomes useful decision context.',
    system:
      'CoreBluetooth and Polar SDK capture the live signal. HealthKit adds context, sockets keep state current, and StoreKit defines the access boundary.',
  },
  {
    story:
      'Backstage is controlled chaos. First Face turns casting, fittings, look order, and live changes into one calm run-of-show surface.',
    system:
      'Role-aware Swift workflows organize operational lists, Firebase keeps the team aligned, and push paths move urgent changes without adding noise.',
  },
  {
    story:
      'Most matching products optimize for more swipes. WINGR focuses the experience on clearer intent, current profile state, and fewer accidental interactions.',
    system:
      'A lightweight native discovery loop feeds Firebase-backed profile and match state, keeping every decision synchronized across the experience.',
  },
  {
    story:
      'A study journey usually breaks across too many tools. STUUDJE brings notes, summaries, tutors, and peer exchange into one connected learning space.',
    system:
      'Native iOS flows coordinate Firebase state with REST-backed learning content, giving four different surfaces one understandable product model.',
  },
  {
    story:
      'Arabic-first is more than translated copy. ChatAlif is shaped around the language, reading direction, conversation rhythm, tasks, and premium moments.',
    system:
      'Localized UIKit surfaces connect conversational AI, task state, remote data, and purchase access while preserving an Arabic-native interaction model.',
  },
  {
    story:
      'Trust is the interface in CLIQK. Every invitation, access boundary, connection, and shared moment is designed to make privacy feel visible.',
    system:
      'Invite-only access establishes the boundary; UIKit keeps that state legible while REST services and encrypted communication protect what moves underneath.',
  },
  {
    story:
      'Bookbag compresses an entire school day into a view a family can understand quickly: what changed, what is due, and what needs attention.',
    system:
      'Role permissions shape publishing while events, homework, and notices remain distinct, giving parents clear context instead of one undifferentiated feed.',
  },
  {
    story:
      'A fitness plan only works when effort stays visible. Fettle connects programming, training, progress, and coaching into one continuous feedback loop.',
    system:
      'Structured workout state moves from plan to performance and measurement, then returns to the coach as a clear signal for the next adjustment.',
  },
  {
    story:
      'MND Movers N Dolly makes three separate apps feel like one delivery. Requests, assignment, map context, and completion remain part of a single journey.',
    system:
      'MVC-based iOS surfaces coordinate REST data, Firebase state, and Mapbox location context across role-specific products without losing the handoff.',
  },
] as const;

type Project = (typeof projects)[number];

const ScenePipeline = ({ index }: { index: number }) => {
  const detail = sceneDetails[index];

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
  const detail = sceneDetails[0];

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
              <stop offset="0" stopColor="#78c4ff" stopOpacity="0" />
              <stop offset="0.28" stopColor="#78c4ff" stopOpacity="0.72" />
              <stop offset="0.72" stopColor="#f4c46c" stopOpacity="0.86" />
              <stop offset="1" stopColor="#f4c46c" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="calmtrade-wave-ghost" d="M0 78 H640" />
          <path
            className="calmtrade-wave-live"
            d="M0 78 H110 L132 78 L146 52 L160 108 L178 28 L197 78 H268 L286 66 L302 88 L320 50 L338 78 H420 L442 78 L456 46 L474 112 L492 38 L510 78 H640"
          />
        </svg>
      </div>

      <ScenePipeline index={0} />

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

const ConceptScene = ({ project, index }: { project: Project; index: number }) => {
  const detail = sceneDetails[index];
  const Icon = projectIcons[index];
  const style = {
    '--project-highlight': project.highlight,
    '--project-accent': project.accent,
  } as CSSProperties;

  return (
    <div
      className={`concept-scene concept-scene-${index}`}
      style={style}
      role="img"
      aria-label={`Conceptual system visualization for ${project.title}: ${project.nodeTitle}`}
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
          <strong dir={index === 4 ? 'rtl' : undefined}>{detail.hero}</strong>
          <span>{detail.unit}</span>
        </div>

        <div className="concept-scene-scan" />
      </div>

      <ScenePipeline index={index} />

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

const ProjectScene = ({ project, index }: { project: Project; index: number }) => (
  index === 0 ? <CalmTradeScene /> : <ConceptScene project={project} index={index} />
);

const Projects = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [guideMode, setGuideMode] = useState<'story' | 'system'>('story');
  const [guideOpen, setGuideOpen] = useState(() => typeof window === 'undefined' || window.innerWidth >= 1100);
  const [guideVisible, setGuideVisible] = useState(false);
  const guideAnchorRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const activeProject = projects[activeProjectIndex];
  const guideNarrative = guideNarratives[activeProjectIndex];

  useEffect(() => {
    const guideAnchor = guideAnchorRef.current;
    if (!guideAnchor) return;

    const observer = new IntersectionObserver(
      ([entry]) => setGuideVisible(entry.isIntersecting),
      { rootMargin: '-8% 0px -28% 0px', threshold: 0.01 },
    );

    observer.observe(guideAnchor);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const openProjectGuide = () => setGuideOpen(true);
    window.addEventListener('portfolio:open-project-guide', openProjectGuide);
    return () => window.removeEventListener('portfolio:open-project-guide', openProjectGuide);
  }, []);

  const selectProject = (index: number, returnToStage = false) => {
    setActiveProjectIndex(index);

    if (!returnToStage) return;
    window.requestAnimationFrame(() => {
      document.getElementById('project-stage')?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  };

  const selectNextProject = () => {
    selectProject((activeProjectIndex + 1) % projects.length, true);
  };

  return (
    <section className="scene content-section editorial-section work-section relative overflow-hidden py-24 md:py-36">
      <div className="section-glow section-glow-warm" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <Reveal className="editorial-heading max-w-6xl">
          <div className="work-heading-meta">
            <p className="editorial-kicker">Selected work</p>
            <span>09 native product systems</span>
          </div>
          <h2 className="editorial-title mt-6">
            Every product has an invisible system. I make it felt.
          </h2>
          <p className="editorial-intro mt-8 max-w-3xl">
            Choose a product and step inside the signals, decisions, and architecture behind its interface.
            These are conceptual system stories built from the real product scope — not fabricated screenshots.
          </p>
        </Reveal>

        <Reveal className="project-theatre-nav" delay={70}>
          {projects.map((project, index) => (
            <button
              type="button"
              key={project.title}
              aria-pressed={activeProjectIndex === index}
              className={activeProjectIndex === index ? 'is-active' : ''}
              onClick={() => selectProject(index)}
            >
              <span>{project.id}</span>
              <strong>{project.title}</strong>
            </button>
          ))}
        </Reveal>

        <div ref={guideAnchorRef} id="project-stage" className="project-stage-anchor">
          <Reveal className="mt-12 md:mt-16" delay={80}>
            <article
              key={activeProject.id}
              className="feature-work feature-work-story project-stage group"
              style={{
                '--project-highlight': activeProject.highlight,
                '--project-accent': activeProject.accent,
              } as CSSProperties}
            >
              <div className="feature-work-copy project-stage-copy">
                <div className="project-story-eyebrow">
                  <p className="work-index">{activeProject.id}</p>
                  <span>{activeProject.type}</span>
                </div>
                <h3>{activeProject.title}</h3>
                <p className="feature-work-line">{activeProject.nodeTitle}</p>
                <p className="feature-work-body">{activeProject.description}</p>

                <div className="project-story-steps">
                  <div>
                    <span>Problem</span>
                    <p>{activeProject.challenge}</p>
                  </div>
                  <div>
                    <span>Decision</span>
                    <p>{activeProject.decisions}</p>
                  </div>
                  <div>
                    <span>System</span>
                    <p>{activeProject.systemDesign}</p>
                  </div>
                  <div>
                    <span>Outcome</span>
                    <p>{activeProject.outcome}</p>
                  </div>
                </div>

                <div className="project-tech-line" aria-label={`${activeProject.title} technologies`}>
                  {activeProject.tags.slice(0, 6).map((tag) => <span key={tag}>{tag}</span>)}
                </div>

                <a href="#contact" className="editorial-link mt-8">
                  Discuss a similar product
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="artifact-frame artifact-frame-story project-stage-visual" key={`scene-${activeProject.id}`}>
                <ProjectScene project={activeProject} index={activeProjectIndex} />
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal className="project-library-heading" delay={80}>
          <p className="editorial-kicker">Project field guide</p>
          <h3>All nine systems, ready to explore.</h3>
          <p>
            The field guide is the fast scan. Open any project to return to its complete technical story above.
          </p>
        </Reveal>

        <div className="project-library-grid">
          {projects.map((project, index) => {
            const Icon = projectIcons[index];
            const style = {
              '--project-highlight': project.highlight,
              '--project-accent': project.accent,
            } as CSSProperties;

            return (
              <Reveal key={project.title} delay={(index % 3) * 70}>
                <button
                  type="button"
                  className={`project-system-card ${activeProjectIndex === index ? 'is-active' : ''}`}
                  style={style}
                  onClick={() => selectProject(index, true)}
                  aria-label={`Explore the ${project.title} system story`}
                >
                  <span className={`project-system-visual project-system-visual-${index % 4}`} aria-hidden="true">
                    <span className="project-system-grid" />
                    <span className="project-system-orbit" />
                    <Icon />
                    <span className="project-system-signal">{project.signal}</span>
                  </span>

                  <span className="project-system-meta">
                    <span>{project.id}</span>
                    <span>{project.type}</span>
                  </span>
                  <strong className="project-system-title">{project.title}</strong>
                  <span className="project-system-line">{project.nodeTitle}</span>

                  <span className="project-system-list">
                    {project.systems.map((system) => <span key={system}>{system}</span>)}
                  </span>

                  <span className="project-system-description">{project.description}</span>
                  <span className="project-system-action">
                    Open system story
                    <ArrowUpRight />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="project-closing" delay={100}>
          <p className="editorial-kicker">The common thread</p>
          <h3>Complex underneath. Calm in the hand.</h3>
          <p>
            Realtime wellness, event operations, AI, social systems, education, fitness, and logistics —
            each project is an exercise in making demanding product behavior understandable.
          </p>
          <a href="#contact" className="editorial-link">
            Discuss an iOS product
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>

      {createPortal(<aside
          className={`project-guide ${guideVisible ? 'is-visible' : ''} ${guideOpen ? 'is-open' : ''}`}
          style={{
            '--project-highlight': activeProject.highlight,
            '--project-accent': activeProject.accent,
          } as CSSProperties}
          aria-label="Digital Anas project guide"
        >
        {guideOpen ? (
          <div className="project-guide-panel">
            <div className="project-guide-portrait" aria-hidden="true">
              <img
                src="/assets/guide/anas-digital-guide-v1.png"
                alt=""
                width="941"
                height="1672"
                loading="lazy"
              />
              <span><i /> Digital prototype</span>
            </div>

            <div className="project-guide-content">
              <div className="project-guide-header">
                <div>
                  <span>Your project guide</span>
                  <strong>Anas, digitally</strong>
                </div>
                <button type="button" onClick={() => setGuideOpen(false)} aria-label="Minimize project guide">
                  <ChevronDown />
                </button>
              </div>

              <div className="project-guide-modes" role="tablist" aria-label="Guide perspective">
                <button
                  type="button"
                  role="tab"
                  aria-selected={guideMode === 'story'}
                  className={guideMode === 'story' ? 'is-active' : ''}
                  onClick={() => setGuideMode('story')}
                >
                  <Sparkles /> Story
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={guideMode === 'system'}
                  className={guideMode === 'system' ? 'is-active' : ''}
                  onClick={() => setGuideMode('system')}
                >
                  <Code2 /> System
                </button>
              </div>

              <div className="project-guide-narration" aria-live="polite">
                <span>{activeProject.id} / {activeProject.title}</span>
                <p key={`${activeProject.id}-${guideMode}`}>
                  {guideMode === 'story' ? guideNarrative.story : guideNarrative.system}
                </p>
              </div>

              <button type="button" className="project-guide-next" onClick={selectNextProject}>
                <span>Next: {projects[(activeProjectIndex + 1) % projects.length].title}</span>
                <ArrowRight />
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="project-guide-toggle" onClick={() => setGuideOpen(true)} aria-expanded="false">
            <span className="project-guide-toggle-portrait" aria-hidden="true">
              <img src="/assets/guide/anas-digital-guide-v1.png" alt="" width="941" height="1672" loading="lazy" />
            </span>
            <span>
              <small>Ask your guide</small>
              <strong>{activeProject.title}</strong>
            </span>
            <MessageCircle />
          </button>
        )}
        </aside>, document.body)}
    </section>
  );
};

export default Projects;
