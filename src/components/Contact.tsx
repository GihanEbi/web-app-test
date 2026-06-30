"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
    newsletter: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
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
    <section id="contact" className="py-24 px-6 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <div className="lg:pt-4">
            <p className="text-[#b8986a] text-xs font-semibold tracking-widest uppercase mb-4">
              Contact Us
            </p>
            <h2 className="text-stone-900 text-3xl sm:text-4xl font-light leading-tight mb-5">
              Let&apos;s <span className="font-semibold">Talk</span>
            </h2>
            <p className="text-stone-600 text-base leading-relaxed mb-10">
              Whether you&apos;re looking to buy, invest, or simply want more
              information about our properties — our team is here to help.
              Reach out and we&apos;ll get back to you within one business day.
            </p>

            {/* Contact details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-stone-900 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#b8986a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-stone-900 font-medium text-sm">Phone</p>
                  <p className="text-stone-500 text-sm mt-0.5">+1 (555) 123-4567</p>
                  <p className="text-stone-500 text-sm">Mon–Fri, 9am–6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-stone-900 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#b8986a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-stone-900 font-medium text-sm">Email</p>
                  <p className="text-stone-500 text-sm mt-0.5">info@oaklanerealestate.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-stone-900 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[#b8986a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-stone-900 font-medium text-sm">Office</p>
                  <p className="text-stone-500 text-sm mt-0.5">12 Harbor Promenade</p>
                  <p className="text-stone-500 text-sm">Paphos, Cyprus 8042</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-white rounded-sm p-8 shadow-sm">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-stone-900 font-semibold text-xl mb-2">
                  Message Sent!
                </h3>
                <p className="text-stone-500 text-sm max-w-sm">
                  Thank you for reaching out. A member of our team will contact
                  you within one business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-[#b8986a] hover:text-[#9a7d55] font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:border-stone-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:border-stone-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:border-stone-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                      Interest
                    </label>
                    <select
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm text-stone-800 focus:border-stone-400 transition-colors bg-white"
                    >
                      <option value="">Select…</option>
                      <option>Buying a property</option>
                      <option>Investment advisory</option>
                      <option>Property management</option>
                      <option>Golden Visa program</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Tell us about your property needs…"
                    className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm text-stone-800 placeholder-stone-400 focus:border-stone-400 transition-colors resize-none"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="newsletter"
                    id="newsletter"
                    checked={form.newsletter}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 accent-stone-800 cursor-pointer"
                  />
                  <label htmlFor="newsletter" className="text-stone-500 text-sm cursor-pointer">
                    I&apos;d like to receive updates about new properties and market
                    insights.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-stone-900 text-white text-sm font-medium rounded-sm hover:bg-stone-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
