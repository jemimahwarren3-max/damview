"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const CATEGORIES = [
  { value: "accommodation", label: "Accommodation / Lodges" },
  { value: "events", label: "Events & Functions" },
  { value: "activities", label: "Activities (Quad Bikes, Boats, etc.)" },
  { value: "gym", label: "Gym & Fitness" },
  { value: "restaurant", label: "Food & Bar" },
  { value: "general", label: "General Enquiry" },
] as const;

type Category = (typeof CATEGORIES)[number]["value"];

const INTROS: Record<Category, string> = {
  accommodation: "Hi, I would like to enquire about accommodation / lodges at Damview Resort.",
  events: "Hi, I would like to enquire about hosting an event at Damview Resort.",
  activities: "Hi, I would like to enquire about activities at Damview Resort.",
  gym: "Hi, I would like to enquire about the gym and fitness memberships at Damview Resort.",
  restaurant: "Hi, I would like to enquire about the restaurant and bar at Damview Resort.",
  general: "Hi, I have a general enquiry for Damview Resort.",
};

type Props = { whatsappNumber: string };

export function GeneralEnquiry({ whatsappNumber }: Props) {
  const [category, setCategory] = useState<Category | "">("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const intro = INTROS[(category as Category) || "general"];
    const lines = [
      intro,
      "",
      `Name: ${name}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(whatsappNumber, lines), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full border border-ink/15 bg-white-soft px-4 py-3 font-sans text-[15px] text-ink placeholder:text-ink/30 focus:border-ink/40 focus:outline-none";
  const labelClass =
    "mb-1.5 block font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink/40";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="enq-category" className={labelClass}>
          What is your enquiry about?
        </label>
        <select
          id="enq-category"
          required
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className={inputClass + " appearance-none"}
        >
          <option value="" disabled>
            Select a topic
          </option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enq-name" className={labelClass}>
          Your name
        </label>
        <input
          id="enq-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="enq-message" className={labelClass}>
          Your message
        </label>
        <textarea
          id="enq-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us more about what you need"
          className={inputClass + " resize-none"}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-forest py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-cream transition-colors hover:bg-ink"
      >
        Send on WhatsApp
      </button>
    </form>
  );
}
