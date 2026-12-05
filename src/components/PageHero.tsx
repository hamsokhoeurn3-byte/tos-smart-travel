export default function PageHero({ title, text }: { title: string; text?: string }) {
  return (
    <section className="bg-navy text-white">
      <div className="wrap py-14 md:py-16">
        <h1 className="max-w-3xl font-display text-3xl font-bold !text-white md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-white/80">{text}</p>}
      </div>
    </section>
  );
}
