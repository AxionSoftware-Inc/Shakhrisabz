import Image from "next/image";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  image: string;
  eyebrow?: string;
}

export default function PageHeader({
  title,
  subtitle,
  image,
  eyebrow,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-36 md:pb-24 md:pt-44">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      <div className="page-header-overlay absolute inset-0" />
      <div className="hero-glow-left" />
      <div className="hero-glow-right" />

      <div className="container relative z-10 mx-auto px-5 lg:px-8">
        {eyebrow ? (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold/90">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-4xl font-playfair text-4xl font-semibold leading-tight text-white md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-white/88 md:text-xl">
          {subtitle}
        </p>
      </div>

      <div className="page-header-fade absolute inset-x-0 bottom-0 h-10" />
    </section>
  );
}
