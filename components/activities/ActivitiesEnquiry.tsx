"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = {
  activities: string[];
  whatsappNumber: string;
};

export function ActivitiesEnquiry({ activities, whatsappNumber }: Props) {
  const [name, setName] = useState("");
  const [activity, setActivity] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Hi, I would like to enquire about activities at Damview Resort.",
      "",
      `Name: ${name}`,
      activity ? `Activity: ${activity}` : "",
      `Guests: ${guests}`,
      message ? `Notes: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(whatsappNumber, lines), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full border border-white-soft/20 bg-white-soft/5 px-4 py-3 font-sans text-[15px] text-cream placeholder:text-cream/30 focus:border-cream/50 focus:outline-none";
  const labelClass =
    "mb-1.5 block font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-cream/40";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="act-name" className={labelClass}>Your name</label>
        <input
          id="act-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="act-activity" className={labelClass}>Activity (optional)</label>
        <select
          id="act-activity"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          className={inputClass + " appearance-none"}
        >
          <option value="" className="bg-forest text-cream">Any / not sure yet</option>
          {activities.map((a) => (
            <option key={a} value={a} className="bg-forest text-cream">{a}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="act-guests" className={labelClass}>Number of guests</label>
        <input
          id="act-guests"
          type="number"
          min={1}
          max={50}
          required
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="act-message" className={labelClass}>Notes (optional)</label>
        <textarea
          id="act-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Anything else we should know"
          className={inputClass + " resize-none"}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-cream py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white"
      >
        Send Enquiry via WhatsApp
      </button>
    </form>
  );
}
