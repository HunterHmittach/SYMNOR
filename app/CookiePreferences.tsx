"use client";

import { Analytics } from "@vercel/analytics/react";
import { useRef, useState, useSyncExternalStore } from "react";
import styles from "./CookiePreferences.module.css";

type Choice = "essential" | "analytics";
const key = "symnor:cookie-preferences:v1";
const changed = "symnor:cookie-preferences-changed";
let temporaryChoice: Choice | null = null;

function readChoice(): Choice | null {
  if (temporaryChoice) return temporaryChoice;
  try {
    const value = window.localStorage.getItem(key);
    return value === "essential" || value === "analytics" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(update: () => void) {
  function sync(event: StorageEvent) {
    if (event.key === key || event.key === null) {
      temporaryChoice = null;
      update();
    }
  }
  window.addEventListener("storage", sync);
  window.addEventListener(changed, update);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener(changed, update);
  };
}

export default function CookiePreferences() {
  const choice = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const [editing, setEditing] = useState(false);
  const settings = useRef<HTMLButtonElement>(null);
  const firstOption = useRef<HTMLButtonElement>(null);

  function save(value: Choice) {
    try {
      window.localStorage.setItem(key, value);
      temporaryChoice = null;
    } catch {
      temporaryChoice = value;
    }
    window.dispatchEvent(new Event(changed));
    setEditing(false);
    if (editing) settings.current?.focus();
  }

  return <>
    <div className={styles.bar}>
      <button ref={settings} type="button" aria-expanded={editing || choice === null}
        onClick={() => { setEditing(true); requestAnimationFrame(() => firstOption.current?.focus()); }}>
        Cookie settings
      </button>
    </div>
    {(choice === null || editing) && <section className={styles.panel} aria-labelledby="cookie-heading">
      <h2 id="cookie-heading">Your privacy choices</h2>
      <p>We use browser storage for features like your bag and sign-in. May we also use Vercel Web Analytics to understand which pages people visit?</p>
      {editing && choice && <p>Current setting: {choice === "analytics" ? "analytics allowed" : "essential only"}.</p>}
      <div className={styles.actions}>
        <button ref={firstOption} type="button" onClick={() => save("essential")}>Essential only</button>
        <button type="button" onClick={() => save("analytics")}>Allow analytics</button>
      </div>
    </section>}
    {choice === "analytics" && <Analytics beforeSend={event => readChoice() === "analytics" ? event : null} />}
  </>;
}
