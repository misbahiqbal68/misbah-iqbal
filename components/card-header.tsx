export function CardHeader() {
  return (
    <header className="flex flex-col gap-12 bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 md:w-5/12 md:justify-between md:gap-10">
      <div
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-full border border-primary-foreground/40 font-mono text-lg tracking-tight"
      >
        MI
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="text-balance text-5xl font-semibold leading-none tracking-tight sm:text-6xl">
          Misbah
          <br />
          Iqbal
        </h1>
        <p className="text-pretty text-base leading-relaxed text-primary-foreground/85">
          I build practical products that turn complex tasks into clear, useful
          experiences.
        </p>
        <a
          href="https://github.com/misbahiqbal68/misbah-iqbal"
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit text-sm text-primary-foreground underline underline-offset-4 decoration-primary-foreground/50 transition-colors hover:decoration-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
        >
          See this site&apos;s code on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </header>
  )
}
