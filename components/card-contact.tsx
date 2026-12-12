import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'

const links = [
  {
    label: 'Email',
    value: 'misbahiqbal68@gmail.com',
    href: 'mailto:misbahiqbal68@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'misbah-iqbal',
    href: 'https://www.linkedin.com/in/misbah-iqbal-2a9628139',
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'misbahiqbal68',
    href: 'https://github.com/misbahiqbal68',
    icon: GithubIcon,
    external: true,
  },
]

export function CardContact() {
  return (
    <footer className="flex flex-col gap-4 border-t border-border pt-6">
      <div className="flex flex-col gap-1">
        <h2 className="font-mono text-xs uppercase tracking-widest text-primary">
          Get in touch
        </h2>
        <p className="text-pretty text-sm text-muted-foreground">
          Open to conversations about product, AI tools and career tech.
        </p>
      </div>
      <ul className="flex flex-col gap-2">
        {links.map(({ label, value, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="group flex items-center gap-3 rounded-lg px-3 py-2 -mx-3 text-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Icon className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary" />
              <span className="sr-only">{label}: </span>
              <span className="break-all font-mono text-sm">{value}</span>
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
