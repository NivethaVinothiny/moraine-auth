import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import Icon from '../components/Icon.jsx';
import { useStudio } from '../context/StudioContext.jsx';
import { PROJECT_STATUSES } from '../data/constants.js';

const TABS = [{ value: 'all', label: 'All' }, ...PROJECT_STATUSES];

export default function Projects() {
  const { projects, prefs, setProjectStatus } = useStudio();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const activeTab = TABS.some((t) => t.value === searchParams.get('status')) ? searchParams.get('status') : 'all';

  const categories = useMemo(() => [...new Set(projects.map((p) => p.category))].sort(), [projects]);

  const counts = useMemo(() => {
    const result = { all: projects.length };
    PROJECT_STATUSES.forEach(({ value }) => {
      result[value] = projects.filter((p) => p.status === value).length;
    });
    return result;
  }, [projects]);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return projects
      .filter((p) => activeTab === 'all' || p.status === activeTab)
      .filter((p) => category === 'all' || p.category === category)
      .filter((p) => !term || `${p.title} ${p.client} ${p.category}`.toLowerCase().includes(term))
      .sort(
        (a, b) =>
          Number(a.status === 'completed') - Number(b.status === 'completed') || a.dueDate.localeCompare(b.dueDate)
      );
  }, [projects, activeTab, category, query]);

  const selectTab = (value) => {
    if (value === 'all') setSearchParams({});
    else setSearchParams({ status: value });
  };

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="eyebrow">Project management</p>
          <h1>Projects</h1>
          <p className="page-head__sub">Invitations, murals, welcome boards and gifts — from first sketch to delivery.</p>
        </div>
      </header>

      <div className="toolbar">
        <div className="tabs" role="tablist" aria-label="Filter by status">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.value}
              className={`tab ${activeTab === tab.value ? 'tab--active' : ''}`}
              onClick={() => selectTab(tab.value)}
            >
              {tab.label}
              <span className="tab__count">{counts[tab.value]}</span>
            </button>
          ))}
        </div>
        <div className="toolbar__filters">
          <label className="search">
            <Icon name="search" size={17} />
            <span className="visually-hidden">Search projects</span>
            <input type="search" placeholder="Search client or project" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <label className="select">
            <span className="visually-hidden">Filter by category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {visible.length ? (
        <div className="project-grid">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onStatusChange={setProjectStatus} highlightDueSoon={prefs.highlightDueSoon} />
          ))}
        </div>
      ) : (
        <div className="panel empty-state">
          <Icon name="brush" size={28} />
          <p>No projects match these filters.</p>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => {
              setQuery('');
              setCategory('all');
              selectTab('all');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
