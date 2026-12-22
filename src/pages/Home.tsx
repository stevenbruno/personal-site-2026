import { useState, useEffect } from "react";

type ProjectImage = { src: string; style?: React.CSSProperties };

type Entry = {
  id: number;
  title: string;
  description: React.ReactNode | React.ReactNode[];
  date: number;
  images: ProjectImage[];
  columns?: number;
  hidden?: boolean;
  shadow?: boolean;
  link?: string;
};

const projects: Entry[] = [
  {
    id: 8,
    title: "Spotify Search Experience",
    date: 2026,
    description: [
      "In 2025 and 2026, I led design for the Search product area on the Spotify mobile app. In this role, I oversaw and designed the distribution of each new content vertical that Spotify made available to users, from mixed playlists, to audiobooks, to music videos, to podcast videos, and everything in between.",
      "In this work, the team and I balanced business goals across distribution, retrieval, engagement, education, and discovery.",
      "I also rebuilt the Search design system and core flows in code, so any designer on the team could prototype and iterate on the UX directly with AI coding agents.",
    ],
    images: [{ src: "/images/Distribution.png" }],
  },
  {
    id: 9,
    shadow: true,
    title: "Spotify Agent Earcons",
    date: 2026,
    description: [
      "I leveraged my background in music production to compose earcons (audio cues) for the Spotify agent in the consumer mobile app. I created sounds for microphone activation and deactivation, mute and unmute, and agent thinking states.",
      "I synthesized the sounds from scratch using Ableton and Arturia Pigments.",
      "I also created a tool for internal stakeholders to preview and review the alternative sounds that I created.",
    ],
    images: [{ src: "/images/earcons.png" }],
  },
  {
    id: 10,
    shadow: true,
    title: "Spotify Playlist Cover Art Generator",
    date: 2026,
    description: "I created an internal tool to create infinite variations of curated artwork themes for a new playlist type on Spotify.",
    images: [{ src: "/images/artwork-generator.png" }],
  },
  {
    id: 1,
    shadow: true,
    title: "Spotify Smart Search Filters",
    date: 2026,
    description: [
      "In the years leading up to 2026, Spotify invested heavily in expanding it's content offerings. It grew from an app focused on music into an app offering podcasts, audiobooks, music videos, courses, concert tickets, and even fitness videos. I was tasked with designing a search experience that enabled users to find their target content and perhaps discover new content along the way.",
      "In this code-first design project, I used Claude Code to define a new advanced filtering tool for Spotify Search. As of May 2026, this project is undergoing active testing.",
    ],
    images: [
      { src: "/images/filters-newer-1.png", style: { marginBottom: "8px" } },
      { src: "/images/filters-newer-2.png" },
    ],
  },
  {
    id: 2,
    title: "Spotify Agentic Search",
    date: 2026,
    hidden: true,
    description: [
      "I co-lead the design of the future of agentic search within Spotify.",
      "This is a confidential project. A case study can be made available upon request.",
    ],
    images: [{ src: "/images/agentic-search-newer-1.png" }],
  },
  {
    id: 3,
    shadow: true,
    title: "Spotify Agent Conversation Analysis",
    date: 2026,
    description: [
      "I led the design of an internal tool that allows Spotify teammates to better understand why and how external users converse with the new Spotify conversational DJ.",
      "In this project, I designed and developed a message classification system, various analysis visualizations, and an llm-powered chatbot that enabled internal users to ask questions of the data.",    ],
    images: [{ src: "/images/convo-analysis-newer-1.png" }],
  },
  {
    id: 4,
    title: "Spotify Track Deduplication",
    date: 2026,
    description: [
      "I led the design of a feature in the Spotify mobile app that aims to declutter search results by deduplicating similar recordings of a single song.",
      "I also led multiple rounds of user research to inform the designs.",
    ],
    images: [{ src: "/images/deduplication-1.jpg" }],
  },
  {
    id: 5,
    title: "Spotify x Motorola Razr Cover Screen",
    date: 2024,
    description: [
      "In 2024, Motorola planned to launch a larger Motorola Razr device. With that release, Spotify and Motorola partnered to deliver a new Spotify experience for the cover screen (the screen you see while the phone is folded closed).",
      "In this project, I led the design of the new UI that brought a new layout and new Spotify features to the cover screen like DJ mode and a new queue.",
    ],
    images: [{ src: "/images/razr-1.jpg" }],
  },
  {
    id: 6,
    title: "MyToast Mobile App",
    date: 2022,
    description: [
      "I was the lead designer for the first version of Toast's first mobile app for iOS and Android called MyToast. The app enabled restaurant employees to get access to their paychecks earlier than normal. As the first designer, I designed onboarding flows, withdrawal flows, paycheck visualizations, settings, legal disclaimers, and even app store marketing assets.",
      "Today, the app has 4.8 stars on the Apple App Store.",
    ],
    images: [
      { src: "/images/mytoast-1.jpg", style: { clipPath: "inset(0 0 2px 0)", marginBottom: "8px" } },
      { src: "/images/mytoast-2.jpg" },
    ],
  },
  {
    id: 7,
    shadow: true,
    title: "Toast Payroll Process Redesign",
    date: 2022,
    description: "In 2021, Toast wanted to redesign their software tool for restaurant payroll management. This was a flagship feature upon which an entire line of Toast business was built. But for users, the feature was confusing, time-consuming, and easy to mess up. I co-led a redesign that made the payroll process more streamlined and led to significant user time savings.",
    images: [{ src: "/images/payroll-newer-1.png" }],
  },
];

