import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { contact } from "@/data/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Aloqa",
  pathname: "/contact",
  description:
    "Shahrisabz turizm va infratuzilma bo'yicha bog'lanish manzillari, telefonlar va ish vaqti.",
});

export const revalidate = 3600;

export default function ContactPage() {
  const mailSubject = encodeURIComponent("Shahrisabz turizm bo'yicha murojaat");

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHeader
        title="Aloqa va murojaat"
        subtitle="Sayohat rejalashtirish, mehmonxona yo'nalishi yoki loyiha bo'yicha savollar uchun biz bilan bog'laning."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2200&auto=format&fit=crop"
        eyebrow="Bog'lanish"
      />

      <section className="section-wrap">
        <div className="container mx-auto grid gap-8 px-5 lg:grid-cols-5 lg:px-8">
          <article className="rounded-3xl border border-black/10 bg-white p-8 lg:col-span-3">
            <h2 className="font-playfair text-3xl text-dark">Bog'lanish ma'lumotlari</h2>
            <p className="mt-3 text-sm leading-7 text-dark/72">
              Turistik yo'nalishlar, transport va joylashuv masalalarida tezkor
              javob olish uchun quyidagi kanallardan foydalaning.
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-black/10 bg-[#f7f3ed] p-4">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/70">Manzil</p>
                  <p className="mt-1 text-sm leading-6 text-dark/75">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-black/10 bg-[#f7f3ed] p-4">
                <Phone className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/70">Telefon</p>
                  <div className="mt-1 space-y-1">
                    {contact.phone.map((phone) => (
                      <p key={phone}>
                        <a className="text-sm text-dark/75 hover:text-primary" href={`tel:${phone}`}>
                          {phone}
                        </a>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-black/10 bg-[#f7f3ed] p-4">
                <Mail className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/70">Email</p>
                  <a
                    className="mt-1 inline-block text-sm text-dark/75 hover:text-primary"
                    href={`mailto:${contact.email}?subject=${mailSubject}`}
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-black/10 bg-[#f7f3ed] p-4">
                <Clock3 className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/70">Ish vaqti</p>
                  <p className="mt-1 text-sm text-dark/75">{contact.workHours}</p>
                </div>
              </div>
            </div>
          </article>

          <aside className="rounded-3xl border border-black/10 bg-[linear-gradient(130deg,#0b3049,#0f4c75)] p-8 text-white lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold/85">Tezkor amal</p>
            <h3 className="mt-3 font-playfair text-3xl">Murojaat yuborish</h3>
            <p className="mt-4 text-sm leading-7 text-white/80">
              Backend integratsiyasiz rejimda portal email kanaliga yo'naltirilgan.
              Quyidagi tugma orqali tayyor mavzu bilan xat yuborishingiz mumkin.
            </p>

            <a
              href={`mailto:${contact.email}?subject=${mailSubject}`}
              className="mt-8 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold/90"
            >
              Email orqali yozish
            </a>

            <a
              href={contact.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Xaritada ko'rish
            </a>
          </aside>
        </div>
      </section>
    </main>
  );
}
