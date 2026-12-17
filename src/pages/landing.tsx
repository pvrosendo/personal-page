import { Link, useParams } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { copy, getLocale } from '@/lib/i18n'
import { site } from '@/lib/site'

export function LandingPage() {
  const { locale: value } = useParams({ from: '/$locale/' })
  const locale = getLocale(value)
  const text = copy[locale]
  const param = locale === 'en' ? 'en' : 'pt-br'
  return (
    <section className="page-enter flex min-h-0 flex-1 items-center justify-center px-6 py-8 md:px-8 md:py-10">
      <div className="mx-auto w-full max-w-4xl text-center">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground md:mb-6">
          {text.engineer}
        </p>
        <h1 className="mx-auto font-display text-[clamp(3.25rem,10vw,8.5rem)] font-semibold leading-[0.84] tracking-[-0.09em]">
          Paulo Vitor
          <br />
          <span className="text-muted-foreground/70">Rosendo</span>
        </h1>
        <p className="mx-auto mt-8 max-w-lg text-balance text-base leading-relaxed text-muted-foreground md:mt-9 md:text-lg">
          {text.tagline}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:mt-9">
          <Button asChild>
            {locale === 'en' ? (
              <Link to="/$locale/projects" params={{ locale: 'en' }}>
                {text.viewProjects}
                <ArrowUpRight size={16} />
              </Link>
            ) : (
              <Link to="/$locale/projetos" params={{ locale: param }}>
                {text.viewProjects}
                <ArrowUpRight size={16} />
              </Link>
            )}
          </Button>
          <Button variant="outline" asChild>
            {locale === 'en' ? (
              <Link to="/$locale/about" params={{ locale: 'en' }}>
                {text.readAbout}
              </Link>
            ) : (
              <Link to="/$locale/sobre" params={{ locale: param }}>
                {text.readAbout}
              </Link>
            )}
          </Button>
        </div>
        <a
          href={site.blog}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-witcher md:mt-6"
        >
          {text.visitBlog}
          <ArrowUpRight size={13} />
        </a>
      </div>
    </section>
  )
}
