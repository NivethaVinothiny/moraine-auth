import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { formatDate, initials, timeAgo } from '../utils/format.js';

/**
 * compact: one-line summary used on the dashboard.
 * full: complete enquiry with actions, used on the Client Requests page.
 */
export default function EnquiryCard({ enquiry, compact = false, onStatusChange, onConvert, busy = false }) {
  const isNew = enquiry.status === 'new';

  if (compact) {
    return (
      <li className="enquiry-row">
        <span className="avatar avatar--soft" aria-hidden="true">
          {initials(enquiry.name)}
        </span>
        <div className="enquiry-row__body">
          <p className="enquiry-row__name">
            {enquiry.name}
            {isNew && <span className="dot-new">New</span>}
          </p>
          <p className="enquiry-row__meta">
            {enquiry.service} · {timeAgo(enquiry.receivedAt)}
          </p>
        </div>
      </li>
    );
  }

  return (
    <article className={`enquiry-card ${isNew ? 'enquiry-card--new' : ''}`}>
      <header className="enquiry-card__head">
        <span className="avatar avatar--soft" aria-hidden="true">
          {initials(enquiry.name)}
        </span>
        <div>
          <h3>{enquiry.name}</h3>
          <a href={`mailto:${enquiry.email}`} className="enquiry-card__email">
            {enquiry.email}
          </a>
        </div>
        <span className={`pill pill--${enquiry.status}`}>{isNew ? 'New' : 'Replied'}</span>
      </header>

      <dl className="enquiry-card__facts">
        <div>
          <dt>Service</dt>
          <dd>{enquiry.service}</dd>
        </div>
        <div>
          <dt>Event date</dt>
          <dd>{formatDate(enquiry.eventDate)}</dd>
        </div>
        <div>
          <dt>Budget</dt>
          <dd>{enquiry.budget}</dd>
        </div>
      </dl>

      <p className="enquiry-card__message">“{enquiry.message}”</p>

      <footer className="enquiry-card__actions">
        <span className="enquiry-card__time">Received {timeAgo(enquiry.receivedAt)}</span>
        <div className="enquiry-card__buttons">
          <button
            type="button"
            className="btn btn--quiet btn--sm"
            onClick={() => onStatusChange(enquiry.id, isNew ? 'replied' : 'new')}
          >
            {isNew ? 'Mark as replied' : 'Mark as new'}
          </button>
          {enquiry.projectId ? (
            <Link to="/dashboard/projects?status=pending" className="btn btn--outline btn--sm">
              <Icon name="check" size={15} /> Project created
            </Link>
          ) : (
            <button type="button" className="btn btn--primary btn--sm" onClick={() => onConvert(enquiry.id)} disabled={busy}>
              <Icon name="plus" size={15} /> {busy ? 'Creating…' : 'Convert to project'}
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
