import React, { useEffect, useRef, useState } from "react";
import "./BettMeetings.css";

// Both values are public. Calendar access and the Turnstile secret stay in Apps Script.
const api = process.env.REACT_APP_BETT_BOOKING_URL;
const siteKey = process.env.REACT_APP_BETT_TURNSTILE_KEY;
const live = Boolean(api && siteKey);
const inbox = "inquiries@whimsylabs.ai";

async function request(data) {
  const options = data ? { method: "POST", body: JSON.stringify(data) } : {};
  const response = await fetch(api, {
    ...options, credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(25000)
  });
  if (!response.ok) throw new Error();
  return response.json();
}

function Challenge({ onToken, onError }) {
  const host = useRef(null);
  useEffect(() => {
    let active = true;
    let id;
    const render = () => {
      if (!active) return;
      id = window.turnstile.render(host.current, {
        sitekey: siteKey, action: "bett", size: "flexible", callback: onToken,
        "expired-callback": () => onToken(""), "error-callback": onError
      });
    };
    let script = document.getElementById("bett-turnstile");
    if (window.turnstile) render();
    else {
      if (!script) {
        script = document.createElement("script");
        script.id = "bett-turnstile";
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
      script.addEventListener("error", onError);
    }
    return () => {
      active = false;
      script?.removeEventListener("load", render);
      script?.removeEventListener("error", onError);
      if (id !== undefined) window.turnstile.remove(id);
    };
  }, [onToken, onError]);
  return <div ref={host} />;
}

function Times({ kind, t }) {
  const [slots, setSlots] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [token, setToken] = useState("");
  const [ticket, setTicket] = useState("");
  const [phase, setPhase] = useState(live ? "loading" : "manual");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [attempt, setAttempt] = useState(0);
  const fail = React.useCallback(() => setPhase("manual"), []);
  useEffect(() => {
    if (!live) return;
    let active = true;
    request().then(result => {
      if (!active) return;
      const available = result.slots.filter(slot => slot.kind === kind);
      setSlots(available);
      setDate(available[0]?.date || "");
      setPhase(available.length ? "ready" : "empty");
    }).catch(() => { if (active) fail(); });
    return () => { active = false; };
  }, [kind, fail, attempt]);

  const manual = phase === "manual";
  const online = kind === "online";
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/London" });
  const start = online ? "2027-01-25" : "2027-01-20";
  const last = online ? "15:30" : "15:45";
  const dates = [...new Set((slots || []).map(slot => slot.date))];
  const selected = slots?.find(s => s.date === date && s.time === time);
  const subject = online ? "WhimsyLabs online demo" : "Bett 2027 stand SM72";
  const fallback = "mailto:" + inbox + "?subject=" + encodeURIComponent(subject);
  const reset = () => {
    setTicket(""); setTime(""); setToken(""); setMessage(""); setPhase("loading"); setAttempt(n => n + 1);
  };
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const values = new FormData(event.currentTarget);
    const name = values.get("name")?.trim();
    const email = values.get("email")?.trim();
    if (!ticket && !name) { setMessage(t.name); return; }
    if (manual) {
      if (online && [0, 6].includes(new Date(date + "T12:00Z").getUTCDay())) {
        setMessage(t.weekday);
        return;
      }
      window.location.href = fallback + "&body=" + encodeURIComponent(
        [subject, date + " " + time + " (London)", name, email].join("\n")
      );
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const result = await request(ticket ? { ticket, code: values.get("code") } :
        { name, email, kind, start: selected.start, token });
      if (result.status === "sent") setTicket(result.ticket);
      else if (result.status === "booked") setPhase("booked");
      else if (result.status === "wrong") setMessage(t.wrong);
      else { setPhase("error"); setMessage(result.status === "taken" ? t.taken : t.error); }
    } catch {
      setPhase("error"); setMessage(t.error);
    } finally { setBusy(false); }
  }

  if (phase === "loading") return <p role="status">{t.loading}</p>;
  if (phase === "booked") return <p role="status">{t.booked} · {date} · {time} ({t.uk})</p>;
  if (["empty", "error"].includes(phase)) return <div>
    <p role="status">{message || t.empty}</p>
    <button type="button" onClick={reset}>{t.retry}</button> · <a href={fallback}>{inbox}</a>
  </div>;
  if (manual && !online && today > "2027-01-22") return <p>{t.empty}</p>;
  return (
    <form onSubmit={submit}>
      <p>{manual ? t.manual : t.uk}</p>
      {ticket ? <>
        <p role="status">{t.check} · {date} · {time} ({t.uk})</p>
        <label>{t.code}<input name="code" required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" /></label>
      </> : <>
        <div className="sm72-fields">
          <label>{t.date}
            {manual ? <input type="date" required min={today > start ? today : start}
              max={online ? undefined : "2027-01-22"} value={date} onChange={e => setDate(e.target.value)} /> :
              <select required value={date} onChange={e => { setDate(e.target.value); setTime(""); }}>
                {dates.map(day => <option key={day}>{day}</option>)}
              </select>}
          </label>
          <label>{t.uk}
            {manual ? <input type="time" required min="10:00" max={last} step={online ? 1800 : 900}
              value={time} onChange={e => setTime(e.target.value)} /> :
              <select required value={time} onChange={e => setTime(e.target.value)}>
                <option value="">—</option>
                {slots.filter(s => s.date === date).map(s => <option key={s.start}>{s.time}</option>)}
              </select>}
          </label>
          <label>{t.name}<input name="name" required autoComplete="name" maxLength={80} /></label>
          <label>{t.email}<input name="email" type="email" required autoComplete="email" maxLength={254} /></label>
        </div>
        {!manual && <Challenge onToken={setToken} onError={fail} />}
      </>}
      <p role="status">{message}</p>
      <button className="sm72-link" disabled={busy || (!manual && !ticket && (!token || !selected))}>
        {busy ? t.loading : manual ? t.draft : ticket ? t.confirm : t.verify}
      </button>
      {ticket && <button type="button" disabled={busy} onClick={reset}>{t.retry}</button>}
    </form>
  );
}

export default function BettMeetings({ t }) {
  const [kind, setKind] = useState("");
  return (
    <section className="sm72-meet" id="meet">
      <h2>{t.title}</h2>
      <div className="sm72-choices">
        {["stand", "online"].map(id => (
          <button key={id} aria-pressed={kind === id} onClick={() => setKind(id)}>
            <strong>{t[id]}</strong>{t[id + "When"]}
          </button>
        ))}
      </div>
      {kind && <Times key={kind} kind={kind} t={t} />}
    </section>
  );
}
