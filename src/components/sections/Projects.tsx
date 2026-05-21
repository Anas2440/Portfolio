import { ArrowUpRight } from 'lucide-react';
import Reveal from '../Reveal';
import { projects } from '../../data/resumeData';

const selectedProjects = projects.slice(0, 4);

const Projects = () => {
  const [leadProject, ...supportingProjects] = selectedProjects;

  return (
    <section className="scene content-section editorial-section work-section relative overflow-hidden py-24 md:py-36">
      <div className="section-glow section-glow-warm" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <Reveal className="editorial-heading max-w-5xl">
          <p className="editorial-kicker">Selected work</p>
          <h2 className="editorial-title mt-6">
            Product artifacts shaped with pressure, restraint, and care.
          </h2>
        </Reveal>

        {leadProject && (
          <Reveal className="mt-16 md:mt-24" delay={80}>
            <article className="feature-work group">
              <div className="feature-work-copy">
                <p className="work-index">{leadProject.id}</p>
                <h3>{leadProject.title}</h3>
                <p className="feature-work-line">{leadProject.nodeTitle}</p>
                <p className="feature-work-body">{leadProject.challenge}</p>

                <div className="work-reflection">
                  <span>What mattered</span>
                  <p>{leadProject.decisions}</p>
                </div>

                <a href="#contact" className="editorial-link">
                  Discuss product work
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="artifact-frame" aria-hidden="true">
                <div className="artifact-surface artifact-surface-large">
                  <div className="artifact-topline" />
                  <div className="artifact-titlebar" />
                  <div className="artifact-body">
                    <div className="artifact-column artifact-column-main" />
                    <div className="artifact-column artifact-column-soft" />
                  </div>
                  <div className="artifact-ribbon" />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        <div className="mt-14 grid gap-10 lg:mt-24 lg:grid-cols-3 lg:gap-8">
          {supportingProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 90}>
              <article className="quiet-work group">
                <div className="quiet-artifact" aria-hidden="true">
                  <div className="quiet-artifact-line" />
                  <div className="quiet-artifact-block" />
                </div>
                <div className="mt-8">
                  <p className="work-index">{project.id}</p>
                  <h3>{project.title}</h3>
                  <p>{project.nodeTitle}</p>
                </div>
                <div className="mt-8">
                  <span>{project.signal}</span>
                  <p>{project.systemDesign}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
