import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SearchForm } from "@/components/search-form";
import { DoctorCard } from "@/components/doctor-card";
import { doctors, specialties } from "@/lib/data";
import Link from "next/link";

export default function HomePage() {
  const featuredDoctors = doctors.slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background pb-16 pt-12 md:pb-24 md:pt-20">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Prenez rendez-vous avec
              <br />
              <span className="text-primary">votre médecin en ligne</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
              Trouvez un professionnel de santé près de chez vous, consultez ses disponibilités et réservez votre créneau en quelques clics.
            </p>

            <div className="mt-10 flex justify-center">
              <SearchForm />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Gratuit et sans engagement
              </span>
              <span className="flex items-center gap-2">
                <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                +6000 praticiens
              </span>
              <span className="flex items-center gap-2">
                <svg className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Rappel SMS/Email
              </span>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-center text-2xl font-bold text-foreground md:text-3xl">
              Parcourez par spécialité
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-muted-foreground">
              Trouvez le spécialiste adapté à vos besoins
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {specialties.map((specialty) => (
                <Link
                  key={specialty}
                  href={`/doctors?specialty=${encodeURIComponent(specialty)}`}
                  className="flex flex-col items-center rounded-xl border border-border bg-card p-4 transition-all hover:border-primary hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <svg
                      className="h-6 w-6 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
                      />
                    </svg>
                  </div>
                  <span className="mt-2 text-center text-sm font-medium text-foreground">
                    {specialty}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Doctors Section */}
        <section className="bg-muted/50 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                  Médecins populaires
                </h2>
                <p className="mt-1 text-muted-foreground">
                  Les praticiens les mieux notés de votre région
                </p>
              </div>
              <Link
                href="/doctors"
                className="hidden text-sm font-medium text-primary hover:underline md:block"
              >
                Voir tous les médecins &rarr;
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link
                href="/doctors"
                className="text-sm font-medium text-primary hover:underline"
              >
                Voir tous les médecins &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="text-center text-2xl font-bold text-foreground md:text-3xl">
              Comment ça marche ?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-muted-foreground">
              Prenez rendez-vous en 3 étapes simples
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  1
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Recherchez
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Trouvez le professionnel de santé adapté à vos besoins parmi notre réseau de praticiens.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  2
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Réservez
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Consultez les disponibilités en temps réel et réservez le créneau qui vous convient.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  3
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Consultez
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Recevez un rappel avant votre rendez-vous et consultez votre médecin sereinement.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-border bg-card py-12">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">6000+</div>
                <div className="mt-1 text-sm text-muted-foreground">Médecins</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">500k+</div>
                <div className="mt-1 text-sm text-muted-foreground">RDV pris</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">98%</div>
                <div className="mt-1 text-sm text-muted-foreground">Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">24/7</div>
                <div className="mt-1 text-sm text-muted-foreground">Disponibilité</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
