
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-[#080F1E] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-2xl font-bold">
          <span className="text-[#C47A45]">Copper</span><span className="text-[#328BFF]">Grid.</span>
        </a>

        <div className="mt-20 grid gap-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#328BFF]">
              Contact CopperGrid IT
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-tight">
              Let's solve your technology problems.
            </h1>

            <p className="mt-6 leading-8 text-slate-400">
              Tell us a little about your business and what you need help
              with. We'll get back to you to discuss the next steps.
            </p>

            <div className="mt-10">
              <p className="text-sm text-slate-400">Email us directly</p>
              <a
                href="mailto:coppergridslc@gmail.com"
                className="mt-2 inline-block text-lg font-semibold text-[#328BFF] hover:text-[#256FD1]"
              >
                CopperGridslc@gmail.com
              </a>
            </div>

            <a
              href="/"
              className="mt-12 inline-block text-sm text-slate-400 hover:text-white"
            >
              ← Back to homepage
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111E33] p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="text-4xl text-[#328BFF]">✓</div>
                <h2 className="mt-5 text-2xl font-bold">
                  Thank you!
                </h2>
                <p className="mt-3 text-slate-400">
                  Your form has been submitted.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-[#328BFF] hover:text-[#256FD1]"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold">Request IT support</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Fill out the form and we'll be in touch.
                </p>

                <form
 action="https://formspree.io/f/xrpkdelo"
  method="POST"
  className="mt-8 space-y-5"
>
                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Your name *
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="John Smith"
                      className="w-full rounded-lg border border-white/10 bg-[#080F1E] px-4 py-3 text-white outline-none focus:border-[#328BFF]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Business name *
                    </label>
                    <input
                      required
                      name="business"
                      type="text"
                      placeholder="Your business"
                      className="w-full rounded-lg border border-white/10 bg-[#080F1E] px-4 py-3 text-white outline-none focus:border-[#328BFF]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Email address *
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="you@business.com"
                      className="w-full rounded-lg border border-white/10 bg-[#080F1E] px-4 py-3 text-white outline-none focus:border-[#328BFF]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Phone number
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="(801) 555-0123"
                      className="w-full rounded-lg border border-white/10 bg-[#080F1E] px-4 py-3 text-white outline-none focus:border-[#328BFF]"
                    />
                  </div>
                    <div>
  <label className="mb-2 block text-sm font-medium text-white">
    Preferred Contact Method
  </label>
  <select
    name="preferred_contact"
    className="w-full rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-white"
  >
    <option value="">Choose one (optional)</option>
    <option value="Email">Email</option>
    <option value="Phone Call">Phone Call</option>
    <option value="Text Message">Text Message</option>
  </select>
</div>
                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      What do you need help with? *
                    </label>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      placeholder="Tell us about your technology issue..."
                      className="w-full rounded-lg border border-white/10 bg-[#080F1E] px-4 py-3 text-white outline-none focus:border-[#328BFF]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 py-4 font-semibold hover:bg-blue-500"
                  >
                    Submit Inquiry
                  </button>

                  <p className="text-center text-xs text-slate-500">
                    Your information will only be used to respond to your inquiry.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
