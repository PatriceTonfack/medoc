"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { mockAppointments, doctors } from "@/lib/data";

// Chart data
const appointmentsPerDay = [
  { day: "Lun", appointments: 24, completed: 22 },
  { day: "Mar", appointments: 31, completed: 28 },
  { day: "Mer", appointments: 28, completed: 25 },
  { day: "Jeu", appointments: 35, completed: 32 },
  { day: "Ven", appointments: 42, completed: 38 },
  { day: "Sam", appointments: 18, completed: 16 },
];

const monthlyTrend = [
  { month: "Jan", rdv: 420, nouveaux: 85 },
  { month: "Fév", rdv: 480, nouveaux: 92 },
  { month: "Mar", rdv: 510, nouveaux: 78 },
  { month: "Avr", rdv: 560, nouveaux: 105 },
  { month: "Mai", rdv: 620, nouveaux: 118 },
  { month: "Juin", rdv: 680, nouveaux: 132 },
];

const specialtyDistribution = [
  { name: "Généraliste", value: 35, color: "#4F6BED" },
  { name: "Cardiologue", value: 20, color: "#22C4A2" },
  { name: "Dermatologue", value: 15, color: "#8B5CF6" },
  { name: "Pédiatre", value: 18, color: "#F59E0B" },
  { name: "Autres", value: 12, color: "#94A3B8" },
];

export default function AdminPage() {
  const [timeRange, setTimeRange] = useState("7d");

  // Stats calculations
  const stats = useMemo(() => {
    const total = mockAppointments.length;
    const confirmed = mockAppointments.filter((a) => a.status === "confirmed").length;
    const completed = mockAppointments.filter((a) => a.status === "completed").length;
    const cancelled = mockAppointments.filter((a) => a.status === "cancelled").length;

    return {
      total,
      confirmed,
      completed,
      cancelled,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
      cancellationRate: total > 0 ? Math.round((cancelled / total) * 100) : 0,
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                Tableau de bord administrateur
              </h1>
              <p className="mt-1 text-muted-foreground">
                Vue d&apos;ensemble de l&apos;activité de la plateforme
              </p>
            </div>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Période" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">7 derniers jours</SelectItem>
                <SelectItem value="30d">30 derniers jours</SelectItem>
                <SelectItem value="90d">3 derniers mois</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Key Metrics */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Total RDV
                    </p>
                    <p className="text-3xl font-bold text-foreground">1,248</p>
                    <p className="mt-1 text-sm text-accent">+12% vs mois dernier</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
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
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Nouveaux patients
                    </p>
                    <p className="text-3xl font-bold text-foreground">342</p>
                    <p className="mt-1 text-sm text-accent">+8% vs mois dernier</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <svg
                      className="h-6 w-6 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Taux de réalisation
                    </p>
                    <p className="text-3xl font-bold text-foreground">94%</p>
                    <p className="mt-1 text-sm text-accent">+2% vs mois dernier</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                    <svg
                      className="h-6 w-6 text-green-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Annulations
                    </p>
                    <p className="text-3xl font-bold text-foreground">6%</p>
                    <p className="mt-1 text-sm text-destructive">-1% vs mois dernier</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                    <svg
                      className="h-6 w-6 text-destructive"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="mb-8 grid gap-6 lg:grid-cols-2">
            {/* Appointments per day */}
            <Card>
              <CardHeader>
                <CardTitle>Rendez-vous par jour</CardTitle>
                <CardDescription>Répartition hebdomadaire des RDV</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    appointments: {
                      label: "Programmés",
                      color: "#4F6BED",
                    },
                    completed: {
                      label: "Réalisés",
                      color: "#22C4A2",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={appointmentsPerDay}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis dataKey="day" className="text-xs" />
                      <YAxis className="text-xs" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar
                        dataKey="appointments"
                        fill="#4F6BED"
                        radius={[4, 4, 0, 0]}
                        name="Programmés"
                      />
                      <Bar
                        dataKey="completed"
                        fill="#22C4A2"
                        radius={[4, 4, 0, 0]}
                        name="Réalisés"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Monthly trend */}
            <Card>
              <CardHeader>
                <CardTitle>Tendance mensuelle</CardTitle>
                <CardDescription>Évolution des RDV et nouveaux patients</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    rdv: {
                      label: "RDV",
                      color: "#4F6BED",
                    },
                    nouveaux: {
                      label: "Nouveaux patients",
                      color: "#8B5CF6",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyTrend}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis className="text-xs" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="rdv"
                        stroke="#4F6BED"
                        strokeWidth={2}
                        dot={{ fill: "#4F6BED" }}
                        name="RDV"
                      />
                      <Line
                        type="monotone"
                        dataKey="nouveaux"
                        stroke="#8B5CF6"
                        strokeWidth={2}
                        dot={{ fill: "#8B5CF6" }}
                        name="Nouveaux patients"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Section */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Specialty Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Répartition par spécialité</CardTitle>
                <CardDescription>Distribution des consultations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={specialtyDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {specialtyDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip
                        content={({ payload }) => {
                          if (payload && payload[0]) {
                            return (
                              <div className="rounded-lg border bg-card p-2 shadow-sm">
                                <p className="text-sm font-medium">
                                  {payload[0].name}: {payload[0].value}%
                                </p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                  {specialtyDistribution.map((item) => (
                    <div key={item.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-muted-foreground">{item.name}</span>
                      </div>
                      <span className="font-medium text-foreground">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Appointments */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Derniers rendez-vous</CardTitle>
                    <CardDescription>Activité récente sur la plateforme</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/dashboard">Voir tout</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Médecin</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockAppointments.slice(0, 5).map((apt) => (
                      <TableRow key={apt.id}>
                        <TableCell className="font-medium">{apt.patientName}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="relative h-8 w-8 overflow-hidden rounded-full">
                              <Image
                                src={apt.doctor.image}
                                alt={apt.doctor.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="text-sm font-medium">{apt.doctor.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {apt.doctor.specialty}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {new Date(apt.date).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "short",
                          })}{" "}
                          {apt.time}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`rounded-full px-2 py-1 text-xs font-medium ${
                              apt.status === "confirmed"
                                ? "bg-accent/20 text-accent"
                                : apt.status === "pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : apt.status === "completed"
                                ? "bg-muted text-muted-foreground"
                                : "bg-destructive/20 text-destructive"
                            }`}
                          >
                            {apt.status === "confirmed"
                              ? "Confirmé"
                              : apt.status === "pending"
                              ? "En attente"
                              : apt.status === "completed"
                              ? "Terminé"
                              : "Annulé"}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Doctors Performance */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Performance des médecins</CardTitle>
              <CardDescription>Classement par nombre de consultations et notes</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Médecin</TableHead>
                    <TableHead>Spécialité</TableHead>
                    <TableHead className="text-center">Consultations</TableHead>
                    <TableHead className="text-center">Note</TableHead>
                    <TableHead className="text-center">Avis</TableHead>
                    <TableHead className="text-right">Tarif</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {doctors.map((doctor) => (
                    <TableRow key={doctor.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-10 overflow-hidden rounded-full">
                            <Image
                              src={doctor.image}
                              alt={doctor.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{doctor.name}</p>
                            <p className="text-sm text-muted-foreground">{doctor.city}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{doctor.specialty}</TableCell>
                      <TableCell className="text-center">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                          {Math.floor(Math.random() * 100) + 50}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <svg
                            className="h-4 w-4 fill-yellow-400 text-yellow-400"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <span className="font-medium">{doctor.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">{doctor.reviewCount}</TableCell>
                      <TableCell className="text-right font-medium">
                        {doctor.consultationFee}€
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
