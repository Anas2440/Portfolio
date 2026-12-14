import {
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { craftModes, skillCategories } from '../../content';
import { gsap, ScrollTrigger } from '../../motion/gsap';
import './Skills.css';

const capabilityRelationships = {
  'native-surface': ['native-product-craft', 'product-delivery'],
  'system-interfaces': ['live-system-behavior', 'native-product-craft'],
  'product-delivery': ['product-delivery', 'engineering-leverage'],
} as const;

type CapabilityGroupId = keyof typeof capabilityRelationships;

const Skills = () => {
  const [activeGroupId, setActiveGroupId] = useState<CapabilityGroupId>('native-surface');
  const sectionRef = useRef<HTMLElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeGroup = skillCategories.find((group) => group.id === activeGroupId) ?? skillCategories[0];
  const relatedModes = craftModes.filter((mode) =>
    (capabilityRelationships[activeGroupId] as readonly string[]).includes(mode.id),
  );

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const nodes = section.querySelectorAll<HTMLElement>('.capability-node');
        const lines = section.querySelectorAll<SVGLineElement>('.capability-connection');

        gsap.fromTo(
          nodes,
          { opacity: 0.84, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section.querySelector('.capability-constellation'),
              start: 'top 76%',
              once: true,
            },
          },
        );

        gsap.fromTo(
          lines,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.1,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section.querySelector('.capability-constellation'),
              start: 'top 72%',
              once: true,
            },
          },
        );
      });
    }, section);

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.cancelAnimationFrame(refreshFrame);
      media.revert();
      context.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const details = detailsRef.current;
    if (!details || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        details.children,
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      );
    }, details);

    return () => context.revert();
  }, [activeGroupId]);

  const selectGroup = (groupId: string) => {
    if (groupId in capabilityRelationships) {
      setActiveGroupId(groupId as CapabilityGroupId);
    }
  };

  const handleNodeKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % skillCategories.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + skillCategories.length) % skillCategories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = skillCategories.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextGroup = skillCategories[nextIndex];
    nodeRefs.current[nextIndex]?.focus();
    selectGroup(nextGroup.id);
  };

  return (
    <section
      ref={sectionRef}
      className="scene content-section editorial-section craft-section capabilities-section relative overflow-hidden py-24 md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <header className="capabilities-heading">
          <div>
            <p className="editorial-kicker">Capabilities</p>
            <h2 className="editorial-title">A connected practice, not a list of tools.</h2>
          </div>
          <p className="editorial-intro">
            Technologies, system behavior, native craft, and delivery discipline reinforce one another.
            Explore a cluster to see how the parts connect.
          </p>
        </header>

        <div className="capability-experience">
          <div
            className="capability-constellation"
            role="tablist"
            aria-label="Capability groups"
          >
            <svg viewBox="0 0 600 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <line className={`capability-connection ${activeGroupId === 'native-surface' ? 'is-active' : ''}`} x1="300" y1="260" x2="120" y2="120" pathLength="1" />
              <line className={`capability-connection ${activeGroupId === 'system-interfaces' ? 'is-active' : ''}`} x1="300" y1="260" x2="480" y2="135" pathLength="1" />
              <line className={`capability-connection ${activeGroupId === 'product-delivery' ? 'is-active' : ''}`} x1="300" y1="260" x2="300" y2="430" pathLength="1" />
              <line className="capability-connection capability-connection-secondary" x1="120" y1="120" x2="480" y2="135" pathLength="1" />
              <line className="capability-connection capability-connection-secondary" x1="480" y1="135" x2="300" y2="430" pathLength="1" />
              <line className="capability-connection capability-connection-secondary" x1="300" y1="430" x2="120" y2="120" pathLength="1" />
            </svg>

            <div className="capability-core" aria-hidden="true">
              <span>Connected by</span>
              <strong>Product judgment</strong>
            </div>

            {skillCategories.map((group, index) => (
              <button
                ref={(button) => { nodeRefs.current[index] = button; }}
                id={`capability-tab-${group.id}`}
                className={`capability-node capability-node-${index + 1} ${activeGroupId === group.id ? 'is-active' : ''}`}
                type="button"
                role="tab"
                tabIndex={activeGroupId === group.id ? 0 : -1}
                aria-selected={activeGroupId === group.id}
                aria-controls="capability-detail"
                onClick={() => selectGroup(group.id)}
                onFocus={() => selectGroup(group.id)}
                onMouseEnter={() => selectGroup(group.id)}
                onKeyDown={(event) => handleNodeKeyDown(event, index)}
                key={group.id}
              >
                <span>{group.items.length} connected capabilities</span>
                <strong>{group.label}</strong>
                <small>{group.items.slice(0, 3).join(' · ')}</small>
              </button>
            ))}
          </div>

          <div
            ref={detailsRef}
            id="capability-detail"
            className="capability-detail"
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`capability-tab-${activeGroup.id}`}
          >
            <p className="editorial-kicker">Current cluster</p>
            <h3>{activeGroup.label}</h3>
            <div className="capability-technology-list" aria-label={`${activeGroup.label} technologies and practices`}>
              {activeGroup.items.map((item) => <span key={item}>{item}</span>)}
            </div>

            <div className="capability-related-modes">
              {relatedModes.map((mode) => (
                <article key={mode.id}>
                  <p>{mode.label}</p>
                  <h4>{mode.signal}</h4>
                  <span>{mode.value}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
