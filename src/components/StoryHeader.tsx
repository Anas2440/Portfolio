export default function StoryHeader({ project = false }: { project?: boolean }) {
  return (
    <header id="header" className={project ? 'story-project-header' : undefined}>
      <a className="logo" href="#home">Anas Parekh<b>.</b></a>
      <nav className="nav" aria-label="Main navigation">
        <a href={project ? '#all-work' : '#work'}>Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact <span aria-hidden="true">↗</span></a>
      </nav>
      {!project && <div className="readline" aria-hidden="true" />}
    </header>
  );
}
