import { CardAbout } from '@/components/card-about'
import { CardContact } from '@/components/card-contact'
import { CardHeader } from '@/components/card-header'

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-8 sm:py-12">
      <article className="flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm md:flex-row">
        <CardHeader />
        <div className="flex flex-1 flex-col gap-8 px-6 py-8 sm:px-10 sm:py-12">
          <CardAbout />
          <CardContact />
        </div>
      </article>
    </main>
  )
}
