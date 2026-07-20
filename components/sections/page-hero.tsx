// Simple banner reused at the top of every inner page (Services, About,
// FAQ, Contact) so those pages share a consistent look with the homepage.
export function PageHero({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <section className="border-b bg-accent/40">
      <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  )
}
