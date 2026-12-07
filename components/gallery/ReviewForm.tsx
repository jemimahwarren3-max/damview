"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = { whatsappNumber: string };

export function ReviewForm({ whatsappNumber }: Props) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [review, setReview] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Hi, I would like to leave a review for Damview Resort.",
      "",
      `Name: ${name}`,
      `Rating: ${rating} / 5`,
      `Review: ${review}`,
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
        <label htmlFor="rev-name" className={labelClass}>Your name</label>
        <input
          id="rev-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="rev-rating" className={labelClass}>Rating</label>
        <select
          id="rev-rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className={inputClass + " appearance-none"}
        >
          {["5", "4", "3", "2", "1"].map((r) => (
            <option key={r} value={r}>{r} out of 5</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="rev-text" className={labelClass}>Your review</label>
        <textarea
          id="rev-text"
          rows={5}
          required
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Tell us about your visit"
          className={inputClass + " resize-none"}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-forest py-4 font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-cream transition-colors hover:bg-ink"
      >
        Submit Review via WhatsApp
      </button>
    </form>
  );
}
