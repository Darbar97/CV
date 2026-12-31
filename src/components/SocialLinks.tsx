import { Instagram, Github, Linkedin, ArrowUpRight } from "lucide-react";

const socials = [
  {
    name: "Instagram",
    username: "@_prem_.97",
    url: "https://www.instagram.com/_prem_.97/",
    icon: Instagram,
  },
  {
    name: "GitHub",
    username: "Darbar97",
    url: "https://github.com/Darbar97",
    icon: Github,
  },
  {
    name: "LinkedIn",
    username: "Connect professionally",
    url: "https://www.linkedin.com/qr/AQAMpSxr_wJzpSA7TueeKu2Noc8bBOXVEf-g76qETINvjJrX?trkCode=wallet",
    icon: Linkedin,
  },
];

export default function SocialLinks() {
  return (
    <section
      id="social-links"
      className="py-16 px-6 bg-[#fafaf9] dark:bg-[#09090b] border-t border-zinc-200/80 dark:border-zinc-800 transition-colors scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-3">
          CONNECT WITH ME
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-zinc-950 dark:text-zinc-50 font-heading">
          Let&apos;s Connect
        </h2>

        <p className="text-zinc-600 dark:text-gray-400 mb-10">
          Follow my journey and explore my work.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {socials.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${social.name}`}
                className="group flex items-center gap-4 p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-purple-50 dark:hover:bg-purple-500/10 hover:border-purple-400/70 dark:hover:border-purple-400/50 hover:-translate-y-2 transition-all duration-300 shadow-xs dark:shadow-none"
              >
                <Icon
                  size={30}
                  className="text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform shrink-0"
                />

                <div className="text-left flex-1 min-w-0">
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {social.name}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-gray-400 truncate">
                    {social.username}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-zinc-400 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 shrink-0 transition-colors"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