const games: Entry[] = [
  {
    id: 1,
    title: "Jungle Rumblers",
    date: 2026,
    link: "https://junglerumblers.com",
    description: [
      <>
        A top-down arena game starring animal rumblers, built with JavaScript, three.js, Rive, Blender, and{" "}
        <a href="https://vitejs.dev/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-900 dark:hover:text-white transition-colors duration-150">Vite</a>.
        Online multiplayer hosted on AWS.
      </>,
      <>
        Play at{" "}
        <a href="https://junglerumblers.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-900 dark:hover:text-white transition-colors duration-150">junglerumblers.com</a>
      </>,
    ],
    images: [{ src: "/images/jungle-rumblers-1.png" }],
  },
];

type View = "projects" | "about" | "games";

function ExternalLinkIcon({ size }: { size: number }) {
  return (
    <svg
      aria-hidden="true"
      className="relative top-px shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 554 554"
      fill="none"
      stroke="currentColor"
      strokeWidth="52"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M225 26H69a43 43 0 0 0-43 43v416a43 43 0 0 0 43 43h416a43 43 0 0 0 43-43V328" />
      <path d="M355 26h173v173" />
      <path d="m225 328 303-302" />
    </svg>
  );
}

export default function Home() {
  const [view, setView] = useState<View>("projects");
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [aboutImgLoaded, setAboutImgLoaded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightboxSrc(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("lightbox-open", !!lightboxSrc);
  }, [lightboxSrc]);

  const navItemClass = (active: boolean) =>
    active
      ? "font-semibold text-xl text-[#E8735A] dark:text-[#E8729A] text-right transition-colors duration-150"
      : "font-semibold text-xl text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white text-right transition-colors duration-150";

  const tabItemClass = (active: boolean) =>
    active
      ? "font-semibold text-sm text-[#E8735A] dark:text-[#E8729A] pb-3 border-b-2 border-[#E8735A] dark:border-[#E8729A] transition-colors duration-150"
      : "font-semibold text-sm text-gray-400 dark:text-gray-500 pb-3 border-b-2 border-transparent hover:text-gray-900 dark:hover:text-white transition-colors duration-150";

  const openImage = (entry: Entry, src: string) => {
    if (entry.link) window.open(entry.link, "_blank", "noopener,noreferrer");
    else setLightboxSrc(src);
  };

  const renderEntries = (entries: Entry[]) =>
    entries.filter((project) => !project.hidden).map((project) => (
          <section key={project.id} className="border-t border-gray-200 dark:border-gray-800">
            <div className="max-w-[1400px] mx-auto px-8 py-24">
              <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start">
                {/* Left: title + description — sticky on desktop */}
                <div className="shrink-0 md:w-1/3 md:sticky md:top-16">
                  <h2 className="font-bold text-sm mb-3">
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8735A] dark:hover:text-[#E8729A] transition-colors duration-150">{project.title}</a>
                    ) : project.title}
                  </h2>
                  {Array.isArray(project.description) ? (
                    <div className="flex flex-col gap-3">
                      {project.description.map((para, i) => (
                        <p key={i} className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{project.description}</p>
                  )}
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">{project.date}</p>
                </div>

                {/* Right: images */}
                <div className="flex-1 flex flex-col gap-4">
                  {project.columns === 2 ? (
                    (() => {
                      const chunks: ProjectImage[][] = [];
                      for (let i = 0; i < project.images.length; i += 2) chunks.push(project.images.slice(i, i + 2));
                      return chunks.map((chunk, ci) => (
                        <div key={ci} className="flex flex-row gap-4">
                          {chunk.map((img, ii) => (
                            <img key={ii} src={img.src} alt="" className="flex-1 min-w-0 w-0 h-auto cursor-pointer" style={img.style} onClick={() => openImage(project, img.src)} />
                          ))}
                        </div>
                      ));
                    })()
                  ) : (
                    project.images.map((img, i) => (
                      <img key={i} src={img.src} alt={project.link ? project.title : ""} className={`w-full h-auto cursor-pointer${project.shadow ? " [filter:drop-shadow(0_2px_6px_rgba(0,0,0,0.18))_drop-shadow(0_14px_28px_rgba(0,0,0,0.22))]" : ""}`} style={img.style} onClick={() => openImage(project, img.src)} />
                    ))
                  )}
                </div>
              </div>
            </div>
          </section>
    ));

  return (
    <div className="bg-white dark:bg-transparent min-h-screen">

      {/* Mobile tab bar — visible on small screens only */}
      <nav className="md:hidden flex px-6 pt-6">
        <div className="flex gap-6">
          <button onClick={() => setView("projects")} className={tabItemClass(view === "projects")}>
            Projects
          </button>
          <button onClick={() => setView("about")} className={tabItemClass(view === "about")}>
            About
          </button>
          <a href="https://soundcloud.com/sbruno636" target="_blank" rel="noopener noreferrer" className={`${tabItemClass(false)} inline-flex items-center gap-1`}>
            <ExternalLinkIcon size={11} />
            Music
          </a>
          <button onClick={() => setView("games")} className={tabItemClass(view === "games")}>
            Games
          </button>
        </div>
      </nav>

      {/* Intro section — bio left, nav right */}
      <section className="max-w-[1400px] mx-auto px-8 pt-48 pb-48">
        <div className="flex items-start gap-16">
          {view === "projects" && (
            <p className="text-lg leading-relaxed text-gray-900 dark:text-white max-w-[500px] mr-auto">
              I'm Steven, a product designer with {new Date().getFullYear() - 2018} years of experience designing
              desktop and mobile apps. Most recently I helped to design the Spotify
              consumer desktop and mobile apps. Before that, I designed restaurant
              software at Toast.
            </p>
          )}
          {view === "games" && (
            <p className="text-lg leading-relaxed text-gray-900 dark:text-white max-w-[500px] mr-auto">
              In my spare time, I also like to create video games. Here's what I've been working on recently.
            </p>
          )}
          {view === "about" && (
            <div className="flex flex-col gap-5 text-gray-600 dark:text-gray-400 leading-relaxed max-w-[674px] mr-auto text-lg">
              <p>Hey, I'm Steven. I'm a digital product designer living in Brooklyn.</p>
              <p>I grew up in Los Angeles and then moved to Chicago to study Civil Engineering. At the time, I planned on pursuing a career in Architecture. Along the way, I discovered my passion for digital product design, and I've pursued this career ever since.</p>
              <p>After graduating college, I spent a few years working at Toast where I designed software for restaurant managers and employees.</p>
              <p>In 2022, I moved to New York and started working at Spotify. There, I helped to design the consumer desktop and mobile apps, along with various partner integrations.</p>
              <p>Outside of work, I love to make music, play soccer, and surf.</p>
              <p>I built this site with Claude Code, React, Typescript, and TailwindCSS.</p>
              <a href="https://www.linkedin.com/in/stevenjbruno/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:opacity-70 transition-opacity duration-150">LinkedIn</a>
              <img
                ref={(node) => { if (node?.complete) setAboutImgLoaded(true); }}
                src="/images/newportnew.jpg"
                alt="Steven Bruno"
                width={3406}
                height={3716}
                onLoad={() => setAboutImgLoaded(true)}
                className={`w-64 aspect-[3406/3716] rounded-sm mt-3 bg-gray-100 dark:bg-gray-800 transition-opacity duration-500 ${aboutImgLoaded ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          )}

          {/* Desktop vertical nav — hidden on mobile */}
          <nav className="hidden md:flex flex-col gap-1 shrink-0 text-right ml-auto">
            <button onClick={() => setView("projects")} className={navItemClass(view === "projects")}>
              Projects
            </button>
            <button onClick={() => setView("about")} className={navItemClass(view === "about")}>
              About
            </button>
            <a href="https://soundcloud.com/sbruno636" target="_blank" rel="noopener noreferrer" className={`${navItemClass(false)} inline-flex items-center justify-end gap-1`}>
              <ExternalLinkIcon size={14} />
              Music
            </a>
            <button onClick={() => setView("games")} className={navItemClass(view === "games")}>
              Games
            </button>
          </nav>
        </div>
      </section>

      {/* Content area — project-style lists for projects and games */}
      {view === "projects" && renderEntries(projects)}
      {view === "games" && renderEntries(games)}

      {/* Back to top — project-style lists only */}
      {view !== "about" && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className={`fixed bottom-6 right-8 z-50 flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full bg-gray-500 dark:bg-gray-200 text-white dark:text-gray-900 border border-gray-500/60 dark:border-gray-200/60 hover:bg-gray-600 dark:hover:bg-gray-100 shadow-md transition-all duration-300 ${
            scrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
          Back to top
        </button>
      )}

      {/* Lightbox overlay */}
      {lightboxSrc && (
        <>
          <div className="fixed inset-0 z-50 bg-black" onClick={() => setLightboxSrc(null)} />
          <div className="fixed inset-0 z-[51] flex items-center justify-center p-8 pointer-events-none">
            <img
              src={lightboxSrc}
              alt=""
              className="max-w-full max-h-full object-contain pointer-events-auto"
              onClick={() => setLightboxSrc(null)}
            />
          </div>
          <button
            className="fixed top-6 right-6 z-[51] text-white/70 hover:text-white transition-colors text-3xl leading-none"
            onClick={() => setLightboxSrc(null)}
          >
            ✕
          </button>
        </>
      )}
    </div>
  );
}
