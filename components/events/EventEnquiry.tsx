"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = {
  eventTypes: readonly string[];
  whatsappNumber: string;
};

export function EventEnquiry({ eventTypes, whatsappNumber }: Props) {
  const [name, setName] = useState("");
  const [eventType, setEventType] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Hi, I would like to enquire about hosting an event at Damview Resort.",
      "",
      `Name: ${name}`,
      eventType ? `Event type: ${eventType}` : "",
      date ? `Date: ${date}` : "",
      guests ? `Guests: ${guests}` : "",
      message ? `Details: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(whatsappNumber, lines), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full border border-ink/15 bg-white px-4 py-3 font-sans text-[15px] text-ink placeholder:text-ink/30 focus:border-ink/40 focus:outline-none";
  const labelClass =
    "mb-1.5 block font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink/40";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="evt-name" className={labelClass}>Your name</label>
        <input
          id="evt-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="evt-type" className={labelClass}>Event type</label>
        <select
          id="evt-type"
          required
          value={eventType}
          onChange={(e) => setEventType(e.target.value)}
          className={inputClass + " appearance-none"}
        >
          <option value="" disabled>Select event type</option>
          {eventTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="evt-date" className={labelClass}>Preferred date</label>
          <input
            id="evt-date"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="evt-guests" className={labelClass}>Guests (approx)</label>
          <input
            id="evt-guests"
            type="number"
            min={1}
            required
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            placeholder="e.g. 50"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="evt-message" className={labelClass}>Tell us more</label>
        <textarea
          id="evt-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Theme, catering needs, anything you would like us to know"
          className={inputClass + " resize-none"}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-forest py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-cream transition-colors hover:bg-ink"
      >
        Send Enquiry via WhatsApp
      </button>
    </form>
  );
}
