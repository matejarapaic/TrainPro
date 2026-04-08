export interface Trainer {
  id: string;
  name: string;
  sport: string;
  specialty: string[];
  rating: number;
  reviews: number;
  hourlyRate: number;
  location: string;
  distance: number;
  bio: string;
  image: string;
  available: boolean;
  experience: number;
  certifications: string[];
  sessionTypes: string[];
}

export interface Session {
  id: string;
  trainerId: string;
  trainerName: string;
  clientName: string;
  date: string;
  time: string;
  duration: number;
  sport: string;
  status: "upcoming" | "completed" | "cancelled";
  fee: number;
  location: string;
  notes?: string;
}

export interface VideoMessage {
  id: string;
  fromId: string;
  fromName: string;
  fromRole: "trainer" | "client";
  toId: string;
  toName: string;
  sessionId: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  timestamp: string;
  watched: boolean;
  type: "drill" | "progress" | "feedback";
}

export interface Call {
  id: string;
  trainerId: string;
  trainerName: string;
  clientName: string;
  scheduledAt: string;
  duration: number;
  status: "scheduled" | "completed" | "missed";
  topic: string;
  notes?: string;
}

export interface Review {
  id: string;
  trainerId: string;
  clientName: string;
  rating: number;
  comment: string;
  date: string;
  sport: string;
}

export const trainers: Trainer[] = [
  {
    id: "t1",
    name: "Marcus Johnson",
    sport: "Basketball",
    specialty: ["Shooting", "Ball Handling", "Defense"],
    rating: 4.9,
    reviews: 127,
    hourlyRate: 85,
    location: "Downtown LA",
    distance: 0.8,
    bio: "Former D1 college player with 8 years of private coaching experience. Specializing in guard development and shooting mechanics.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    available: true,
    experience: 8,
    certifications: ["USA Basketball", "NSCA-CPT"],
    sessionTypes: ["1-on-1", "Small Group", "Video Analysis"],
  },
  {
    id: "t2",
    name: "Sofia Martinez",
    sport: "Tennis",
    specialty: ["Serve Technique", "Footwork", "Mental Game"],
    rating: 4.8,
    reviews: 89,
    hourlyRate: 95,
    location: "West Hollywood",
    distance: 1.2,
    bio: "ATP/WTA certified coach with experience training junior and adult players at all levels. Focus on technique and competition preparation.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
    available: true,
    experience: 12,
    certifications: ["USPTA Elite", "PTR Professional"],
    sessionTypes: ["1-on-1", "Match Play", "Video Analysis"],
  },
  {
    id: "t3",
    name: "Derek Chen",
    sport: "Soccer",
    specialty: ["Dribbling", "Finishing", "Tactical Awareness"],
    rating: 4.7,
    reviews: 64,
    hourlyRate: 70,
    location: "Culver City",
    distance: 2.1,
    bio: "Ex-semi-professional player turned full-time youth and adult coach. Passionate about developing complete players through technical and tactical training.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    available: true,
    experience: 6,
    certifications: ["USSF B License", "UEFA C"],
    sessionTypes: ["1-on-1", "Small Group", "Futsal Training"],
  },
  {
    id: "t4",
    name: "Aaliyah Brooks",
    sport: "Swimming",
    specialty: ["Freestyle", "Butterfly", "Open Water"],
    rating: 5.0,
    reviews: 42,
    hourlyRate: 90,
    location: "Santa Monica",
    distance: 3.4,
    bio: "Olympic trials qualifier and ASCA Level 4 certified coach. Specializing in stroke mechanics and competitive swimming performance.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
    available: false,
    experience: 10,
    certifications: ["ASCA Level 4", "USA Swimming"],
    sessionTypes: ["1-on-1", "Stroke Analysis", "Dryland Training"],
  },
  {
    id: "t5",
    name: "James Wilson",
    sport: "Boxing",
    specialty: ["Footwork", "Combinations", "Defense", "Conditioning"],
    rating: 4.6,
    reviews: 53,
    hourlyRate: 75,
    location: "Inglewood",
    distance: 4.0,
    bio: "Professional boxing trainer with Golden Gloves experience. Training beginners to advanced fighters with a focus on fundamentals and fitness.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    available: true,
    experience: 15,
    certifications: ["USA Boxing", "NSCA-CSCS"],
    sessionTypes: ["1-on-1", "Pad Work", "Fitness Boxing"],
  },
  {
    id: "t6",
    name: "Priya Patel",
    sport: "Yoga & Fitness",
    specialty: ["Flexibility", "Strength", "Breathwork", "Mindfulness"],
    rating: 4.9,
    reviews: 201,
    hourlyRate: 65,
    location: "Venice Beach",
    distance: 2.7,
    bio: "500-hour RYT with additional certifications in sports performance yoga. Helping athletes improve mobility, recovery, and mental focus.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
    available: true,
    experience: 9,
    certifications: ["RYT-500", "NASM-CPT", "Precision Nutrition"],
    sessionTypes: ["1-on-1", "Online", "Group Classes"],
  },
];

