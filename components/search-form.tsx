"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { specialties } from "@/lib/data";

interface SearchFormProps {
  variant?: "hero" | "compact";
}

export function SearchForm({ variant = "hero" }: SearchFormProps) {
  const router = useRouter();
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (specialty) params.set("specialty", specialty);
    if (location) params.set("location", location);
    router.push(`/doctors?${params.toString()}`);
  };

  if (variant === "compact") {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Select value={specialty} onValueChange={setSpecialty}>
          <SelectTrigger className="w-[200px] bg-card">
            <SelectValue placeholder="Spécialité" />
          </SelectTrigger>
          <SelectContent>
            {specialties.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          placeholder="Ville ou code postal"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-[200px] bg-card"
        />
        <Button onClick={handleSearch}>Rechercher</Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl rounded-2xl border border-border bg-card p-2 shadow-lg">
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <div className="flex-1">
          <Select value={specialty} onValueChange={setSpecialty}>
            <SelectTrigger className="h-12 border-0 bg-transparent text-base shadow-none focus:ring-0">
              <SelectValue placeholder="Choisir une spécialité" />
            </SelectTrigger>
            <SelectContent>
              {specialties.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="hidden h-8 w-px bg-border md:block" />
        <div className="flex-1">
          <Input
            placeholder="Ville ou code postal"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="h-12 border-0 bg-transparent text-base shadow-none focus:ring-0 focus-visible:ring-0"
          />
        </div>
        <Button size="lg" className="h-12 px-8" onClick={handleSearch}>
          <svg
            className="mr-2 h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          Rechercher
        </Button>
      </div>
    </div>
  );
}
