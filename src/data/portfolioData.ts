export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  height: number;
}

export const categories = [
  "All",
  "Portrait Photography",
  "Wildlife Photography",
  "Landscape Photography",
  "Street Photography",
  "Product Photography",
];

export const portfolioItems: PortfolioItem[] = [
  { id: 1, title: "Golden Hour Portrait", category: "Portrait Photography", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600", description: "Cinematic portrait in golden hour lighting", height: 380 },
  { id: 2, title: "Mountain Majesty", category: "Landscape Photography", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", description: "Snow-capped peaks at sunrise", height: 300 },
  { id: 3, title: "Urban Jungle", category: "Street Photography", image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?w=600", description: "City streets at night", height: 420 },
  { id: 4, title: "Wild Spirit", category: "Wildlife Photography", image: "https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=600", description: "Lion in the savanna", height: 340 },
  { id: 5, title: "Luxury Timepiece", category: "Product Photography", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", description: "Premium watch photography", height: 360 },
  { id: 6, title: "Ethereal Beauty", category: "Portrait Photography", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600", description: "Studio portrait with creative lighting", height: 400 },
  { id: 7, title: "Ocean Serenity", category: "Landscape Photography", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600", description: "Tropical beach at sunset", height: 280 },
  { id: 8, title: "Eagle's Flight", category: "Wildlife Photography", image: "https://images.unsplash.com/photo-1611689342806-0863700ce8e4?w=600", description: "Bald eagle soaring", height: 350 },
  { id: 9, title: "Neon Streets", category: "Street Photography", image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600", description: "Tokyo neon streets at night", height: 440 },
  { id: 10, title: "Tech Elegance", category: "Product Photography", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", description: "Headphones product shot", height: 320 },
  { id: 11, title: "Desert Dunes", category: "Landscape Photography", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600", description: "Sahara desert patterns", height: 300 },
  { id: 12, title: "Character Portrait", category: "Portrait Photography", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600", description: "Environmental portrait", height: 370 },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Creative Director, PixelHaus",
    avatar: "SC",
    text: "CosmicLens AI transformed our entire product photography workflow. The AI enhancement tools are absolutely incredible—what used to take hours now takes minutes.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Rivera",
    role: "Professional Photographer",
    avatar: "MR",
    text: "The quality of the AI upscaling blew my mind. I restored old family photos that I thought were lost forever. This tool is a game-changer for any photographer.",
    rating: 5,
  },
  {
    id: 3,
    name: "Elena Volkov",
    role: "E-commerce Manager, LuxeBrand",
    avatar: "EV",
    text: "We've been using CosmicLens for our e-commerce photos and the background removal is flawless. Our product images have never looked better. Sales increased 40%!",
    rating: 5,
  },
  {
    id: 4,
    name: "James Nakamura",
    role: "Wedding Photographer",
    avatar: "JN",
    text: "The portrait enhancement feature is incredible. My clients are absolutely thrilled with the results. CosmicLens has become an essential part of my editing toolkit.",
    rating: 5,
  },
  {
    id: 5,
    name: "Priya Sharma",
    role: "Social Media Influencer",
    avatar: "PS",
    text: "The filters and style transfers are amazing! I can give my photos a completely unique look in seconds. My engagement has doubled since I started using CosmicLens.",
    rating: 5,
  },
];

export const services = [
  {
    id: 1,
    title: "AI Photo Editing",
    description: "Advanced AI-powered photo editing with intelligent adjustments, color correction, and enhancement tools.",
    icon: "edit",
  },
  {
    id: 2,
    title: "Photo Restoration",
    description: "Restore old, damaged, or faded photographs to their original glory using neural network reconstruction.",
    icon: "restore",
  },
  {
    id: 3,
    title: "Image Upscaling",
    description: "Enhance resolution up to 8x using state-of-the-art super-resolution AI models without quality loss.",
    icon: "upscale",
  },
  {
    id: 4,
    title: "Background Removal",
    description: "Precise subject isolation and background removal with pixel-perfect edge detection using AI.",
    icon: "background",
  },
  {
    id: 5,
    title: "Commercial Photography",
    description: "Professional product and commercial photography services with AI-enhanced post-processing.",
    icon: "commercial",
  },
  {
    id: 6,
    title: "Creative Design",
    description: "AI-generated creative designs, style transfers, and artistic transformations for unique visuals.",
    icon: "design",
  },
];

export const skills = [
  { name: "AI/Machine Learning", level: 95 },
  { name: "Photography", level: 90 },
  { name: "Photo Editing", level: 98 },
  { name: "UI/UX Design", level: 88 },
  { name: "Full-Stack Development", level: 92 },
  { name: "Computer Vision", level: 94 },
];

export const stats = [
  { label: "Projects Completed", value: 1200, suffix: "+" },
  { label: "Photos Edited", value: 50000, suffix: "+" },
  { label: "Happy Clients", value: 850, suffix: "+" },
  { label: "Awards Won", value: 35, suffix: "" },
];

export const timeline = [
  { year: "2018", title: "Started Photography Journey", description: "Began exploring photography and visual arts." },
  { year: "2019", title: "AI Research Begins", description: "Started researching AI applications in image processing." },
  { year: "2021", title: "CosmicLens Founded", description: "Launched CosmicLens AI as a professional editing platform." },
  { year: "2023", title: "1000+ Clients Milestone", description: "Reached over 1000 satisfied clients worldwide." },
  { year: "2025", title: "AI v3.0 Release", description: "Released next-gen AI models with unprecedented quality." },
];
