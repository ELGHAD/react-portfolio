import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Avatar from "./components/Avatar.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import { PROJECTS } from "./data/projects.js"; // <-- named import

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email.";
    if (form.message.trim().length < 10)
      e.message = "Message should be at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSubmitted(false);
    try {
      await new Promise((r) => setTimeout(r, 900));
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    el && el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen">
      <Header onNav={scrollTo} />

      <section
        id="home"
        className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 pt-36 pb-24"
      >
        <Avatar />
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Hamza ELRHADIOUINI
          </h1>
          <p className="mt-3 max-w-2xl text-neutral-300">
            Software Engineering Student · Full-Stack Developer · Cloud-curious.
            I build clean, scalable web apps and love shipping ideas that help
            people.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => scrollTo("projects")}
            className="rounded-xl bg-neutral-100 px-5 py-3 text-neutral-900 font-medium shadow hover:shadow-md"
          >
            See Projects
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="rounded-xl border border-neutral-700 px-5 py-3 hover:bg-neutral-800"
          >
            Contact Me
          </button>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-6 text-2xl font-semibold">About</h2>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 md:p-8">
          <p className="text-neutral-300 leading-relaxed">
            I’m a versatile full-stack developer comfortable across React,
            Java/Spring, PHP/Laravel, and Python/Django. I enjoy clean UI,
            thoughtful architecture, and DevOps basics. Outside of code, you’ll
            likely find me with rap beats in my headphones, sketching product
            ideas, or iterating on performance tweaks.
          </p>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-6 text-2xl font-semibold">Projects</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 pb-28 pt-12">
        <h2 className="mb-6 text-2xl font-semibold">Contact Me</h2>
        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 md:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-neutral-300">
                Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 outline-none focus:ring-2 focus:ring-neutral-500"
                placeholder="Your full name"
                autoComplete="name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-400">{errors.name}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-sm text-neutral-300">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 outline-none focus:ring-2 focus:ring-neutral-500"
                placeholder="you@example.com"
                autoComplete="email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
              )}
            </div>
          </div>
          <div className="mt-4">
            <label className="mb-1 block text-sm text-neutral-300">
              Message
            </label>
            <textarea
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 outline-none focus:ring-2 focus:ring-neutral-500"
              placeholder="Tell me about your project or say hello…"
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-400">{errors.message}</p>
            )}
          </div>
          <div className="mt-6 flex items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-neutral-100 px-5 py-3 text-neutral-900 disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send Message"}
            </button>
            {submitted && (
              <span className="text-sm text-emerald-300">
                Thanks! I’ll get back to you soon.
              </span>
            )}
          </div>
        </form>
      </section>

      <footer className="border-t border-neutral-900/60 py-8 text-center text-sm text-neutral-400">
        <nav className="mb-3 flex items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("home")}
            className="hover:text-neutral-200"
          >
            Home
          </button>
          <button
            onClick={() => scrollTo("about")}
            className="hover:text-neutral-200"
          >
            About
          </button>
          <button
            onClick={() => scrollTo("projects")}
            className="hover:text-neutral-200"
          >
            Projects
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="hover:text-neutral-200"
          >
            Contact
          </button>
        </nav>
        <p>© {new Date().getFullYear()} Hamza ELRHADIOUINI</p>
      </footer>
    </div>
  );
}
