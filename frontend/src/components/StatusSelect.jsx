import { PROJECT_STATUSES } from '../data/constants.js';

export default function StatusSelect({ project, onChange }) {
  return (
    <label className={`status-select status-select--${project.status}`}>
      <span className="visually-hidden">Status for {project.title}</span>
      <select value={project.status} onChange={(event) => onChange(project.id, event.target.value)}>
        {PROJECT_STATUSES.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
