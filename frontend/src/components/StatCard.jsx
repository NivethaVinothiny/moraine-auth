import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function StatCard({ label, value, note, icon, tone, to }) {
  return (
    <Link to={to} className={`stat-card stat-card--${tone}`}>
      <span className="stat-card__icon">
        <Icon name={icon} size={20} />
      </span>
      <span className="stat-card__label">{label}</span>
      <strong className="stat-card__value">{value}</strong>
      <span className="stat-card__note">
        {note}
        <Icon name="arrow" size={14} className="stat-card__arrow" />
      </span>
    </Link>
  );
}
