import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard.jsx';
import StatusSelect from '../components/StatusSelect.jsx';
import EnquiryCard from '../components/EnquiryCard.jsx';
import Icon from '../components/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useStudio } from '../context/StudioContext.jsx';
import { CATEGORY_TONES } from '../data/constants.js';
import { describeDue, formatCurrency, greeting } from '../utils/format.js';

export default function Overview() {
  const { user } = useAuth();
  const { projects, enquiries, stats, prefs, setProjectStatus } = useStudio();
  const firstName = user.name.split(' ')[0];

  const listed = projects
    .filter((p) => prefs.showCompletedOnDashboard || p.status !== 'completed')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 6);

  const recentEnquiries = enquiries.slice(0, 4);

  const pipeline = [
    { key: 'pending', label: 'Pending', value: stats.pending },
    { key: 'in-progress', label: 'In Progress', value: stats.inProgress },
    { key: 'completed', label: 'Completed', value: stats.completed },
  ];

  return (
    <div className="page">
      <section className="welcome">
        <div className="welcome__copy">
          <p className="eyebrow">
            {greeting()}, {firstName}
          </p>
          <h1>Welcome back to Canvas Diaries Studio</h1>
          <p className="welcome__summary">
            {stats.dueThisWeek > 0 ? (
              <>
                <strong>{stats.dueThisWeek}</strong> project{stats.dueThisWeek === 1 ? '' : 's'} due within a week
              </>
            ) : (
              'Nothing due this week'
            )}{' '}
            and <strong>{stats.newEnquiries}</strong> new enquir{stats.newEnquiries === 1 ? 'y' : 'ies'} waiting for a reply.
          </p>
          <div className="welcome__actions">
            <Link to="/dashboard/projects" className="btn btn--primary">
              View projects <Icon name="arrow" size={16} />
            </Link>
            <Link to="/dashboard/requests" className="btn btn--outline">
              Client requests
            </Link>
          </div>
        </div>
        <div className="welcome__art" aria-hidden="true">
          <span className="swatch swatch--1" />
          <span className="swatch swatch--2" />
          <span className="swatch swatch--3" />
          <svg viewBox="0 0 200 60" className="welcome__stroke">
            <path d="M6 44c30-26 62-34 96-24s62 6 92-14" />
          </svg>
        </div>
      </section>

      <section className="stat-grid" aria-label="Studio overview">
        <StatCard to="/dashboard/projects" label="Total Projects" value={stats.total} note={`${stats.inProgress} in progress`} icon="layers" tone="violet" />
        <StatCard to="/dashboard/projects?status=pending" label="Pending Projects" value={stats.pending} note="Awaiting a start" icon="clock" tone="gold" />
        <StatCard to="/dashboard/projects?status=completed" label="Completed Projects" value={stats.completed} note={`${formatCurrency(stats.completedValue)} delivered`} icon="check" tone="sage" />
        <StatCard to="/dashboard/requests" label="Client Enquiries" value={stats.enquiries} note={`${stats.newEnquiries} awaiting reply`} icon="inbox" tone="lavender" />
      </section>

      <section className="panel pipeline" aria-labelledby="pipeline-heading">
        <div className="panel__head">
          <h2 id="pipeline-heading">Studio pipeline</h2>
          <span className="panel__hint">{stats.total} projects</span>
        </div>
        <div className="pipeline__bar" role="img" aria-label={pipeline.map((p) => `${p.label}: ${p.value}`).join(', ')}>
          {pipeline.map((p) =>
            p.value ? <span key={p.key} className={`pipeline__seg pipeline__seg--${p.key}`} style={{ flexGrow: p.value }} /> : null
          )}
        </div>
        <ul className="pipeline__legend">
          {pipeline.map((p) => (
            <li key={p.key}>
              <Link to={`/dashboard/projects?status=${p.key}`}>
                <span className={`legend-dot legend-dot--${p.key}`} />
                {p.label}
                <strong>{p.value}</strong>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="overview-columns">
        <section className="panel" aria-labelledby="projects-heading">
          <div className="panel__head">
            <h2 id="projects-heading">{prefs.showCompletedOnDashboard ? 'Projects by due date' : 'Active projects'}</h2>
            <Link to="/dashboard/projects" className="panel__link">
              All projects <Icon name="arrow" size={14} />
            </Link>
          </div>
          {listed.length ? (
            <ul className="project-rows">
              {listed.map((project) => {
                const due = describeDue(project.dueDate, project.status);
                return (
                  <li key={project.id} className="project-row">
                    <span className={`category-dot category-dot--${CATEGORY_TONES[project.category] || 'lavender'}`} aria-hidden="true" />
                    <div className="project-row__body">
                      <p className="project-row__title">{project.title}</p>
                      <p className="project-row__meta">
                        {project.client} · <span className={`due due--${prefs.highlightDueSoon ? due.tone : 'muted'}`}>{due.text}</span>
                      </p>
                    </div>
                    <StatusSelect project={project} onChange={setProjectStatus} />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="empty">Every project is delivered. Time for a new canvas!</p>
          )}
        </section>

        <section className="panel" aria-labelledby="enquiries-heading">
          <div className="panel__head">
            <h2 id="enquiries-heading">Recent client enquiries</h2>
            <Link to="/dashboard/requests" className="panel__link">
              View all <Icon name="arrow" size={14} />
            </Link>
          </div>
          <ul className="enquiry-rows">
            {recentEnquiries.map((enquiry) => (
              <EnquiryCard key={enquiry.id} enquiry={enquiry} compact />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
