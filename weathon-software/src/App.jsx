import React, { useMemo, useState } from 'react';
import { HIGHLIGHTED_AUTHORS, PUBLICATIONS } from './data/publications';
import { PROJECTS, SERVICES, TEAM_MEMBERS } from './data/team';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Publications', href: '#publications' },
  { label: 'Team', href: '#team' },
  { label: 'Projects', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const RESEARCH_AREAS = [
  'Vision-Language Models & Video Understanding',
  'Generative AI & Negative Guidance',
  'AI Alignment, Evaluation & Peer Review',
  'Remote Sensing & Cheminformatics',
];

function ServiceIcon({ name }) {
  if (name === 'cpu') {
    return (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 7h10v10H7V7zm3 3h4v4h-4v-4z" />
      </svg>
    );
  }
  if (name === 'globe') {
    return (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.5 0 4.5-4.03 4.5-9S14.5 3 12 3m0 18c-2.5 0-4.5-4.03-4.5-9S9.5 3 12 3m-8.5 9h17" />
      </svg>
    );
  }
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.75h9A1.5 1.5 0 0118 5.25v13.5a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 016 18.75V5.25a1.5 1.5 0 011.5-1.5zm4.5 13.5h.008v.008H12v-.008z" />
    </svg>
  );
}

function PublicationCard({ pub }) {
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setShowBibtex(true);
    }
  };

  const venueBadgeClass = pub.venueShort.includes('Spotlight')
    ? 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/25'
    : pub.highlight
      ? 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20'
      : 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/15';

  return (
    <article className="group rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-indigo-200 hover:shadow-md hover:shadow-slate-200/60">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${venueBadgeClass}`}>
          {pub.venueShort}
        </span>
        <span className="inline-flex items-center rounded-full bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
          {pub.topic}
        </span>
        <span className="ml-auto text-xs font-mono text-slate-400">{pub.year}</span>
      </div>

      <h3 className="text-base sm:text-lg font-semibold leading-snug text-slate-900 group-hover:text-indigo-700 transition-colors">
        {pub.url ? (
          <a href={pub.url} target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">
            {pub.title}
          </a>
        ) : (
          pub.title
        )}
      </h3>

      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
        {pub.authors.map((author, idx) => {
          const isTeam = HIGHLIGHTED_AUTHORS.has(author);
          return (
            <React.Fragment key={`${pub.id}-${author}`}>
              <span className={isTeam ? 'font-semibold text-slate-900' : undefined}>{author}</span>
              {idx < pub.authors.length - 1 ? ', ' : ''}
            </React.Fragment>
          );
        })}
      </p>

      <p className="mt-1.5 text-xs text-slate-500 italic">{pub.venueFull}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {pub.url && (
          <a
            href={pub.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-600"
          >
            <span>{pub.urlLabel}</span>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-4.5-6h6m0 0v6m0-6L9.75 14.25" />
            </svg>
          </a>
        )}
        <button
          type="button"
          onClick={() => setShowBibtex((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <span>{showBibtex ? 'Hide BibTeX' : 'BibTeX'}</span>
        </button>
        <button
          type="button"
          onClick={handleCopyBibtex}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
        >
          {copied ? 'Copied!' : 'Copy Citation'}
        </button>
      </div>

      {showBibtex && (
        <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-relaxed text-slate-200">
          <code>{pub.bibtex}</code>
        </pre>
      )}
    </article>
  );
}

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const years = useMemo(() => {
    const unique = Array.from(new Set(PUBLICATIONS.map((p) => p.year))).sort((a, b) => b - a);
    return ['All', ...unique];
  }, []);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      if (selectedYear !== 'All' && pub.year !== selectedYear) return false;
      if (selectedType !== 'all' && pub.type !== selectedType) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.venueShort.toLowerCase().includes(q) ||
        pub.venueFull.toLowerCase().includes(q) ||
        pub.topic.toLowerCase().includes(q) ||
        pub.authors.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [selectedYear, selectedType, searchQuery]);

  const peerReviewedCount = useMemo(
    () => PUBLICATIONS.filter((p) => p.type === 'peer-reviewed').length,
    [],
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white shadow-sm">
              W
            </span>
            <span className="text-base font-bold tracking-tight text-slate-900">
              Weathon Software
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: 'url(/bg.webp)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/80 to-slate-950" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-200 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              AI Research Lab &amp; Software Studio
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Advancing Machine Learning &amp; Software Systems
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
              We publish peer-reviewed AI research across computer vision, multimodal models,
              generative AI, and alignment—and build production web, mobile, and ML software.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#publications"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
              >
                Explore Publications
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="#team"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Meet the Team
              </a>
            </div>
          </div>

          {/* Metrics Bar */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-8">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-2xl font-bold text-white">{PUBLICATIONS.length} Papers</p>
              <p className="mt-1 text-sm text-slate-400">
                {peerReviewedCount} peer-reviewed publications &amp; recent preprints (2024–2026)
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-2xl font-bold text-white">CVPR · ICML · ICLR</p>
              <p className="mt-1 text-sm text-slate-400">
                Top-tier AI venues including an ICML Spotlight &amp; MDPI journal
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-2xl font-bold text-white">Research + Engineering</p>
              <p className="mt-1 text-sm text-slate-400">
                Machine learning systems, full-stack web apps, and mobile software
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                About Us
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Where rigorous AI research meets practical software.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <p className="text-base leading-relaxed text-slate-600">
                Weathon Software is a research-driven machine learning and software engineering
                group. Founded by UBC researchers and developers, we bridge academic innovation and
                real-world engineering—conducting open research in computer vision, multimodal AI,
                generative models, and AI alignment while delivering custom web, mobile, and ML
                solutions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {RESEARCH_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-600" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="border-y border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Research Output
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Publications
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Peer-reviewed conference papers, journal articles, position papers, and preprints.
              </p>
            </div>

            <div className="w-full md:w-72">
              <label htmlFor="pub-search" className="sr-only">
                Search publications
              </label>
              <div className="relative">
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
                </svg>
                <input
                  id="pub-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by title, author, venue..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              {years.map((yr) => {
                const active = selectedYear === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
              {[
                { id: 'all', label: `All (${PUBLICATIONS.length})` },
                { id: 'peer-reviewed', label: `Peer-Reviewed (${peerReviewedCount})` },
                {
                  id: 'preprint',
                  label: `Preprints (${PUBLICATIONS.length - peerReviewedCount})`,
                },
              ].map((tab) => {
                const active = selectedType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedType(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Publication List */}
          {filteredPublications.length > 0 ? (
            <div className="space-y-4">
              {filteredPublications.map((pub) => (
                <PublicationCard key={pub.id} pub={pub} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-12 text-center">
              <p className="text-sm text-slate-600">No publications match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedYear('All');
                  setSelectedType('all');
                  setSearchQuery('');
                }}
                className="mt-3 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              People
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Our Team</h2>
            <p className="mt-2 text-sm text-slate-600">
              Researchers and engineers building the next generation of AI systems and software.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {member.roles.map((role) => (
                      <span
                        key={role}
                        className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects / Selected Work Section */}
      <section id="work" className="border-y border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Selected Projects
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Our Work</h2>
            <p className="mt-2 text-sm text-slate-600">
              Applied machine learning tools and full-stack software products built by our team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-6 transition hover:border-indigo-200 hover:bg-white hover:shadow-md hover:shadow-slate-200/50"
              >
                <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
                  {project.tag}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Our Services</h2>
            <p className="mt-2 text-sm text-slate-600">
              End-to-end engineering and consulting from research prototype to deployed product.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 transition hover:border-indigo-200 hover:shadow-md hover:shadow-slate-200/50"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 sm:px-12 sm:py-16 text-white">
            <div className="relative max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Get in Touch
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Interested in collaborating or building together?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300">
                Reach out for research collaborations, machine learning consulting, or custom
                software development.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:email@weasoft.com"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  email@weasoft.com
                </a>
                <a
                  href="https://github.com/weathon"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  github.com/weathon
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Weathon Software. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#publications" className="hover:text-slate-900">
              Publications
            </a>
            <a href="#team" className="hover:text-slate-900">
              Team
            </a>
            <a href="mailto:email@weasoft.com" className="hover:text-slate-900">
              Email
            </a>
            <a
              href="https://github.com/weathon"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
