import StatusSelect from './StatusSelect.jsx';
import Icon from './Icon.jsx';
import { CATEGORY_TONES } from '../data/constants.js';
import { describeDue, formatCurrency } from '../utils/format.js';

export default function ProjectCard({ project, onStatusChange, highlightDueSoon = true }) {
  const due = describeDue(project.dueDate, project.status);
  const tone = CATEGORY_TONES[project.category] || 'lavender';
  const flagged = highlightDueSoon && (due.tone === 'soon' || due.tone === 'alert');

  return (
    <article className={`project-card ${flagged ? 'project-card--flagged' : ''}`} data-status={project.status}>
      <header className="project-card__top">
        <span className={`category category--${tone}`}>{project.category}</span>
        <StatusSelect project={project} onChange={onStatusChange} />
      </header>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__client">for {project.client}</p>
      {project.notes && <p className="project-card__notes">{project.notes}</p>}
      <footer className="project-card__meta">
        <span className={`due due--${due.tone}`}>
          <Icon name="calendar" size={15} />
          {due.text}
        </span>
        <span className="project-card__budget">{formatCurrency(project.budget)}</span>
      </footer>
    </article>
  );
}
