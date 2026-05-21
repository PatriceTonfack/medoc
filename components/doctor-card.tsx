import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Doctor } from "@/lib/data";

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const nextAvailable = doctor.availableSlots.find((slot) => slot.available);

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row">
          <div className="relative h-48 w-full sm:h-auto sm:w-40 sm:flex-shrink-0">
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col p-4">
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                  <p className="text-sm text-primary">{doctor.specialty}</p>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <svg
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="font-medium text-foreground">{doctor.rating}</span>
                  <span className="text-muted-foreground">({doctor.reviewCount})</span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-sm text-muted-foreground">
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

              <p className="line-clamp-2 text-sm text-muted-foreground">
                {doctor.description}
              </p>

              <div className="flex flex-wrap gap-1">
                {doctor.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <div className="text-sm">
                {nextAvailable ? (
                  <span className="text-accent">
                    Prochain RDV:{" "}
                    {new Date(nextAvailable.date).toLocaleDateString("fr-FR", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                    })}{" "}
                    à {nextAvailable.time}
                  </span>
                ) : (
                  <span className="text-muted-foreground">Pas de disponibilité</span>
                )}
              </div>
              <Button asChild>
                <Link href={`/doctors/${doctor.id}`}>Prendre RDV</Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
