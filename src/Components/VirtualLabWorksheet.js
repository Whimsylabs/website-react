import React, { useEffect, useState } from "react";

const storageKey = "whimsylabs.virtual-lab-comparison.v1";
const groups = [
  ["curriculum", "creation", "sandbox"],
  ["readings", "replay", "reports"],
  ["access", "devices", "network"],
  ["ai", "privacy", "cost"],
];
const ratingValues = ["", "seen", "ask"];

export default function VirtualLabWorksheet({ copy }) {
  const [entries, setEntries] = useState({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.sessionStorage.getItem(storageKey));
      if (saved && typeof saved === "object" && !Array.isArray(saved)) {
        setEntries(Object.fromEntries(Object.entries(saved).filter(([, value]) => typeof value === "string")));
      }
    } catch {
      // The worksheet also works when browser storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(entries));
    } catch {
      // Keep the current entries available for printing.
    }
  }, [ready, entries]);

  function edit(key, value) {
    setEntries(previous => ({ ...previous, [key]: value }));
  }

  const names = copy.platforms.map((fallback, i) => entries[`name-${i}`]?.trim() || fallback);

  return (
    <section id="compare" className="cvl-sheet" aria-labelledby="cvl-sheet-title">
      <div className="cvl-sheet-head">
        <div>
          <h2 id="cvl-sheet-title">{copy.sheet}</h2>
          <p>{copy.sheetIntro}</p>
        </div>
        {ready && <button type="button" className="cvl-print" onClick={() => window.print()}>{copy.print}</button>}
      </div>
      <div className="cvl-names">
        {copy.platforms.map((label, i) => (
          <label key={i}>
            <span>{label}</span>
            <input type="text" maxLength={75} value={entries[`name-${i}`] || ""} placeholder={copy.vendorHint}
              onChange={event => edit(`name-${i}`, event.target.value)} />
          </label>
        ))}
      </div>
      {groups.map((items, group) => (
        <section className="cvl-group" aria-labelledby={`cvl-group-${group}`} key={items[0]}>
          <h3 id={`cvl-group-${group}`}>{copy.groups[group]}</h3>
          <table aria-labelledby={`cvl-group-${group}`}>
            <thead><tr>
              <th scope="col">{copy.question}</th>
              {names.map((name, i) => <th scope="col" key={i}>{name}</th>)}
            </tr></thead>
            <tbody>
              {items.map(id => {
                const [title, prompt] = copy.checks[id];
                return (
                  <tr key={id}>
                    <th scope="row"><strong>{title}</strong><span>{prompt}</span></th>
                    {names.map((name, i) => {
                      const key = `${id}-${i}`;
                      const value = entries[key] || "";
                      return (
                        <td key={key}>
                          <label>
                            <span className="cvl-mobile-name" aria-hidden="true">{name}</span>
                            <select aria-label={`${title} — ${name}`} value={value} data-rating={value}
                              onChange={event => edit(key, event.target.value)}>
                              {ratingValues.map((rating, index) => <option key={rating} value={rating}>{copy.ratings[index]}</option>)}
                            </select>
                          </label>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ))}
      <label className="cvl-notes">
        <span>{copy.notes}</span>
        <textarea rows="3" value={entries.notes || ""} onChange={event => edit("notes", event.target.value)} />
      </label>
      {ready && <div className="cvl-notes-print">{entries.notes}</div>}
      <div className="cvl-sheet-foot">
        <p>{copy.local}</p>
        {ready && <button type="button" className="cvl-print" onClick={() => window.print()}>{copy.print}</button>}
      </div>
    </section>
  );
}
