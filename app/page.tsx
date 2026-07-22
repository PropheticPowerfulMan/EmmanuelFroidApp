import { ArrowRight, PhoneCall, Snowflake, Wrench } from "lucide-react";
import { businessConfig } from "@/config/business";
import { Button } from "@/components/ui/button";

const services = ["Installation de climatiseurs", "Maintenance preventive", "Froid industriel", "Reparation urgente"];

export default function HomePage() {
  return (
    <main>
      <section className="bg-navy text-white">
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan text-navy">
                <Snowflake aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold">{businessConfig.companyName}</span>
            </div>
            <a className="text-sm text-frost" href={`tel:${businessConfig.phone}`}>
              Urgence 24/7
            </a>
          </div>

          <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-cyan">
                Kinshasa | Climatisation | Refrigeration | Maintenance
              </p>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                {businessConfig.slogan}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-frost">
                Emmanuel Froid installe, entretient et repare les systemes de froid pour les maisons,
                commerces, hotels, hopitaux, supermarches et sites industriels.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/devis">
                  Demander un devis <ArrowRight size={18} aria-hidden="true" />
                </Button>
                <Button href="/urgence" variant="urgent">
                  <PhoneCall size={18} aria-hidden="true" /> Signaler une urgence
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-white/15 bg-white/8 p-6 shadow-soft backdrop-blur">
              <div className="flex items-center gap-3 text-cyan">
                <Wrench aria-hidden="true" />
                <p className="font-semibold">Services prioritaires</p>
              </div>
              <div className="mt-6 grid gap-3">
                {services.map((service) => (
                  <div key={service} className="rounded-md bg-white/10 p-4 text-frost">
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
