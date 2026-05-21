"use client";

import { useState, useMemo, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { doctors, type TimeSlot } from "@/lib/data";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function DoctorDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const doctor = doctors.find((d) => d.id === id);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    reason: "",
  });

  // Group slots by date
  const slotsByDate = useMemo(() => {
    if (!doctor) return {};
    const grouped: Record<string, TimeSlot[]> = {};
    doctor.availableSlots.forEach((slot) => {
      if (!grouped[slot.date]) {
        grouped[slot.date] = [];
      }
      grouped[slot.date].push(slot);
    });
    return grouped;
  }, [doctor]);

  const availableDates = Object.keys(slotsByDate).slice(0, 7);

  if (!doctor) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">Médecin non trouvé</h1>
            <p className="mt-2 text-muted-foreground">
              Ce médecin n&apos;existe pas dans notre base de données.
            </p>
            <Button asChild className="mt-4">
              <Link href="/doctors">Retour à la liste</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking submission
    setIsConfirmed(true);
  };

  const handleCloseDialog = () => {
    if (isConfirmed) {
      router.push("/dashboard");
    }
    setIsBookingOpen(false);
    setIsConfirmed(false);
    setSelectedSlot(null);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Accueil
            </Link>
            <span>/</span>
            <Link href="/doctors" className="hover:text-foreground">
              Médecins
            </Link>
            <span>/</span>
            <span className="text-foreground">{doctor.name}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Doctor Info */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col gap-6 sm:flex-row">
                    <div className="relative h-40 w-40 flex-shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={doctor.image}
                        alt={doctor.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h1 className="text-2xl font-bold text-foreground">
                            {doctor.name}
                          </h1>
                          <p className="text-lg text-primary">{doctor.specialty}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <svg
                            className="h-5 w-5 fill-yellow-400 text-yellow-400"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <span className="text-lg font-semibold text-foreground">
                            {doctor.rating}
                          </span>
                          <span className="text-muted-foreground">
                            ({doctor.reviewCount} avis)
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          <span>
                            {doctor.address}, {doctor.city}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                          <span>{doctor.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span>Consultation: {doctor.consultationFee}€</span>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {doctor.languages.map((lang) => (
                          <span
                            key={lang}
                            className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                          >
                            {lang}
                          </span>
                        ))}
                        {doctor.acceptsNewPatients && (
                          <span className="rounded-full bg-accent/20 px-3 py-1 text-sm text-accent">
                            Accepte nouveaux patients
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border pt-6">
                    <h2 className="text-lg font-semibold text-foreground">
                      À propos
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                      {doctor.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Section */}
            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Prendre rendez-vous</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Date Selection */}
                  <div className="mb-4">
                    <Label className="mb-2 block">Choisir une date</Label>
                    <div className="flex flex-wrap gap-2">
                      {availableDates.map((date) => {
                        const dateObj = new Date(date);
                        const dayName = dateObj.toLocaleDateString("fr-FR", {
                          weekday: "short",
                        });
                        const dayNum = dateObj.getDate();
                        const hasAvailable = slotsByDate[date]?.some(
                          (s) => s.available
                        );

                        return (
                          <button
                            key={date}
                            onClick={() => {
                              setSelectedDate(date);
                              setSelectedSlot(null);
                            }}
                            disabled={!hasAvailable}
                            className={`flex flex-col items-center rounded-lg border p-2 transition-colors ${
                              selectedDate === date
                                ? "border-primary bg-primary text-primary-foreground"
                                : hasAvailable
                                ? "border-border bg-card hover:border-primary"
                                : "cursor-not-allowed border-border bg-muted text-muted-foreground opacity-50"
                            }`}
                          >
                            <span className="text-xs capitalize">{dayName}</span>
                            <span className="text-lg font-semibold">{dayNum}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots */}
                  {selectedDate && (
                    <div className="mb-4">
                      <Label className="mb-2 block">Choisir un horaire</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {slotsByDate[selectedDate]
                          ?.filter((slot) => slot.available)
                          .map((slot) => (
                            <button
                              key={slot.id}
                              onClick={() => setSelectedSlot(slot)}
                              className={`rounded-lg border p-2 text-sm font-medium transition-colors ${
                                selectedSlot?.id === slot.id
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-card hover:border-primary"
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                      </div>
                    </div>
                  )}

                  <Button
                    className="w-full"
                    size="lg"
                    disabled={!selectedSlot}
                    onClick={() => setIsBookingOpen(true)}
                  >
                    Confirmer le rendez-vous
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Booking Dialog */}
      <Dialog open={isBookingOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="sm:max-w-md">
          {!isConfirmed ? (
            <>
              <DialogHeader>
                <DialogTitle>Confirmer votre rendez-vous</DialogTitle>
                <DialogDescription>
                  {selectedSlot && (
                    <span className="block mt-2 text-foreground font-medium">
                      {new Date(selectedSlot.date).toLocaleDateString("fr-FR", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })}{" "}
                      à {selectedSlot.time}
                    </span>
                  )}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nom complet</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="reason">Motif de consultation</Label>
                  <Textarea
                    id="reason"
                    value={formData.reason}
                    onChange={(e) =>
                      setFormData({ ...formData, reason: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Confirmer
                </Button>
              </form>
            </>
          ) : (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                <svg
                  className="h-8 w-8 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                Rendez-vous confirmé !
              </h3>
              <p className="mt-2 text-muted-foreground">
                Vous recevrez un email de confirmation avec les détails de votre
                rendez-vous.
              </p>
              <Button className="mt-6" onClick={handleCloseDialog}>
                Voir mes rendez-vous
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
