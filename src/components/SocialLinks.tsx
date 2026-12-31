import { useState, useRef, useEffect } from "react";
import { Instagram, Github, Linkedin, Youtube, ArrowUpRight, RefreshCw } from "lucide-react";
import { SocialLinksSkeleton } from "./skeletons";

const socials = [
  {
    name: "Instagram",
    username: "@_prem_.97",
    url: "https://www.instagram.com/_prem_.97/",
    icon: Instagram,
    floatDelay: "0s",
    glowClass: "from-pink-500/25 via-purple-500/20 to-amber-500/20",
    hoverBorderClass: "hover:border-pink-400/70 dark:hover:border-pink-400/50",
    hoverBgClass: "hover:bg-pink-50/70 dark:hover:bg-pink-500/10",
    iconWrapClass: "bg-pink-500/10 dark:bg-pink-500/15 text-pink-600 dark:text-pink-400 group-hover:bg-pink-500/20",
    arrowClass: "group-hover:text-pink-600 dark:group-hover:text-pink-400",
    ringClass: "focus-visible:ring-pink-500",
  },
  {
    name: "GitHub",
    username: "Darbar97",
    url: "https://github.com/Darbar97",
    icon: Github,
    floatDelay: "0.7s",
    glowClass: "from-purple-500/25 via-indigo-500/20 to-slate-500/20",
    hoverBorderClass: "hover:border-purple-400/70 dark:hover:border-purple-400/50",
    hoverBgClass: "hover:bg-purple-50/70 dark:hover:bg-purple-500/10",
    iconWrapClass: "bg-purple-500/10 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400 group-hover:bg-purple-500/20",
    arrowClass: "group-hover:text-purple-600 dark:group-hover:text-purple-400",
    ringClass: "focus-visible:ring-purple-500",
  },
  {
    name: "LinkedIn",
    username: "prem-parmar-196b3731a",
    url: "https://www.linkedin.com/in/prem-parmar-196b3731a",
    icon: Linkedin,
    floatDelay: "1.4s",
    glowClass: "from-blue-500/25 via-cyan-500/20 to-indigo-500/20",
    hoverBorderClass: "hover:border-blue-400/70 dark:hover:border-blue-400/50",
    hoverBgClass: "hover:bg-blue-50/70 dark:hover:bg-blue-500/10",
    iconWrapClass: "bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 group-hover:bg-blue-500/20",
    arrowClass: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
    ringClass: "focus-visible:ring-blue-500",
  },
  {
    name: "YouTube",
    username: "@prem_16",
    url: "https://youtube.com/@prem_16",
    icon: Youtube,
    floatDelay: "2.1s",
    glowClass: "from-red-500/25 via-rose-500/20 to-orange-500/20",
    hoverBorderClass: "hover:border-red-400/70 dark:hover:border-red-400/50",
    hoverBgClass: "hover:bg-red-50/70 dark:hover:bg-red-500/10",
    iconWrapClass: "bg-red-500/10 dark:bg-red-500/15 text-red-600 dark:text-red-400 group-hover:bg-red-500/20",
    arrowClass: "group-hover:text-red-600 dark:group-hover:text-red-400",
    ringClass: "focus-visible:ring-red-500",
  },
];

interface SocialLinksProps {
  isLoading?: boolean;
}

export default function SocialLinks({ isLoading: parentLoading = false }: SocialLinksProps) {
  const [localLoading, setLocalLoading] = useState(false);
  const fetchTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (fetchTimeoutRef.current !== null) {
        window.clearTimeout(fetchTimeoutRef.current);
      }
    };
  }, []);

  const isLoading = parentLoading || localLoading;

  const handleSimulateFetch = () => {
    setLocalLoading(true);
    if (fetchTimeoutRef.current !== null) {
      window.clearTimeout(fetchTimeoutRef.current);
    }
    fetchTimeoutRef.current = window.setTimeout(() => {
      setLocalLoading(false);
      fetchTimeoutRef.current = null;
    }, 850);
  };

  return (
    <section
      id="social-links"
      aria-labelledby="social-links-heading"
      className="relative overflow-hidden py-20 px-6 bg-[#fafaf9] dark:bg-[#09090b] border-t border-zinc-200/80 dark:border-zinc-800 transition-colors scroll-mt-16 sm:scroll-mt-20"
    >
      {/* Subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center"
      >
        <div className="w-[42rem] h-48 rounded-full bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 blur-3xl opacity-70 dark:opacity-100" />
      </div>

      <div className="relative max-w-6xl mx-auto text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-purple-600 dark:text-purple-400 mb-3">
          Connect With Me
        </p>

        <h2
          id="social-links-heading"
          className="text-3xl md:text-5xl font-bold mb-4 text-zinc-950 dark:text-zinc-50 font-heading tracking-tight"
        >
          Let&apos;s Connect
        </h2>

        <div className="flex items-center justify-center gap-3 mb-12">
          <p className="text-zinc-600 dark:text-gray-400">
            Follow my journey and explore my work.
          </p>
          <button
            type="button"
            onClick={handleSimulateFetch}
            disabled={isLoading}
            className="w-8 h-8 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-200/70 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer shrink-0 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090b]"
            title="Preview skeleton loader"
            aria-label="Preview social links skeleton loader"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-purple-600 dark:text-purple-400" : ""}`} />
          </button>
        </div>

        {isLoading ? (
          <SocialLinksSkeleton count={socials.length} />
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" role="list">
            {socials.map((social) => {
              const Icon = social.icon;

              return (
                <li
                  key={social.name}
                  className="animate-float-slow"
                  style={{ animationDelay: social.floatDelay }}
                >
                  <div className="group relative rounded-2xl">
                    {/* Brand-tuned glow layer on hover */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-1 rounded-[1.25rem] bg-gradient-to-r ${social.glowClass} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100`}
                    />

                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit my ${social.name} profile (${social.username})`}
                      className={`relative flex items-center gap-4 p-5 rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-white/[0.04] backdrop-blur-sm ${social.hoverBgClass} ${social.hoverBorderClass} hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 ease-out shadow-xs dark:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090b] ${social.ringClass}`}
                    >
                      {/* Subtle sheen sweep on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                      />

                      <div
                        className={`relative flex items-center justify-center w-12 h-12 rounded-xl shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 ${social.iconWrapClass}`}
                      >
                        <Icon size={24} aria-hidden="true" />
                      </div>

                      <div className="relative text-left flex-1 min-w-0">
                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 transition-colors">
                          {social.name}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-gray-400 truncate">
                          {social.username}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className={`relative text-zinc-400 dark:text-gray-400 shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${social.arrowClass}`}
                      />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
