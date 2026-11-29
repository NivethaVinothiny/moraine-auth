import { useMemo, useState } from 'react';
import EnquiryCard from '../components/EnquiryCard.jsx';
import Icon from '../components/Icon.jsx';
import { useStudio } from '../context/StudioContext.jsx';
import { ENQUIRY_FILTERS } from '../data/constants.js';

export default function ClientRequests() {
  const { enquiries, setEnquiryStatus, convertEnquiry } = useStudio();
  const [filter, setFilter] = useState('all');
  const [convertingId, setConvertingId] = useState(null);

  const counts = useMemo(
    () => ({
      all: enquiries.length,
      new: enquiries.filter((e) => e.status === 'new').length,
      replied: enquiries.filter((e) => e.status === 'replied').length,
    }),
    [enquiries]
  );

  const visible = filter === 'all' ? enquiries : enquiries.filter((e) => e.status === filter);

  const handleConvert = async (id) => {
    setConvertingId(id);
    await convertEnquiry(id);
    setConvertingId(null);
  };

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="eyebrow">Client requests</p>
          <h1>Enquiries</h1>
          <p className="page-head__sub">Reply to new requests, or turn them into projects with one click.</p>
        </div>
      </header>

      <div className="toolbar">
        <div className="tabs" role="tablist" aria-label="Filter enquiries">
          {ENQUIRY_FILTERS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={filter === tab.value}
              className={`tab ${filter === tab.value ? 'tab--active' : ''}`}
              onClick={() => setFilter(tab.value)}
            >
              {tab.label}
              <span className="tab__count">{counts[tab.value]}</span>
            </button>
          ))}
        </div>
      </div>

      {visible.length ? (
        <div className="enquiry-grid">
          {visible.map((enquiry) => (
            <EnquiryCard
              key={enquiry.id}
              enquiry={enquiry}
              onStatusChange={setEnquiryStatus}
              onConvert={handleConvert}
              busy={convertingId === enquiry.id}
            />
          ))}
        </div>
      ) : (
        <div className="panel empty-state">
          <Icon name="inbox" size={28} />
          <p>{filter === 'new' ? 'You’re all caught up — no new enquiries.' : 'No enquiries here yet.'}</p>
        </div>
      )}
    </div>
  );
}