export const sessions: Session[] = [
  {
    id: "s1",
    trainerId: "t1",
    trainerName: "Marcus Johnson",
    clientName: "Alex Thompson",
    date: "2026-04-10",
    time: "10:00 AM",
    duration: 60,
    sport: "Basketball",
    status: "upcoming",
    fee: 85,
    location: "LA Fitness - Downtown",
    notes: "Focus on jump shot mechanics",
  },
  {
    id: "s2",
    trainerId: "t2",
    trainerName: "Sofia Martinez",
    clientName: "Alex Thompson",
    date: "2026-04-08",
    time: "2:00 PM",
    duration: 90,
    sport: "Tennis",
    status: "upcoming",
    fee: 142.5,
    location: "West Hollywood Courts",
  },
  {
    id: "s3",
    trainerId: "t1",
    trainerName: "Marcus Johnson",
    clientName: "Alex Thompson",
    date: "2026-04-03",
    time: "11:00 AM",
    duration: 60,
    sport: "Basketball",
    status: "completed",
    fee: 85,
    location: "LA Fitness - Downtown",
    notes: "Great session on ball handling",
  },
  {
    id: "s4",
    trainerId: "t6",
    trainerName: "Priya Patel",
    clientName: "Alex Thompson",
    date: "2026-03-28",
    time: "9:00 AM",
    duration: 60,
    sport: "Yoga",
    status: "completed",
    fee: 65,
    location: "Venice Beach Studio",
  },
];

export const videoMessages: VideoMessage[] = [
  {
    id: "vm1",
    fromId: "t1",
    fromName: "Marcus Johnson",
    fromRole: "trainer",
    toId: "client1",
    toName: "Alex Thompson",
    sessionId: "s3",
    title: "Crossover Drill - Week 3",
    description: "Here's the advanced crossover progression we discussed. Practice this 20 mins daily before your next session.",
    videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1546519638405-a9f6a5fe0e64?w=400&h=225&fit=crop",
    duration: "3:42",
    timestamp: "2026-04-04T14:30:00",
    watched: true,
    type: "drill",
  },
  {
    id: "vm2",
    fromId: "client1",
    fromName: "Alex Thompson",
    fromRole: "client",
    toId: "t1",
    toName: "Marcus Johnson",
    sessionId: "s3",
    title: "My Progress - Crossover Day 3",
    description: "Been working on the crossover drill, here's my update. Left hand still feels awkward.",
    videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=400&h=225&fit=crop",
    duration: "1:58",
    timestamp: "2026-04-06T19:15:00",
    watched: false,
    type: "progress",
  },
  {
    id: "vm3",
    fromId: "t2",
    fromName: "Sofia Martinez",
    fromRole: "trainer",
    toId: "client1",
    toName: "Alex Thompson",
    sessionId: "s2",
    title: "Serve Toss Correction Drill",
    description: "Your toss was going too far left causing the double faults. This drill will fix it.",
    videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400&h=225&fit=crop",
    duration: "2:15",
    timestamp: "2026-04-05T10:00:00",
    watched: true,
    type: "drill",
  },
  {
    id: "vm4",
    fromId: "t1",
    fromName: "Marcus Johnson",
    fromRole: "trainer",
    toId: "client1",
    toName: "Alex Thompson",
    sessionId: "s1",
    title: "Feedback on your progress video",
    description: "Looking much better! Here are my notes — keep your elbow in on the release and explode from the hips more.",
    videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=400&h=225&fit=crop",
    duration: "4:01",
    timestamp: "2026-04-07T08:45:00",
    watched: false,
    type: "feedback",
  },
];

export const calls: Call[] = [
  {
    id: "c1",
    trainerId: "t1",
    trainerName: "Marcus Johnson",
    clientName: "Alex Thompson",
    scheduledAt: "2026-04-09T15:00:00",
    duration: 30,
    status: "scheduled",
    topic: "Weekly Progress Review & Game Plan",
  },
  {
    id: "c2",
    trainerId: "t2",
    trainerName: "Sofia Martinez",
    clientName: "Alex Thompson",
    scheduledAt: "2026-04-11T11:00:00",
    duration: 30,
    status: "scheduled",
    topic: "Pre-tournament strategy session",
  },
  {
    id: "c3",
    trainerId: "t1",
    trainerName: "Marcus Johnson",
    clientName: "Alex Thompson",
    scheduledAt: "2026-04-01T15:00:00",
    duration: 30,
    status: "completed",
    topic: "Month 1 Progress Check",
    notes: "Great improvement in ball handling. Focus on shooting next.",
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    trainerId: "t1",
    clientName: "Jordan M.",
    rating: 5,
    comment: "Marcus completely transformed my game. My jump shot is consistent now and my handles have improved massively. Worth every penny.",
    date: "2026-03-15",
    sport: "Basketball",
  },
  {
    id: "r2",
    trainerId: "t1",
    clientName: "Samantha K.",
    rating: 5,
    comment: "Super patient and knowledgeable. He sends drill videos after every session which makes independent practice so much easier.",
    date: "2026-03-01",
    sport: "Basketball",
  },
  {
    id: "r3",
    trainerId: "t1",
    clientName: "Tyler R.",
    rating: 4,
    comment: "Great trainer. Sometimes sessions run a bit short but the quality of coaching is top notch.",
    date: "2026-02-20",
    sport: "Basketball",
  },
];
