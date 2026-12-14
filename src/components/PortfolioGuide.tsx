import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ArrowRight, ChevronDown, Mail, Sparkles } from 'lucide-react';
import { profile } from '../content';

const journey = [
  {
    id: 'boot',
    label: 'Welcome',
    eyebrow: '00 / Guided portfolio',
    narrative:
      "I'm Anas — or the digital version of me. I’ll show you more than finished screens: the product decisions, engineering systems, and thinking behind the work.",
    action: 'Begin with the work',
    href: '#nodes',
    highlight: '#f4c46c',
    accent: 'rgba(244,196,108,0.08)',
  },
  {
    id: 'nodes',
    label: 'Project Theatre',
    eyebrow: '01 / The work',
    narrative:
      'This is not a screenshot gallery. Choose a product and I’ll walk you through the problem, the system underneath it, and the value it creates.',
    action: 'Enter the Project Theatre',
    href: '#project-stage',
    highlight: '#78c4ff',
    accent: 'rgba(120,196,255,0.08)',
  },
  {
    id: 'architecture',
    label: 'Engineering approach',
    eyebrow: '02 / Architecture',
    narrative:
      'Calm interfaces begin with clear boundaries. I make state, permissions, realtime behavior, failure paths, and release risk visible before they become expensive.',
    action: 'See the capability range',
    href: '#capability',
    highlight: '#a8c7dc',
    accent: 'rgba(126,154,172,0.09)',
  },
  {
    id: 'capability',
    label: 'Craft range',
    eyebrow: '03 / Capability',
    narrative:
      'This is the range behind the projects: native interface craft, live system behavior, product delivery, and AI-assisted leverage with human-owned judgment.',
    action: 'Read the field notes',
    href: '#journal',
    highlight: '#d6b274',
    accent: 'rgba(214,178,116,0.08)',
  },
  {
    id: 'journal',
    label: 'How I think',
    eyebrow: '04 / Build notes',
    narrative:
      'These are compact principles from shipping real products: realtime UI is a trust problem, release quality starts early, and native polish is mostly rhythm.',
    action: 'Continue to my story',
    href: '#timeline',
    highlight: '#9fb8c9',
    accent: 'rgba(159,184,201,0.08)',
  },
  {
    id: 'timeline',
    label: 'Experience',
    eyebrow: '05 / The path here',
    narrative:
      'Across enterprise systems and ten-plus launched products, the pattern stayed consistent: take ambiguity, shape it into a reliable product, and carry it through release.',
    action: 'Talk about your product',
    href: '#contact',
    highlight: '#f4c46c',
    accent: 'rgba(244,196,108,0.08)',
  },
  {
    id: 'contact',
    label: 'Let’s build',
    eyebrow: '06 / Your product',
    narrative:
      'If you need an iOS engineer who can understand the product, clarify the system, and own the details through release, this is where our conversation begins.',
    action: 'Start a conversation',
    href: `mailto:${profile.email}`,
    highlight: '#78c4ff',
    accent: 'rgba(120,196,255,0.08)',
  },
] as const;

const PortfolioGuide = () => {
  const sections = useMemo(() => journey, []);
  const [activeId, setActiveId] = useState<(typeof journey)[number]['id']>('boot');
  const [workStageActive, setWorkStageActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(() => typeof window === 'undefined' || window.innerWidth >= 1100);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setReady(true), 550);
    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = window.innerHeight * 0.38;
      const current =
        sections
          .map((section) => {
            const element = document.getElementById(section.id);
            return { section, top: element ? element.getBoundingClientRect().top : Number.POSITIVE_INFINITY };
          })
          .filter((item) => item.top <= offset)
          .sort((a, b) => b.top - a.top)[0]?.section ?? sections[0];

      const projectStage = document.getElementById('project-stage');
      const projectStageRect = projectStage?.getBoundingClientRect();
      const stageIsActive = Boolean(
        projectStageRect
        && projectStageRect.top < window.innerHeight * 0.72
        && projectStageRect.bottom > window.innerHeight * 0.08,
      );

      setActiveId((previous) => (previous === current.id ? previous : current.id));
      setWorkStageActive((previous) => (previous === stageIsActive ? previous : stageIsActive));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.clearTimeout(revealTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  const activeIndex = sections.findIndex((section) => section.id === activeId);
  const activeStep = sections[activeIndex] ?? sections[0];
  const visible = ready && activeId !== 'boot' && !(activeId === 'nodes' && workStageActive);

  const handleJourneyAction = () => {
    if (activeStep.href !== '#project-stage') return;
    window.dispatchEvent(new CustomEvent('portfolio:open-project-guide'));
  };

  return (
    <aside
      className={`project-guide journey-guide ${visible ? 'is-visible' : ''} ${open ? 'is-open' : ''}`}
      style={{
        '--project-highlight': activeStep.highlight,
        '--project-accent': activeStep.accent,
      } as CSSProperties}
      aria-label="Digital Anas portfolio guide"
    >
      {open ? (
        <div className="project-guide-panel journey-guide-panel">
          <div className="project-guide-portrait" aria-hidden="true">
            <img
              src="/assets/guide/anas-digital-guide-v1.png"
              alt=""
              width="941"
              height="1672"
              loading="lazy"
            />
            <span><i /> Portfolio guide</span>
          </div>

          <div className="project-guide-content">
            <div className="project-guide-header">
              <div>
                <span>Your guided journey</span>
                <strong>Anas, digitally</strong>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Minimize portfolio guide">
                <ChevronDown />
              </button>
            </div>

            <div className="journey-guide-status">
              <Sparkles />
              <span>{activeStep.label}</span>
            </div>

            <div className="project-guide-narration" aria-live="polite">
              <span>{activeStep.eyebrow}</span>
              <p key={activeStep.id}>{activeStep.narrative}</p>
            </div>

            <div className="journey-guide-progress" aria-label={`Portfolio chapter ${activeIndex + 1} of ${sections.length}`}>
              {sections.map((section, index) => (
                <i key={section.id} className={index === activeIndex ? 'is-active' : index < activeIndex ? 'is-complete' : ''} />
              ))}
            </div>

            <a className="project-guide-next journey-guide-action" href={activeStep.href} onClick={handleJourneyAction}>
              <span>{activeStep.action}</span>
              {activeStep.id === 'contact' ? <Mail /> : <ArrowRight />}
            </a>
          </div>
        </div>
      ) : (
        <button type="button" className="project-guide-toggle" onClick={() => setOpen(true)} aria-expanded="false">
          <span className="project-guide-toggle-portrait" aria-hidden="true">
            <img src="/assets/guide/anas-digital-guide-v1.png" alt="" width="941" height="1672" loading="lazy" />
          </span>
          <span>
            <small>{activeStep.id === 'boot' ? 'Meet your digital guide' : 'Continue with Anas'}</small>
            <strong>{activeStep.id === 'boot' ? 'Start the guided tour' : activeStep.label}</strong>
          </span>
          <Sparkles />
        </button>
      )}
    </aside>
  );
};

export default PortfolioGuide;
