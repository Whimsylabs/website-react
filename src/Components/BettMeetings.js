import React, { useEffect, useRef, useState } from "react";
import "./BettMeetings.css";

// Both values are public. Calendar access and the Turnstile secret stay in Apps Script.
const api = process.env.REACT_APP_BETT_BOOKING_URL;
const siteKey = process.env.REACT_APP_BETT_TURNSTILE_KEY;
const live = Boolean(api && siteKey);
const inbox = "inquiries@whimsylabs.ai";

async function request(data) {
  const options = data ? { method: "POST", body: JSON.stringify(data) } : { cache: "no-store" };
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

function Availability({ slots, date, time, chooseDate, chooseTime, kind, t, language }) {
  const dates = [...new Set(slots.map(slot => slot.date))];
  const format = new Intl.DateTimeFormat(language === "jp" ? "ja-JP" : language === "en" ? "en-GB" : language,
    { weekday: "short", day: "numeric", month: "short", timeZone: "Europe/London" });
  const label = day => format.format(new Date(day + "T12:00Z"));
  return (
    <div className="sm72-calendar">
      {kind === "stand" ?
        <fieldset>
          <legend>{t.date}</legend>
          <div className="sm72-days">
            {dates.map(day => <label key={day}>
              <input type="radio" name="day" value={day} checked={date === day} onChange={() => chooseDate(day)} />
              <span>{label(day)}</span>
            </label>)}
          </div>
        </fieldset> :
        <label>{t.date}
          <select value={date} onChange={e => chooseDate(e.target.value)}>
            {dates.map(day => <option key={day} value={day}>{label(day)}</option>)}
          </select>
        </label>}
      <fieldset>
        <legend>{t.available} · {t.uk}</legend>
        <div className="sm72-times">
          {slots.filter(s => s.date === date).map(slot => <label key={slot.start}>
            <input type="radio" name="time" value={slot.time} checked={slot.time === time}
              required onChange={() => chooseTime(slot.time)} />
            <span>{slot.time}</span>
          </label>)}
        </div>
      </fieldset>
    </div>
  );
}

function Times({ kind, t, language }) {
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
  const refresh = live && !busy && !ticket && ["loading", "ready", "empty"].includes(phase);
  useEffect(() => {
    if (!refresh) return;
    let active = true;
    let fetching = false;
    const update = async () => {
      if (fetching || document.hidden) return;
      fetching = true;
      try {
        const result = await request();
        if (!active) return;
        const available = result.slots.filter(slot => slot.kind === kind && slot.remaining !== 0);
        setSlots(available);
        setPhase(available.length ? "ready" : "empty");
      } catch {
        if (active) fail();
      } finally { fetching = false; }
    };
    update();
    const timer = window.setInterval(update, 30000);
    document.addEventListener("visibilitychange", update);
    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [refresh, kind, fail, attempt]);

  useEffect(() => {
    if (!slots || !refresh) return;
    if (!slots.some(s => s.date === date && (!time || s.time === time))) {
      if (time) setMessage(t.taken);
      setTime("");
      if (!slots.some(s => s.date === date)) setDate(slots[0]?.date || "");
    }
  }, [slots, date, time, refresh, t.taken]);

  const manual = phase === "manual";
  const online = kind === "online";
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/London" });
  const start = online ? "2027-01-25" : "2027-01-20";
  const last = online ? "15:30" : "15:45";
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
    if (!ticket && (!selected || !token)) return;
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
      {manual && <p>{t.manual}</p>}
      {ticket ? <>
        <p role="status">{t.check} · {date} · {time} ({t.uk})</p>
        <label>{t.code}<input name="code" required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" /></label>
      </> : <fieldset disabled={busy} className="sm72-data">
        {!manual && <Availability slots={slots} date={date} time={time} t={t} kind={kind} language={language}
          chooseDate={day => { setDate(day); setTime(""); setMessage(""); }}
          chooseTime={value => { setTime(value); setMessage(""); }} />}
        <div className="sm72-fields">
          {manual && <>
            <label>{t.date}<input type="date" required min={today > start ? today : start}
              max={online ? undefined : "2027-01-22"} value={date} onChange={e => setDate(e.target.value)} /></label>
            <label>{t.uk}<input type="time" required min="10:00" max={last} step={online ? 1800 : 900}
              value={time} onChange={e => setTime(e.target.value)} /></label>
          </>}
          <label>{t.name}<input name="name" required autoComplete="name" maxLength={80} /></label>
          <label>{t.email}<input name="email" type="email" required autoComplete="email" maxLength={254} /></label>
        </div>
        {!manual && <Challenge onToken={setToken} onError={fail} />}
      </fieldset>}
      <p role="status">{message}</p>
      <button className="sm72-link" disabled={busy || (!manual && !ticket && (!token || !selected))}>
        {busy ? t.loading : manual ? t.draft : ticket ? t.confirm : t.verify}
      </button>
      {ticket && <button type="button" disabled={busy} onClick={reset}>{t.retry}</button>}
    </form>
  );
}

export default function BettMeetings({ t, language = "en" }) {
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
      {kind && <Times language={language} key={kind} kind={kind} t={t} />}
    </section>
  );
}
