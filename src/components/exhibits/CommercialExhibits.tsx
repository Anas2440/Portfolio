import { useState } from 'react';
import type { ProjectId } from '../../content/types';
import { Choices, Exhibit } from './ExhibitControls';
import { CalmTradeExhibit, ChatAlifExhibit, FirstFaceExhibit } from './FeaturedExhibits';

function WingrExhibit() {
  const [sent, setSent] = useState(false);
  return (
    <Exhibit title="Make an introduction">
      <div className="introduction-note">
        <p><strong>A friend’s recommendation</strong></p>
        <p>“Sam also likes early hikes. I thought you two might get along.”</p>
      </div>
      <button type="button" className="exhibit-action" aria-pressed={sent} onClick={() => setSent(!sent)}>
        {sent ? 'Undo sample recommendation' : 'Recommend Sam'} <span aria-hidden="true">{sent ? '↶' : '↗'}</span>
      </button>
      <p className="exhibit-result" role="status">{sent ? 'Sample recommendation added to your friend’s view.' : 'In this example, a friend can suggest an introduction.'}</p>
    </Exhibit>
  );
}

const shelf = {
  'Study notes': ['Biology notes', 'Read a peer’s summary before your study session.'],
  Tutoring: ['Biology tutor', 'Find someone who can help you work through the material.'],
  Marketplace: ['Used biology guide', 'Browse material another student has listed.'],
};
const shelfLabels = ['Study notes', 'Tutoring', 'Marketplace'] as const;

function StuudjeExhibit() {
  const [shelfItem, setShelfItem] = useState<(typeof shelfLabels)[number]>('Study notes');
  return (
    <Exhibit title="Open the study notebook">
      <Choices label="Study resources" values={shelfLabels} selected={shelfItem} onSelect={setShelfItem} />
      <div className="study-leaf" aria-live="polite"><h3>{shelf[shelfItem][0]}</h3><p>{shelf[shelfItem][1]}</p></div>
    </Exhibit>
  );
}

const circles = {
  'Weekend plans': ['Mika', 'Meet by the trail entrance at nine?'],
  'Film night': ['Jo', 'I’ve got two titles for Friday. Which one should we queue?'],
  'Book circle': ['Ren', 'Let’s stop at chapter four for this week.'],
};
const circleLabels = ['Weekend plans', 'Film night', 'Book circle'] as const;

function CliqkExhibit() {
  const [circle, setCircle] = useState<(typeof circleLabels)[number]>('Weekend plans');
  return (
    <Exhibit title="Step into a group">
      <div className="circle-plan">
        <Choices label="Example group sections" values={circleLabels} selected={circle} onSelect={setCircle} />
        <div className="circle-message" aria-live="polite"><h3>{circles[circle][0]}</h3><p>{circles[circle][1]}</p></div>
      </div>
    </Exhibit>
  );
}

const notices = [
  { type: 'Events', title: 'Library visit', text: 'Thursday · Bring your library bag.' },
  { type: 'Homework', title: 'Reading log', text: 'Friday · Bring this week’s completed log.' },
  { type: 'Notices', title: 'Assembly reminder', text: 'Monday · Meet in the hall after registration.' },
] as const;
const filters = ['All', 'Events', 'Homework', 'Notices'] as const;

function BookbagExhibit() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  return (
    <Exhibit title="Sort the school notices">
      <Choices label="Filter sample school updates" values={filters} selected={filter} onSelect={setFilter} />
      <ul className="notice-stack" aria-live="polite">
        {notices.filter(notice => filter === 'All' || notice.type === filter).map(notice => (
          <li key={notice.type}><strong>{notice.title}</strong><span>{notice.text}</span></li>
        ))}
      </ul>
    </Exhibit>
  );
}

const plan = ['Warm-up', 'Main set', 'Cool-down'];

function FettleExhibit() {
  const [completed, setCompleted] = useState<string[]>([]);
  return (
    <Exhibit title="Log a practice session">
      <fieldset className="training-log">
        <legend>Example coach plan</legend>
        {plan.map(item => (
          <label key={item}><input type="checkbox" checked={completed.includes(item)}
            onChange={event => {
              const checked = event.target.checked;
              setCompleted(items => checked ? [...items, item] : items.filter(value => value !== item));
            }} />{item}</label>
        ))}
      </fieldset>
      <output className="exercise-progress"><progress aria-label="Example session completion" value={completed.length} max={plan.length} />{completed.length} of {plan.length} logged</output>
    </Exhibit>
  );
}

const roles = ['Customer', 'Driver', 'Helper'] as const;
const move = {
  Customer: ['Request', 'Book a move from the sample pickup to the sample destination.'],
  Driver: ['Route', 'See the same pickup and destination as part of the moving job.'],
  Helper: ['Assignment', 'View the assigned move and where the team is meeting.'],
};

function MoversExhibit() {
  const [role, setRole] = useState<(typeof roles)[number]>('Customer');
  return (
    <Exhibit title="View a move from three roles">
      <Choices label="Moving suite roles" values={roles} selected={role} onSelect={setRole} />
      <div className="moving-route" aria-hidden="true"><span>Pickup</span><span>Destination</span></div>
      <div className="move-ticket" aria-live="polite"><h3>{move[role][0]}</h3><p>{move[role][1]}</p></div>
    </Exhibit>
  );
}

const exhibits = {
  calmtrade: CalmTradeExhibit,
  'first-face': FirstFaceExhibit,
  chatalif: ChatAlifExhibit,
  wingr: WingrExhibit,
  stuudje: StuudjeExhibit,
  cliqk: CliqkExhibit,
  bookbag: BookbagExhibit,
  fettle: FettleExhibit,
  'mnd-movers-n-dolly': MoversExhibit,
} satisfies Record<ProjectId, () => React.JSX.Element>;

export default function CommercialExhibit({ id }: { id: ProjectId }) {
  const Scene = exhibits[id];
  return <Scene />;
}
