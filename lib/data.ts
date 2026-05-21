export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  image: string;
  rating: number;
  reviewCount: number;
  availableSlots: TimeSlot[];
  description: string;
  languages: string[];
  acceptsNewPatients: boolean;
  consultationFee: number;
}

export interface TimeSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctor: Doctor;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "cancelled" | "completed";
  reason: string;
  notes?: string;
  createdAt: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  address: string;
  appointments: Appointment[];
}

const generateTimeSlots = (doctorId: string): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const today = new Date();

  for (let day = 0; day < 14; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() + day);

    if (date.getDay() === 0) continue; // Skip Sundays

    const times = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];

    times.forEach((time, index) => {
      slots.push({
        id: `${doctorId}-${day}-${index}`,
        date: date.toISOString().split("T")[0],
        time,
        available: Math.random() > 0.3,
      });
    });
  }

  return slots;
};

export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Marie Dupont",
    specialty: "Médecin généraliste",
    address: "15 Rue de la Paix",
    city: "Paris 75002",
    phone: "01 42 68 12 34",
    email: "m.dupont@mediconnect.fr",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
    rating: 4.8,
    reviewCount: 127,
    availableSlots: generateTimeSlots("1"),
    description: "Médecin généraliste avec 15 ans d'expérience. Spécialisée dans la médecine préventive et le suivi des maladies chroniques.",
    languages: ["Français", "Anglais"],
    acceptsNewPatients: true,
    consultationFee: 25,
  },
  {
    id: "2",
    name: "Dr. Jean-Pierre Martin",
    specialty: "Cardiologue",
    address: "45 Avenue des Champs-Élysées",
    city: "Paris 75008",
    phone: "01 45 78 23 45",
    email: "jp.martin@mediconnect.fr",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
    rating: 4.9,
    reviewCount: 89,
    availableSlots: generateTimeSlots("2"),
    description: "Cardiologue interventionnel, expert en insuffisance cardiaque et rythmologie. Ancien chef de service à l'Hôpital Européen Georges Pompidou.",
    languages: ["Français", "Anglais", "Espagnol"],
    acceptsNewPatients: true,
    consultationFee: 60,
  },
  {
    id: "3",
    name: "Dr. Sophie Bernard",
    specialty: "Dermatologue",
    address: "8 Rue du Faubourg Saint-Honoré",
    city: "Paris 75008",
    phone: "01 47 89 34 56",
    email: "s.bernard@mediconnect.fr",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face",
    rating: 4.7,
    reviewCount: 156,
    availableSlots: generateTimeSlots("3"),
    description: "Dermatologue spécialisée en dermatologie esthétique et traitement de l'acné. Expertise en lasers dermatologiques.",
    languages: ["Français", "Italien"],
    acceptsNewPatients: false,
    consultationFee: 50,
  },
  {
    id: "4",
    name: "Dr. Ahmed Benali",
    specialty: "Ophtalmologue",
    address: "23 Boulevard Haussmann",
    city: "Paris 75009",
    phone: "01 48 90 45 67",
    email: "a.benali@mediconnect.fr",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face",
    rating: 4.6,
    reviewCount: 98,
    availableSlots: generateTimeSlots("4"),
    description: "Ophtalmologue chirurgien, spécialiste de la chirurgie réfractive et du traitement des maladies de la rétine.",
    languages: ["Français", "Arabe", "Anglais"],
    acceptsNewPatients: true,
    consultationFee: 55,
  },
  {
    id: "5",
    name: "Dr. Claire Moreau",
    specialty: "Pédiatre",
    address: "12 Rue de Rivoli",
    city: "Paris 75004",
    phone: "01 49 01 56 78",
    email: "c.moreau@mediconnect.fr",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=400&fit=crop&crop=face",
    rating: 4.9,
    reviewCount: 234,
    availableSlots: generateTimeSlots("5"),
    description: "Pédiatre passionnée avec 20 ans d'expérience. Spécialisée dans le développement de l'enfant et les vaccinations.",
    languages: ["Français", "Anglais"],
    acceptsNewPatients: true,
    consultationFee: 35,
  },
  {
    id: "6",
    name: "Dr. Thomas Petit",
    specialty: "Psychiatre",
    address: "56 Avenue Montaigne",
    city: "Paris 75008",
    phone: "01 50 12 67 89",
    email: "t.petit@mediconnect.fr",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face",
    rating: 4.8,
    reviewCount: 67,
    availableSlots: generateTimeSlots("6"),
    description: "Psychiatre spécialisé dans les troubles anxieux et dépressifs. Approche intégrative combinant psychothérapie et pharmacologie.",
    languages: ["Français", "Allemand"],
    acceptsNewPatients: true,
    consultationFee: 70,
  },
];

export const specialties = [
  "Médecin généraliste",
  "Cardiologue",
  "Dermatologue",
  "Ophtalmologue",
  "Pédiatre",
  "Psychiatre",
  "Gynécologue",
  "Dentiste",
  "Kinésithérapeute",
  "ORL",
];

export const mockAppointments: Appointment[] = [
  {
    id: "apt-1",
    doctorId: "1",
    doctor: doctors[0],
    patientName: "Jean Dubois",
    patientEmail: "jean.dubois@email.com",
    patientPhone: "06 12 34 56 78",
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "10:00",
    status: "confirmed",
    reason: "Consultation de routine",
    createdAt: new Date().toISOString(),
  },
  {
    id: "apt-2",
    doctorId: "2",
    doctor: doctors[1],
    patientName: "Marie Laurent",
    patientEmail: "marie.laurent@email.com",
    patientPhone: "06 23 45 67 89",
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "14:30",
    status: "pending",
    reason: "Douleurs thoraciques",
    createdAt: new Date().toISOString(),
  },
  {
    id: "apt-3",
    doctorId: "5",
    doctor: doctors[4],
    patientName: "Lucas Martin",
    patientEmail: "lucas.parent@email.com",
    patientPhone: "06 34 56 78 90",
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "09:30",
    status: "completed",
    reason: "Vaccination",
    notes: "Vaccin effectué sans complications. Prochain rappel dans 6 mois.",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "apt-4",
    doctorId: "3",
    doctor: doctors[2],
    patientName: "Sophie Leroy",
    patientEmail: "sophie.leroy@email.com",
    patientPhone: "06 45 67 89 01",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    time: "16:00",
    status: "cancelled",
    reason: "Problème de peau",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
