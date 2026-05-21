"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DoctorCard } from "@/components/doctor-card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { doctors, specialties } from "@/lib/data";

export default function DoctorsPage() {
  const searchParams = useSearchParams();
  const initialSpecialty = searchParams.get("specialty") || "";
  const initialLocation = searchParams.get("location") || "";

  const [specialty, setSpecialty] = useState(initialSpecialty);
  const [location, setLocation] = useState(initialLocation);
  const [sortBy, setSortBy] = useState("rating");

  const filteredDoctors = useMemo(() => {
    let result = [...doctors];

    if (specialty) {
      result = result.filter((d) => d.specialty === specialty);
    }

    if (location) {
      result = result.filter(
        (d) =>
          d.city.toLowerCase().includes(location.toLowerCase()) ||
          d.address.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Sort
    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "reviews") {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    } else if (sortBy === "price") {
      result.sort((a, b) => a.consultationFee - b.consultationFee);
    }

    return result;
  }, [specialty, location, sortBy]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8">
          {/* Filters */}
          <div className="mb-8 rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[200px]">
                <label className="mb-1 block text-sm font-medium text-foreground">
                  Spécialité
                </label>
                <Select value={specialty} onValueChange={setSpecialty}>
                  <SelectTrigger>
                    <SelectValue placeholder="Toutes les spécialités" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Toutes les spécialités</SelectItem>
                    {specialties.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 min-w-[200px]">
                <label className="mb-1 block text-sm font-medium text-foreground">
                  Localisation
                </label>
                <Input
                  placeholder="Ville ou code postal"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="flex-1 min-w-[200px]">
                <label className="mb-1 block text-sm font-medium text-foreground">
                  Trier par
                </label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Mieux notés</SelectItem>
                    <SelectItem value="reviews">Plus d&apos;avis</SelectItem>
                    <SelectItem value="price">Prix (croissant)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-xl font-semibold text-foreground">
              {filteredDoctors.length} médecin{filteredDoctors.length > 1 ? "s" : ""} trouvé{filteredDoctors.length > 1 ? "s" : ""}
              {specialty && ` - ${specialty}`}
            </h1>
          </div>

          {filteredDoctors.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {filteredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card p-12 text-center">
              <svg
                className="mx-auto h-12 w-12 text-muted-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
                />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-foreground">
                Aucun médecin trouvé
              </h3>
              <p className="mt-2 text-muted-foreground">
                Essayez de modifier vos critères de recherche.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
