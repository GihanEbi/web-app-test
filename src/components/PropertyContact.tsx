"use client";

import { useState } from "react";

type Props = { propertyName: string };

export default function PropertyContact({ propertyName }: Props) {
  const [form, setForm] = useState({ name: "", email: "", message: "", vip: false });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white border border-stone-100 rounded-sm p-6 shadow-sm">
      <h3 className="text-stone-900 font-semibold text-base mb-4">
        Interested?
      </h3>

      {submitted ? (
        <div className="text-center py-6">
          <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <p className="text-stone-900 font-medium text-sm mb-1">Message sent!</p>
          <p className="text-stone-500 text-xs">We&apos;ll be in touch within one business day.</p>
          <button onClick={() => setSubmitted(false)} className="mt-4 text-xs text-[#b8986a] hover:text-[#9a7d55]">
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="hidden" value={propertyName} />
          <div>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your name"
              className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm text-stone-800 placeholder-stone-400 focus:border-stone-400 transition-colors"
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Email address"
              className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm text-stone-800 placeholder-stone-400 focus:border-stone-400 transition-colors"
            />
          </div>
          <div>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={3}
              placeholder={`I'm interested in ${propertyName}…`}
              className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm text-stone-800 placeholder-stone-400 focus:border-stone-400 transition-colors resize-none"
            />
          </div>
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              name="vip"
              id="vip"
              checked={form.vip}
              onChange={handleChange}
              className="mt-0.5 w-3.5 h-3.5 accent-stone-800 cursor-pointer"
            />
            <label htmlFor="vip" className="text-stone-500 text-xs cursor-pointer leading-relaxed">
              Join VIP list for early access &amp; exclusive updates
            </label>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-stone-900 text-white text-sm font-medium rounded-sm hover:bg-stone-700 transition-colors"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
}
