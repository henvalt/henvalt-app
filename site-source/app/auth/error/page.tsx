import Link from 'next/link'

export default function AuthErrorPage() {
  return <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground"><div className="max-w-md text-center"><p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">HENVALT // AUTH ERROR</p><h1 className="mt-4 text-3xl font-semibold">Authentication could not be completed.</h1><p className="mt-3 text-sm text-muted-foreground">The link may have expired. Request a new sign-in link and try again.</p><Link className="mt-8 inline-flex rounded-lg bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-wider text-background" href="/login">Return to access</Link></div></main>
}
