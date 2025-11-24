import { ServicePackage, SocialLink, PortfolioItem, ServiceItem, FAQItem } from './types';

export const CONTACT_PHONE_PRIMARY = "+971557266520";
export const CONTACT_PHONE_SECONDARY = "+971505848375";
export const CONTACT_PHONE_DISPLAY_PRIMARY = "+971 55 726 6520";
export const CONTACT_PHONE_DISPLAY_SECONDARY = "+971 50 584 8375";
export const CONTACT_EMAIL = "hello@dubai-vibes9.com";

// Centralized Links
const LINK_INSTAGRAM = "https://www.instagram.com/dubai_vibes9?igsh=MWFvandpdnRkbm5rZA==";
const LINK_TIKTOK = "https://www.tiktok.com/@dubai_vibes9?_r=1&_t=ZS-91fFSacqnth";
// Clean WhatsApp link
const LINK_WHATSAPP = "https://wa.me/971557266520"; 

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "Instagram",
    url: LINK_INSTAGRAM,
    icon: "Instagram"
  },
  {
    platform: "TikTok",
    url: LINK_TIKTOK,
    icon: "Music2"
  },
  {
    platform: "WhatsApp",
    url: LINK_WHATSAPP,
    icon: "MessageCircle"
  },
  {
    platform: "YouTube",
    url: LINK_WHATSAPP, // Fallback to WhatsApp
    icon: "Youtube"
  },
  {
    platform: "Facebook",
    url: LINK_WHATSAPP, // Fallback to WhatsApp
    icon: "Facebook"
  },
  {
    platform: "LinkedIn",
    url: LINK_WHATSAPP, // Fallback to WhatsApp
    icon: "Linkedin"
  },
  {
    platform: "Twitter",
    url: LINK_WHATSAPP, // Fallback to WhatsApp
    icon: "Twitter"
  },
  {
    platform: "Snapchat",
    url: LINK_WHATSAPP, // Fallback to WhatsApp
    icon: "Ghost"
  },
  {
    platform: "Pinterest",
    url: LINK_WHATSAPP, // Fallback to WhatsApp
    icon: "Pin"
  },
  {
    platform: "Telegram",
    url: LINK_WHATSAPP, // Fallback to WhatsApp
    icon: "Send"
  },
  {
    platform: "Email",
    url: `mailto:${CONTACT_EMAIL}`,
    icon: "Mail"
  }
];

