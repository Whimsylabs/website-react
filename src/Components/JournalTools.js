import React from 'react';

export default function JournalTools({ t, topics, topic, setTopic, search, setSearch, count, noun, reset, extraFilter, clearExtra }) {
  const filtering = topic !== 'all' || !!search.trim() || extraFilter;
  return (
    <>
      <div className="journal-tools">
        <div className="journal-topics">
          {topics.map(key => (
            <button key={key} type="button" aria-pressed={key === topic} onClick={() => setTopic(key)}>
              {t[key]}
            </button>
          ))}
        </div>
        <label>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
          </svg>
          <input type="search" aria-label={t.search} placeholder={t.search} value={search}
            onChange={event => setSearch(event.target.value)} />
        </label>
      </div>
      <div role="status" className="journal-status">
        {filtering && <>
          {count ? noun + ' · ' + count : t.empty}
          <button type="button" onClick={() => { setTopic('all'); setSearch(''); clearExtra?.(); }}>{reset} ×</button>
        </>}
      </div>
    </>
  );
}
