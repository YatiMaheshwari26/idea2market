"use client";

import { useState } from "react";
import Link from "next/link";

export default function SubmitIdea() {
  const [form, setForm] = useState({
    title: "",
    category: "",
    problem: "",
    solution: "",
    audience: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !form.title ||
      !form.category ||
      !form.problem ||
      !form.solution ||
      !form.audience
    ) {
      setMessage("Please fill all the fields.");
      return;
    }

    localStorage.setItem("submittedIdea", JSON.stringify(form));

    setMessage("Your idea has been submitted successfully!");

    setForm({
      title: "",
      category: "",
      problem: "",
      solution: "",
      audience: "",
    });
  }

  return (
    <main className="min-h-screen bg-[#080d1b] px-5 py-12 text-white">

      <div className="mx-auto max-w-3xl">

        <Link
          href="/"
          className="text-cyan-400 hover:text-cyan-300"
        >
          ← Back to Home
        </Link>

        <div className="mt-10 text-center">

          <p className="font-semibold uppercase tracking-widest text-cyan-400">
            Share Your Vision
          </p>

          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
            Submit Your Idea
          </h1>

          <p className="mt-4 text-gray-400">
            Tell us about your idea and take the first step
            towards making it a reality.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-12 space-y-7 rounded-3xl border border-white/10 bg-[#111a2d] p-7 md:p-10"
        >

          <div>
            <label className="mb-3 block font-semibold">
              Idea Title *
            </label>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter your idea name"
              className="w-full rounded-xl border border-white/10 bg-[#080d1b] p-4 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-3 block font-semibold">
              Industry / Category *
            </label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b] p-4 text-white outline-none focus:border-cyan-400"
            >
              <option value="">Select a category</option>
              <option value="Technology">Technology</option>
              <option value="Education">Education</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Environment">Environment</option>
              <option value="Agriculture">Agriculture</option>
              <option value="E-commerce">E-commerce</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-3 block font-semibold">
              Problem Statement *
            </label>

            <textarea
              name="problem"
              value={form.problem}
              onChange={handleChange}
              placeholder="What problem are you trying to solve?"
              rows={4}
              className="w-full resize-y rounded-xl border border-white/10 bg-[#080d1b] p-4 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-3 block font-semibold">
              Proposed Solution *
            </label>

            <textarea
              name="solution"
              value={form.solution}
              onChange={handleChange}
              placeholder="How will your idea solve this problem?"
              rows={4}
              className="w-full resize-y rounded-xl border border-white/10 bg-[#080d1b] p-4 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-3 block font-semibold">
              Target Audience *
            </label>

            <input
              name="audience"
              value={form.audience}
              onChange={handleChange}
              placeholder="Who will benefit from your idea?"
              className="w-full rounded-xl border border-white/10 bg-[#080d1b] p-4 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-cyan-400 px-6 py-4 font-bold text-[#080d1b] transition hover:bg-cyan-300"
          >
            Submit Your Idea →
          </button>

          {message && (
            <p
              role="status"
              aria-live="polite"
              className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-center text-cyan-300"
            >
              {message}
            </p>
          )}

        </form>

      </div>

    </main>
  );
}
