import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.04] bg-black/40 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <span className="beacon-pulse h-2 w-2 rounded-full bg-[var(--cosmic-emerald)]" aria-hidden="true" />
              <span
                className="text-sm font-bold text-foreground"
                style={{ letterSpacing: "-0.07em" }}
              >
                HENVALT
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Cosmic-scale edge telemetry infrastructure. Reclaim every failed event before it
              leaves your pipeline.
            </p>
            <a
              href="mailto:support@henvalt.com"
              className="mt-4 inline-block font-mono text-xs text-[var(--cosmic-teal)] transition-colors hover:text-foreground"
            >
              support@henvalt.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol
              title="Legal"
              links={["Terms of Service", "Privacy Policy", "Data Processing"]}
            />
            <FooterCol
              title="Infrastructure"
              links={["Infrastructure Safety", "Status", "Security"]}
            />
            <FooterCol title="Platform" links={["Pipelines", "Console", "Telemetry", "Docs"]} />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.04] pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} HENVALT Systems. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="beacon-pulse h-1.5 w-1.5 rounded-full bg-[var(--cosmic-emerald)]" aria-hidden="true" />
            All systems operational
          </span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  const routes: Record<string, string> = {
    'Terms of Service': '/terms',
    'Privacy Policy': '/privacy',
    Pipelines: '/demo',
    Console: '/console',
  }

  return (
    <div>
      <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-foreground/70">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l}>
            {routes[l] ? (
              <Link href={routes[l]} className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                {l}
              </Link>
            ) : (
              <span className="text-xs text-muted-foreground">{l}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
