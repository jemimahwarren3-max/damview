"use client";

import { useState } from "react";
import type { RoomBlock } from "@/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = {
  blocks: RoomBlock[];
  whatsappNumber: string;
};

export function AccommodationEnquiry({ blocks, whatsappNumber }: Props) {
  const [name, setName] = useState("");
  const [blockId, setBlockId] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const selectedBlock = blocks.find((b) => b.id === blockId);
    const lines = [
      "Hi, I would like to enquire about accommodation at Damview Resort.",
      "",
      `Name: ${name}`,
      selectedBlock ? `Room type: ${selectedBlock.name} (${selectedBlock.displayName})` : "",
      checkIn ? `Check-in date: ${checkIn}` : "",
      `Guests: ${guests}`,
      message ? `Notes: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(whatsappNumber, lines), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full border border-white-soft/20 bg-white-soft/5 px-4 py-3 font-sans text-[15px] text-cream placeholder:text-cream/30 focus:border-cream/50 focus:outline-none";
  const labelClass = "mb-1.5 block font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-cream/40";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="accom-name" className={labelClass}>Your name</label>
        <input
          id="accom-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="accom-block" className={labelClass}>Room type</label>
        <select
          id="accom-block"
          required
          value={blockId}
          onChange={(e) => setBlockId(e.target.value)}
          className={inputClass + " appearance-none"}
        >
          <option value="" disabled>Select a block</option>
          {blocks.map((b) => (
            <option key={b.id} value={b.id} className="bg-forest text-cream">
              {b.name} — {b.displayName} (${b.ratePerStay} / 12hr)
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="accom-checkin" className={labelClass}>Check-in date</label>
          <input
            id="accom-checkin"
            type="date"
            required
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="accom-guests" className={labelClass}>Guests</label>
          <input
            id="accom-guests"
            type="number"
            min={1}
            max={10}
            required
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="accom-message" className={labelClass}>Notes (optional)</label>
        <textarea
          id="accom-message"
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
