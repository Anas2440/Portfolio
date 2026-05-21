import Reveal from '../Reveal';
import { craftModes, skillCategories as categories } from '../../data/resumeData';

const Skills = () => {
  return (
    <section className="scene content-section editorial-section craft-section relative overflow-hidden py-24 md:py-36">
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="editorial-kicker">Craft range</p>
            <h2 className="editorial-title mt-6">Technical range, expressed through product judgment.</h2>
          </div>
          <p className="editorial-intro max-w-xl lg:justify-self-end">
            The toolset matters, but only because it supports better decisions: clearer state,
            native interaction, faster iteration, and fewer surprises at release.
          </p>
        </Reveal>

        <div className="craft-narrative mt-16 md:mt-24">
          {craftModes.map((item, index) => (
            <Reveal key={item.label} delay={index * 80}>
              <article>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.label}</h3>
                <p>{item.signal}</p>
                <em>{item.value}</em>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="language-table mt-16 md:mt-24" delay={100}>
          {categories.map((category) => (
            <div key={category.label}>
              <h3>{category.label}</h3>
              <p>{category.items.join(' / ')}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
