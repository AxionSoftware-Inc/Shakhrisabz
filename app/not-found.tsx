import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-background px-5 py-32 text-foreground lg:px-8">
      <div className="container mx-auto max-w-3xl rounded-3xl border border-black/10 bg-white p-10 text-center shadow-[0_35px_80px_-55px_rgba(5,24,43,0.7)]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">404</p>
        <h1 className="mt-4 font-playfair text-4xl text-dark md:text-5xl">Sahifa topilmadi</h1>
        <p className="mt-4 text-sm leading-7 text-dark/72 md:text-base">
          So'ralgan manzil mavjud emas yoki o'zgartirilgan bo'lishi mumkin.
          Quyidagi bo'limlar orqali davom eting.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-secondary"
          >
            Bosh sahifa
          </Link>
          <Link
            href="/places"
            className="rounded-full border border-black/15 px-6 py-3 text-sm font-semibold text-dark hover:bg-black/5"
          >
            Turizm obyektlari
          </Link>
        </div>
      </div>
    </main>
  );
}