export const PACKAGES: ServicePackage[] = [
  {
    name: "Starter Social",
    price: "2,000",
    period: "AED / month",
    features: [
      "6 Vertical Reels/TikToks (High Quality)",
      "8 Static/Carousel Posts",
      "Community Monitoring (8hrs/week)",
      "Monthly Strategy Call",
      "Standard Edits (48hr turnaround)"
    ]
  },
  {
    name: "Growth",
    price: "5,000",
    period: "AED / month",
    features: [
      "12 Vertical Reels/TikToks + 12 Stories",
      "Daily Community Management",
      "Paid Ads Strategy (Budget separate)",
      "Monthly Analytics Report",
      "2 Influencer Coordination Spots"
    ],
    recommended: true
  },
  {
    name: "Scale",
    price: "10,000",
    period: "AED / month",
    features: [
      "Daily Content (20-30 pieces)",
      "Dedicated Account Manager",
      "Priority Editing (24hr turnaround)",
      "Advanced Ad Campaign Management",
      "1 On-location Shoot Day included"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "Quote",
    features: [
      "Full Content Studio Access",
      "24/7 Support Line",
      "Large Scale Influencer Budgets",
      "Multi-camera Productions",
      "Dedicated Creative Director"
    ]
  }
];

// Confirmed working High-Quality Assets
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // --- REAL ESTATE (8 Items) ---
  {
    id: "re-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/7578544/7578544-hd_1080_1920_25fps.mp4",
    alt: "Penthouse Walkthrough",
    platform: "Instagram",
    industry: "Real Estate",
    stats: { views: "4.2M", likes: "320K" },
    details: "Exclusive tour of a Downtown penthouse. Slow pans and detail shots emphasized the luxury finishes."
  },
  {
    id: "re-add-1",
    type: "image",
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
    alt: "Marble Kitchen Detail",
    platform: "Instagram",
    industry: "Real Estate",
    stats: { views: "750K", likes: "55K" },
    details: "Showcasing the Italian marble finish in a luxury villa kitchen on Palm Jumeirah."
  },
  {
    id: "re-add-2",
    type: "video",
    src: "https://videos.pexels.com/video-files/7034377/7034377-hd_1080_1920_25fps.mp4",
    alt: "Modern Villa Exterior",
    platform: "TikTok",
    industry: "Real Estate",
    stats: { views: "1.5M", likes: "120K" },
    details: "Sunset exterior shots of a modern architectural masterpiece in Emirates Hills."
  },
  {
    id: "re-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    alt: "Palm Jumeirah Villa",
    platform: "Instagram",
    industry: "Real Estate",
    stats: { views: "1.2M", likes: "85K" },
    details: "Sunset views from a Palm Jumeirah villa. High contrast editing to showcase the golden hour."
  },
  {
    id: "re-add-3",
    type: "image",
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop",
    alt: "Master Suite",
    platform: "Instagram",
    industry: "Real Estate",
    stats: { views: "890K", likes: "60K" },
    details: "Minimalist master bedroom interior design in Dubai Marina."
  },
  {
    id: "re-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/7034379/7034379-hd_1080_1920_25fps.mp4",
    alt: "Infinity Pool View",
    platform: "TikTok",
    industry: "Real Estate",
    stats: { views: "890K", likes: "62K" },
    details: "Showcasing the infinity pool features of a new development."
  },
  {
    id: "re-add-4",
    type: "image",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    alt: "Premium Office Space",
    platform: "Instagram",
    industry: "Real Estate",
    stats: { views: "450K", likes: "28K" },
    details: "High-end commercial real estate in DIFC tailored for multinational corporations."
  },
  {
    id: "re-5",
    type: "image",
    src: "https://images.unsplash.com/photo-1512918760513-95f1929c5760?q=80&w=800&auto=format&fit=crop",
    alt: "Downtown Apartment",
    platform: "Instagram",
    industry: "Real Estate",
    stats: { views: "670K", likes: "45K" },
    details: "High-floor apartment view overlooking the Burj Khalifa."
  },

  // --- TRAVEL (4 Items) ---
  {
    id: "travel-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/3833499/3833499-hd_1080_1920_30fps.mp4",
    alt: "Yacht Life Dubai",
    platform: "Instagram",
    industry: "Travel",
    stats: { views: "2.8M", likes: "180K" },
    details: "Luxury yacht experience cruising through the Dubai Marina canal."
  },
  {
    id: "travel-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1578271887552-5ac3a72752bc?q=80&w=800&auto=format&fit=crop",
    alt: "Burj Khalifa Glow",
    platform: "Instagram",
    industry: "Travel",
    stats: { views: "5.1M", likes: "400K" },
    details: "Iconic shot of the world's tallest building lighting up the night sky."
  },
  {
    id: "travel-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/4252329/4252329-hd_1080_1920_30fps.mp4",
    alt: "Desert Safari Sunset",
    platform: "TikTok",
    industry: "Travel",
    stats: { views: "3.2M", likes: "240K" },
    details: "Cinematic drone shots of the Arabian desert at golden hour."
  },
  {
    id: "travel-4",
    type: "image",
    src: "https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=800&auto=format&fit=crop",
    alt: "Old Dubai Souk",
    platform: "Instagram",
    industry: "Travel",
    stats: { views: "900K", likes: "75K" },
    details: "Capturing the heritage and spice markets of Old Dubai."
  },

  // --- ADVENTURE (4 Items) ---
  {
    id: "adv-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/3206272/3206272-hd_1080_1920_25fps.mp4",
    alt: "Hatta Mountain Hike",
    platform: "TikTok",
    industry: "Adventure",
    stats: { views: "1.4M", likes: "110K" },
    details: "Fast-paced edit of hiking trails in the Hatta mountains."
  },
  {
    id: "adv-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1530533609496-06c278c2a868?q=80&w=800&auto=format&fit=crop",
    alt: "Jet Ski Action",
    platform: "Instagram",
    industry: "Adventure",
    stats: { views: "850K", likes: "60K" },
    details: "High-speed jet ski action shot with the Atlantis hotel in the background."
  },
  {
    id: "adv-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/2034070/2034070-hd_1080_1920_30fps.mp4",
    alt: "Dune Bashing",
    platform: "Instagram",
    industry: "Adventure",
    stats: { views: "2.1M", likes: "190K" },
    details: "Adrenaline-filled dune bashing session in 4x4 vehicles."
  },
  {
    id: "adv-4",
    type: "image",
    src: "https://images.unsplash.com/photo-1521330784804-b9034f747805?q=80&w=800&auto=format&fit=crop",
    alt: "Skydiving Over Palm",
    platform: "Instagram",
    industry: "Adventure",
    stats: { views: "3.5M", likes: "320K" },
    details: "The ultimate bucket list experience: Skydiving over the Palm Jumeirah."
  },

  // --- HOSPITALITY (7 Items) ---
  {
    id: "hosp-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/3764258/3764258-hd_1080_1920_25fps.mp4",
    alt: "Rooftop Lounge",
    platform: "Instagram",
    industry: "Hospitality",
    stats: { views: "3.5M", likes: "210K" },
    details: "High-energy recap of a weekend event at a luxury lounge."
  },
  {
    id: "hosp-add-1",
    type: "image",
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop",
    alt: "Grand Lobby Entrance",
    platform: "Instagram",
    industry: "Hospitality",
    stats: { views: "620K", likes: "42K" },
    details: "Architectural grandeur of a 7-star hotel lobby."
  },
  {
    id: "hosp-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
    alt: "Resort Pool Day",
    platform: "Instagram",
    industry: "Hospitality",
    stats: { views: "1.8M", likes: "95K" },
    details: "Aerial view of a 5-star resort pool."
  },
  {
    id: "hosp-add-2",
    type: "video",
    src: "https://videos.pexels.com/video-files/5091632/5091632-hd_1080_1920_30fps.mp4",
    alt: "Luxury Spa Retreat",
    platform: "TikTok",
    industry: "Hospitality",
    stats: { views: "900K", likes: "70K" },
    details: "Relaxing ASMR style video showcasing spa amenities."
  },
  {
    id: "hosp-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/3209828/3209828-hd_1080_1920_25fps.mp4",
    alt: "Suite Tour",
    platform: "TikTok",
    industry: "Hospitality",
    stats: { views: "2.2M", likes: "180K" },
    details: "POV relaxation video in a presidential suite."
  },
  {
    id: "hosp-add-3",
    type: "image",
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800&auto=format&fit=crop",
    alt: "Afternoon High Tea",
    platform: "Instagram",
    industry: "Hospitality",
    stats: { views: "550K", likes: "38K" },
    details: "Elegant afternoon tea setup with a view."
  },
  {
    id: "hosp-add-4",
    type: "image",
    src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=800&auto=format&fit=crop",
    alt: "VIP Concierge Service",
    platform: "Instagram",
    industry: "Hospitality",
    stats: { views: "400K", likes: "20K" },
    details: "Showcasing the personalized service of premium concierge."
  },

  // --- F&B (7 Items) ---
  {
    id: "fb-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/4125028/4125028-hd_1080_1920_25fps.mp4",
    alt: "Michelin Plating",
    platform: "TikTok",
    industry: "F&B",
    stats: { views: "2.1M", likes: "150K" },
    details: "Chef's table experience featuring precise plating of a signature dish."
  },
  {
    id: "fb-new-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/3622355/3622355-hd_1080_1920_25fps.mp4",
    alt: "Gourmet Burger",
    platform: "Instagram",
    industry: "F&B",
    stats: { views: "850K", likes: "65K" },
    details: "Juicy, slow-motion capture of a gourmet wagyu burger assembly."
  },
  {
    id: "fb-new-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
    alt: "Premium Sushi Platter",
    platform: "Instagram",
    industry: "F&B",
    stats: { views: "500K", likes: "32K" },
    details: "Vibrant colors of fresh sashimi platter at a high-end Japanese restaurant."
  },
  {
    id: "fb-new-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/4828605/4828605-hd_1080_1920_25fps.mp4",
    alt: "Mixology Art",
    platform: "TikTok",
    industry: "F&B",
    stats: { views: "1.2M", likes: "95K" },
    details: "Bartender crafting a smoke-infused cocktail with flair."
  },
  {
    id: "fb-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop",
    alt: "Signature Cocktail",
    platform: "Instagram",
    industry: "F&B",
    stats: { views: "300K", likes: "15K" },
    details: "Moody, flash-photography style shot of a signature cocktail at a speakeasy."
  },
  {
    id: "fb-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/5947937/5947937-hd_1080_1920_30fps.mp4",
    alt: "Latte Art",
    platform: "TikTok",
    industry: "F&B",
    stats: { views: "500K", likes: "45K" },
    details: "ASMR style coffee preparation video for a boutique cafe in DIFC."
  },
  {
    id: "fb-5",
    type: "image",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
    alt: "Ribeye Steak",
    platform: "Instagram",
    industry: "F&B",
    stats: { views: "2.5M", likes: "180K" },
    details: "Perfectly seared ribeye steak presentation."
  },

  // --- FASHION (6 Items) ---
  {
    id: "fash-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/6064973/6064973-hd_1080_1920_25fps.mp4",
    alt: "Desert Editorial",
    platform: "TikTok",
    industry: "Fashion",
    stats: { views: "5.5M", likes: "400K" },
    details: "Cinematic fashion film shot in the Dubai desert dunes."
  },
  {
    id: "fash-men-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/3753503/3753503-hd_1080_1920_25fps.mp4",
    alt: "Men's Bespoke Suit",
    platform: "Instagram",
    industry: "Fashion",
    stats: { views: "950K", likes: "80K" },
    details: "Showcasing the details of a bespoke Italian suit for the modern gentleman."
  },
  {
    id: "fash-men-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1616248249518-ea16b2996483?q=80&w=800&auto=format&fit=crop",
    alt: "Luxury Timepiece",
    platform: "Instagram",
    industry: "Fashion",
    stats: { views: "1.1M", likes: "120K" },
    details: "Macro photography of a luxury Swiss timepiece."
  },
  {
    id: "fash-men-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/8418939/8418939-hd_1080_1920_25fps.mp4",
    alt: "Urban Streetwear",
    platform: "TikTok",
    industry: "Fashion",
    stats: { views: "2.2M", likes: "150K" },
    details: "Fast-paced urban streetwear edit in Downtown Dubai."
  },
  {
    id: "fash-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop",
    alt: "Luxury Footwear",
    platform: "Instagram",
    industry: "Fashion",
    stats: { views: "900K", likes: "75K" },
    details: "Close up product shot of designer footwear."
  },
  {
    id: "fash-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/5630685/5630685-hd_1080_1920_25fps.mp4",
    alt: "Beauty Reveal",
    platform: "Instagram",
    industry: "Fashion",
    stats: { views: "1.2M", likes: "110K" },
    details: "Product reveal video for a luxury cosmetics brand."
  },

  // --- TECH & GADGETS (5 Items) ---
  {
    id: "tech-1",
    type: "video",
    src: "https://videos.pexels.com/video-files/3192305/3192305-hd_1080_1920_25fps.mp4",
    alt: "App UI/UX Demo",
    platform: "TikTok",
    industry: "Tech",
    stats: { views: "3.0M", likes: "200K" },
    details: "Fast-paced UI/UX demo for a new fintech app launch."
  },
  {
    id: "tech-gadget-1",
    type: "image",
    src: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=800&auto=format&fit=crop",
    alt: "Luxury Smart Watch",
    platform: "Instagram",
    industry: "Tech",
    stats: { views: "850K", likes: "45K" },
    details: "Product photography highlighting the sleek design of a new smart watch."
  },
  {
    id: "tech-3",
    type: "video",
    src: "https://videos.pexels.com/video-files/8489704/8489704-hd_1080_1920_25fps.mp4",
    alt: "VR Gaming Experience",
    platform: "TikTok",
    industry: "Tech",
    stats: { views: "1.5M", likes: "90K" },
    details: "Reaction video to a new Virtual Reality experience."
  },
  {
    id: "tech-gadget-2",
    type: "image",
    src: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=800&auto=format&fit=crop",
    alt: "Drone Tech",
    platform: "Instagram",
    industry: "Tech",
    stats: { views: "620K", likes: "38K" },
    details: "High-tech drone showcase for a photography retailer."
  },
  {
    id: "tech-gadget-3",
    type: "image",
    src: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?q=80&w=800&auto=format&fit=crop",
    alt: "Smart Home Hub",
    platform: "Instagram",
    industry: "Tech",
    stats: { views: "450K", likes: "25K" },
    details: "Lifestyle integration shot of a smart home assistant."
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    icon: "Video",
    title: "Content Production",
    shortDesc: "High-end Reels and TikToks filmed and edited to perfection.",
    fullDesc: "Our Content Production service is the heartbeat of your digital presence. We don't just point and shoot; we craft cinematic experiences. From storyboarding and location scouting in Dubai's most iconic spots to high-end filming with cinema-grade cameras and drones. Our post-production includes fast-paced editing, color grading, sound design, and trending audio selection to ensure maximum retention.",
    features: ["4K Video Production", "Drone Cinematography", "Professional Color Grading", "Scripting & Storyboarding", "On-Location Direction"]
  },
  {
    icon: "BarChart",
    title: "Strategy & Growth",
    shortDesc: "Data-driven strategies tailored to the UAE market.",
    fullDesc: "Growth isn't an accident; it's a strategy. We dive deep into analytics to understand your audience's behavior, peak activity times, and content preferences. Our strategies are tailored specifically for the UAE market, leveraging local trends and cultural nuances to ensure your brand resonates authentically while expanding its reach.",
    features: ["Competitor Analysis", "Audience Persona Mapping", "Hashtag & Keyword Strategy", "Monthly Performance Audits", "Trend Forecasting"]
  },
  {
    icon: "Users",
    title: "Community Management",
    shortDesc: "We engage with your audience 24/7, turning followers into customers.",
    fullDesc: "Building a brand is about building relationships. Our community management goes beyond replying to comments. We actively engage with potential customers, manage DMs, handle crisis communication, and foster a loyal community around your brand. We act as your brand's digital concierge, ensuring every interaction is premium and helpful.",
    features: ["24/7 Comment Monitoring", "DM Management & Sales Support", "Proactive Engagement", "Crisis Management", "User Generated Content Campaigns"]
  },
  {
    icon: "Sparkles",
    title: "Paid Amplification",
    shortDesc: "Maximize your ROI with targeted ad campaigns on Meta and TikTok.",
    fullDesc: "Organic reach is powerful, but paid amplification is scalable. We design high-conversion ad creatives and manage your ad spend across Meta (Instagram/Facebook) and TikTok. Our focus is on lowering your CPA (Cost Per Acquisition) while increasing your ROAS (Return on Ad Spend) through precise targeting and A/B testing.",
    features: ["Ad Creative Production", "Campaign Setup & Optimization", "A/B Testing", "Pixel & Retargeting Setup", "Detailed ROI Reporting"]
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "How fast do you deliver an edit?",
    answer: "For standard social media packages, we deliver the first draft within 48-72 hours after the shoot. For priority clients and enterprise packages, we offer a 24-hour turnaround time."
  },
  {
    question: "Who owns the footage?",
    answer: "All final deliverables include commercial usage rights for social media. Raw footage ownership is optional and can be added to your package or purchased separately."
  },
  {
    question: "Do you handle paid ad budgets?",
    answer: "Yes, we manage ad campaigns. However, the ad spend budget is paid directly to the platforms (Meta/TikTok) by you. We charge a management fee for strategy, creative, and optimization."
  },
  {
    question: "Can I customize a package?",
    answer: "Absolutely. While our standard packages cover most needs, we specialize in bespoke solutions. Contact us for a custom quote tailored to your specific goals."
  },
  {
    question: "How do I book a shoot?",
    answer: "You can book a strategy call directly through our website or contact us via WhatsApp. Once we align on the scope, we'll schedule the shoot dates that work best for you."
  }
];