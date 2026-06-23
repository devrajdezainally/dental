export const clinicServices = {
  cosmetic: {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Artistic smile design combining science and aesthetics to create naturally beautiful, confidence-boosting smiles.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1200",
    treatments: [
      {
        id: "smile-makeovers",
        name: "Smile Makeovers",
        tagline: "The ultimate artistic transformation tailored to your facial structure.",
        overview: "A comprehensive smile makeover utilizes multiple cosmetic procedures to achieve your dream smile. By analyzing your facial structure, lip line, and skin tone, we design teeth that look completely natural and highlight your best features.",
        benefits: ["Fully customized smile design", "Rejuvenates facial aesthetics", "Corrects multiple imperfections simultaneously", "Boosts personal and professional confidence"],
        steps: ["Comprehensive photographic and digital smile analysis", "3D wax-up mockups to preview your smile before treatment", "Preparation and temporary placement", "Final bonding of handmade premium restorations"],
        tech: ["3D Smile Design Software", "CAD/CAM Porcelain Milling"],
        beforeImg: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
        faqs: [
          { q: "How long does a Smile Makeover take?", a: "Typically 2 to 3 appointments spread over 2 to 3 weeks depending on complexity." },
          { q: "Will my smile look natural?", a: "Absolutely. We customize shape, color gradient, and translucency to ensure your restorations blend perfectly with your unique features." }
        ]
      },
      {
        id: "teeth-whitening",
        name: "Laser Teeth Whitening",
        tagline: "Professional brightness in a single relaxing session.",
        overview: "Our advanced laser teeth whitening treatments gently lift deep stains caused by aging, coffee, tea, and food, restoring your teeth's natural luster in an hour, with zero pain or sensitivity.",
        benefits: ["Up to 8 shades brighter in one hour", "Formulated to protect tooth enamel", "Minimal to no post-treatment sensitivity", "Long-lasting premium results"],
        steps: ["Gingival barrier application to protect gums", "Application of professional-grade whitening gel", "Activation via soft cold-laser light", "Post-treatment enamel conditioning"],
        tech: ["Zoom Laser Activation System", "Enamel Shield Technology"],
        beforeImg: "https://images.unsplash.com/photo-1513412536067-16d820b9176c?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600",
        faqs: [
          { q: "How long do the whitening results last?", a: "Results usually last 1 to 2 years, depending on your dietary habits and oral care routine." },
          { q: "Is the procedure painful?", a: "We apply a desensitizing shield before the treatment, making it virtually pain-free." }
        ]
      },
      {
        id: "veneers",
        name: "Porcelain Veneers",
        tagline: "Micro-thin, hand-crafted restorations for a flawless smile.",
        overview: "Individually sculpted by master ceramists, our ultra-thin porcelain veneers adhere to the front of your teeth, correcting chips, gaps, alignment issues, and permanent discoloration with lifelike realism.",
        benefits: ["Exceptional structural durability", "Highly stain-resistant", "Conservative tooth structure removal", "Completely natural light reflection"],
        steps: ["Detailed facial mapping and style consultation", "Micro-preparation of target teeth", "Temporary trial smiles to test shape and comfort", "Artistic bonding of custom porcelain veneers"],
        tech: ["Intraoral Digital Scanners", "Ultra-thin Feldspathic Porcelain"],
        beforeImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600",
        faqs: [
          { q: "How long do porcelain veneers last?", a: "With proper care and regular checkups, porcelain veneers can easily last 15 to 20 years." },
          { q: "Are veneers reversible?", a: "Because a micro-layer of enamel is prepared to fit the veneer, the process is considered permanent." }
        ]
      },
      {
        id: "dental-bonding",
        name: "Composite Dental Bonding",
        tagline: "Instant, conservative fixes for minor aesthetic concerns.",
        overview: "Using premium composite resins matched to the exact shade of your teeth, we artfully sculpt over chips, gaps, or small imperfections in a single appointment.",
        benefits: ["Completed in a single visit", "No tooth reduction required", "Cost-effective aesthetic upgrade", "Seamless integration with natural teeth"],
        steps: ["Color-matching under natural spectrum lighting", "Conditioning the tooth surface", "Sculpting the soft composite resin", "Curing and detailed polishing to a high gloss"],
        tech: ["Natural-Light Color Matching", "Composite Polishing Discs"],
        beforeImg: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600",
        faqs: [
          { q: "Is bonding permanent?", a: "Resin bonding lasts about 5 to 7 years. It can be easily refreshed or replaced." }
        ]
      },
      {
        id: "digital-smile-design",
        name: "Digital Smile Design",
        tagline: "See and test your smile before your treatment begins.",
        overview: "We use high-definition photography, 3D modeling, and advanced software to blueprint your treatment. This allows you to co-design and preview your final result in 3D.",
        benefits: ["Eliminates guesswork completely", "Patient-led cosmetic adjustments", "Perfect clinical predictability", "Harmonized with facial movements"],
        steps: ["Full-face luxury digital photo and video capture", "3D computer planning and smile rendering", "Physical test-drive mockup in the mouth", "Final approval and treatment release"],
        tech: ["Digital Smile Design Software", "3D Printing Mockups"],
        beforeImg: "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600",
        faqs: [
          { q: "What is a 'smile test-drive'?", a: "We apply a temporary acrylic preview material directly to your teeth, allowing you to smile, talk, and see the potential changes in the mirror." }
        ]
      }
    ]
  },
  restorative: {
    id: "restorative",
    title: "Restorative Dentistry",
    description: "Rebuild structural health, function, and aesthetics with biomimetic dental implants and crowns.",
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e905a?q=80&w=1200",
    treatments: [
      {
        id: "dental-implants",
        name: "Premium Dental Implants",
        tagline: "The gold standard for permanent, natural tooth replacement.",
        overview: "Implants act as bio-compatible roots that integrate directly into the jawbone, supporting custom hand-finished crowns that feel, look, and function exactly like natural teeth.",
        benefits: ["Prevents jawbone deterioration", "Fully restores natural biting force", "No modifications to adjacent teeth", "Designed to last a lifetime"],
        steps: ["High-definition 3D CBCT bone scan and virtual mapping", "Computer-guided implant placement for maximum safety", "Healing phase with a premium temporary crown", "Placement of custom handcrafted porcelain crown"],
        tech: ["CBCT 3D Bone Scanner", "Guided Implant Surgery Templates"],
        beforeImg: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600",
        faqs: [
          { q: "Is dental implant surgery painful?", a: "The procedure is done under local anesthesia or sedation. Patients report feeling minor pressure, but no pain." },
          { q: "How long does the entire process take?", a: "Typically 3 to 6 months to allow the implant to fully bond with the bone before final crown placement." }
        ]
      },
      {
        id: "crowns-bridges",
        name: "Crowns & Bridges",
        tagline: "Strength and beauty restored to damaged or missing teeth.",
        overview: "Using premium metal-free zirconia and porcelain, we cap damaged teeth or bridge gaps, restoring natural shape, strength, and alignment.",
        benefits: ["Reinforces weakened tooth structures", "Fills unsightly gaps seamlessly", "Metal-free, natural color gradients", "Protects against further decay"],
        steps: ["Gentle reshaping of the host teeth", "High-accuracy digital scanning (no messy paste)", "Temporary crown placement for immediate utility", "Permanent bonding of custom zirconia crown"],
        tech: ["Intraoral Digital Scanners", "IPS e.max Premium Ceramic"],
        beforeImg: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600",
        faqs: [
          { q: "What is the difference between a crown and a bridge?", a: "A crown covers a single damaged tooth, while a bridge spans across a gap to replace one or more missing teeth by anchoring to surrounding teeth." }
        ]
      }
    ]
  },
  general: {
    id: "general",
    title: "General Dentistry",
    description: "Exceptional preventive care and diagnostics in a comforting, boutique clinical lounge.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200",
    treatments: [
      {
        id: "checkups",
        name: "Boutique Checkups & Diagnostics",
        tagline: "Comprehensive dental wellness reviews using advanced imaging.",
        overview: "A premium checkup goes far beyond checking for cavities. We conduct full digital screenings, check jaw alignment, evaluate gum health, and perform oral cancer screenings using advanced diagnostic tools.",
        benefits: ["Early detection of microscopic issues", "Comprehensive oral health mapping", "Pain-free digital evaluations", "Personalized hygiene roadmaps"],
        steps: ["Ultra-low-radiation digital X-ray capture", "High-resolution intraoral tour of your teeth", "Periodontal (gum) wellness indexing", "Co-diagnosis session with your specialist"],
        tech: ["Ultra-low Dose Digital Radiography", "Intraoral HD Cameras"],
        beforeImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=600",
        faqs: [
          { q: "How often should I have a dental checkup?", a: "We recommend a comprehensive checkup and cleaning every 6 months to maintain optimal oral health." }
        ]
      },
      {
        id: "scaling",
        name: "Scaling & Guided Biofilm Therapy",
        tagline: "Spa-like cleaning that is incredibly gentle on gums and enamel.",
        overview: "We use state-of-the-art Guided Biofilm Therapy (GBT) which uses warm water, air, and fine powder to gently remove plaque and stains. Say goodbye to harsh scraping.",
        benefits: ["Pain-free, warm-water application", "No scraping or cold sensitivity", "Removes deep coffee and wine stains", "Essential for long-term gum health"],
        steps: ["Plaque biofilm disclosure using a harmless coloring", "Soft air-polishing with warm erythritol powder", "Piezon gentle scaling for remaining mineralized calculus", "Fluoride nourishment lock"],
        tech: ["EMS Guided Biofilm Therapy (GBT)", "Warm Water Comfort Regulators"],
        beforeImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
        faqs: [
          { q: "How does GBT differ from standard cleaning?", a: "Standard scaling uses cold water and metal scrapers. GBT uses warm water and soft microscopic powder, making it exceptionally comfortable." }
        ]
      }
    ]
  },
  orthodontics: {
    id: "orthodontics",
    title: "Orthodontics",
    description: "Align your teeth discreetly with luxury clear aligner systems designed for modern lifestyles.",
    image: "https://images.unsplash.com/photo-1513412536067-16d820b9176c?q=80&w=1200",
    treatments: [
      {
        id: "clear-aligners",
        name: "Invisalign & Premium Aligners",
        tagline: "Virtually invisible alignment tailored to your active lifestyle.",
        overview: "Using thin, medical-grade clear aligners, we map out step-by-step movements of your teeth. The aligners are removable, allowing you to enjoy dining and maintain optimal hygiene.",
        benefits: ["Completely discreet alignment", "Removable for comfortable dining", "Fewer dental visits required", "Predictable digital progress tracking"],
        steps: ["Intraoral 3D scan and virtual alignment model", "Review of your digital 3D Smile projection", "Delivery of customized aligner trays", "Progress checks every 6-8 weeks"],
        tech: ["iTero 5D Element Scanners", "SmartTrack Aligner Material"],
        beforeImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600",
        faqs: [
          { q: "How many hours a day should I wear my aligners?", a: "For best results, aligners should be worn 20 to 22 hours per day, removing them only to eat, drink, and brush." }
        ]
      }
    ]
  },
  pediatric: {
    id: "pediatric",
    title: "Pediatric Dentistry",
    description: "Creating a fun, anxiety-free foundation for a lifetime of beautiful, healthy smiles.",
    image: "https://images.unsplash.com/photo-1484712401471-05c7215e66eb?q=80&w=1200",
    treatments: [
      {
        id: "kids-checkups",
        name: "Fun & Comfort Children's Checkups",
        tagline: "A gentle introduction to dental health in a playful, caring setup.",
        overview: "Our pediatric team specializes in kid-friendly communication and gentle techniques, transforming dental visits into exciting learning adventures about dental hygiene.",
        benefits: ["Zero dental fear or anxiety build-up", "Interactive education on brushing", "Early developmental bite checks", "Comfort-first treatments"],
        steps: ["Friendly clinic introduction and interactive tour", "Gentle, non-intimidating checkup", "Fun tooth-brushing demonstration", "Custom fluoride shield application"],
        tech: ["No-needle anesthesia options", "Digital interactive education screens"],
        beforeImg: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600",
        faqs: [
          { q: "At what age should my child first visit the dentist?", a: "We recommend booking their first visit by their first birthday or when their first baby tooth emerges." }
        ]
      }
    ]
  },
  advanced: {
    id: "advanced",
    title: "Advanced Dentistry",
    description: "Pain-free treatments using high-tech laser equipment and comfortable sedation modalities.",
    image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=1200",
    treatments: [
      {
        id: "laser-dentistry",
        name: "Precision Laser Dentistry",
        tagline: "Drill-free, scalpel-free treatments with ultra-fast healing.",
        overview: "We harness advanced laser energy to treat decay, reshape gums, and sterilize deep structures. Lasers dramatically minimize discomfort and ensure almost instantaneous healing.",
        benefits: ["Virtually eliminates the need for drills", "No scalpel or sutures required for gums", "Minimal bleeding and swelling", "Incredibly fast recovery times"],
        steps: ["Targeted mapping of clinical areas", "Calibrating specific laser wavelengths", "Comfortable, quiet treatment", "Immediate post-treatment check"],
        tech: ["WaterLase iPlus Erbium Laser", "Epic X Diode Soft-Tissue Laser"],
        beforeImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600",
        afterImg: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=600",
        faqs: [
          { q: "Is laser dentistry safe?", a: "Yes, it is highly controlled and often safer than traditional methods, protecting the healthy surrounding structures." }
        ]
      }
    ]
  }
};

export const specialists = [
  {
    id: "catherine-sterling",
    name: "Dr. Catherine Sterling",
    role: "Founder & Lead Smile Artist",
    specialization: "Cosmetic & Veneer Design",
    experience: "16+ Years of Practice",
    awards: ["Voted Top Cosmetic Dentist 2024", "Diplomate of Aesthetic Dentistry"],
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600",
    bio: "Dr. Sterling graduated with honors from King's College London and completed her cosmetic residency in Beverly Hills. She merges facial aesthetics with cutting-edge dental science."
  },
  {
    id: "julian-ross",
    name: "Dr. Julian Ross",
    role: "Director of Restorative Excellence",
    specialization: "Implantology & Full Mouth Rehab",
    experience: "14+ Years of Practice",
    awards: ["Fellow of the International Congress of Oral Implantologists"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600",
    bio: "Dr. Ross is a pioneer in guided implant surgeries. He is dedicated to giving patients functionally strong, beautiful dentition using computer-aided templates."
  },
  {
    id: "marcus-vance",
    name: "Dr. Marcus Vance",
    role: "Senior Orthodontist",
    specialization: "Discreet Clear Aligners",
    experience: "11+ Years of Practice",
    awards: ["Diamond Elite Invisalign Provider"],
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600",
    bio: "Dr. Vance is passionate about creating balanced dental arches. He designs alignment schemes that protect TMJ wellness while yielding gorgeous, straight teeth."
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Elizabeth Montgomery",
    treatment: "Full Smile Makeover",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300",
    quote: "Entering the clinic felt like walking into a luxury resort. The team designed veneers that fit my face perfectly. I've never felt more confident.",
    rating: 5,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: 2,
    name: "Alexander Vance",
    treatment: "Dental Implants",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300",
    quote: "I was terrified of implant surgeries, but the digital planning and sedation made it completely pain-free. It feels exactly like my original tooth.",
    rating: 5,
    videoUrl: "https://www.w3schools.com/html/movie.mp4"
  },
  {
    id: 3,
    name: "Sophia Reynolds",
    treatment: "Clear Aligners & Whitening",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300",
    quote: "The GBT warm water cleaning was a revelation. Combined with the custom aligners, my smile transformation was subtle, fast, and totally comfortable.",
    rating: 5,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  }
];

export const blogArticles = [
  {
    id: "smile-design-principles",
    title: "The Golden Ratio: Principles of Modern Smile Design",
    category: "Smile Design",
    readTime: "5 min read",
    date: "June 15, 2026",
    summary: "Discover how our dentists utilize facial symmetry, light reflection, and tooth morphology to craft bespoke, natural-looking porcelain veneers.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800",
    content: "Modern cosmetic dentistry is no longer just about straight white teeth. It is an art form that borrows principles from classical design, including the golden ratio. When planning a smile makeover, our dental artists map out how your lips frame your teeth when you speak, laugh, and smile. We customize the contour of each veneer to reflect light in a way that mimics natural tooth enamel, complete with slight translucency at the edges and a subtle textured surface. This attention to microscopic details ensures that your smile looks radiant, premium, and uniquely yours."
  },
  {
    id: "pain-free-revolution",
    title: "Guided Biofilm & Lasers: The Pain-Free Dental Revolution",
    category: "Dental Technology",
    readTime: "4 min read",
    date: "May 28, 2026",
    summary: "Traditional dental scrapers and drills are becoming obsolete. Learn how cold laser therapy and warm water air-polishing redefine guest comfort.",
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e905a?q=80&w=800",
    content: "For decades, dental anxiety was fueled by the high-pitched sound of dental drills and the cold scraping of metal scaling instruments. At our practice, we have replaced these stressors with advanced laser technologies and Guided Biofilm Therapy (GBT). GBT uses a controlled stream of air, warm water, and fine powder to cleanse teeth without touching enamel or gums directly. For restorative work, lasers cleanly prepare teeth without vibrations, frequently eliminating the need for local anesthetic injections entirely. This shift represents a new era of luxurious, stress-free clinical care."
  },
  {
    id: "clear-aligner-lifestyle",
    title: "Discreet Alignment: Navigating Life with Clear Aligners",
    category: "Cosmetic Treatments",
    readTime: "6 min read",
    date: "April 12, 2026",
    summary: "A practical guide to achieving a straight smile without compromising your culinary experiences, business meetings, or social engagements.",
    image: "https://images.unsplash.com/photo-1513412536067-16d820b9176c?q=80&w=800",
    content: "Adults seeking orthodontic correction often dread the appearance of traditional metal brackets. Premium clear aligner systems like Invisalign offer a completely invisible solution. Crafted from flexible, medical-grade smart polymers, these aligners fit snugly over your teeth. The true beauty lies in their removable nature. When attending a business dinner or a formal reception, you can simply remove the aligners to enjoy your meal. Combined with computerized tracking software, aligners offer a highly predictable, comfortable path to a balanced, striking smile."
  }
];

export const technologies = [
  {
    id: "3d-smile",
    name: "3D Smile Design & Mockups",
    description: "Utilizing custom virtual simulation software, we map out aesthetic ratios in 3D. We print physically testable acrylic teeth mockups so you can touch, wear, and approve your smile before any work begins.",
    icon: "bi-layers"
  },
  {
    id: "waterlase",
    name: "WaterLase iPlus Erbium Laser",
    description: "Combining water droplets and laser energy, this state-of-the-art dental laser prepares teeth and gums with microscopic precision, replacing drills, scalpels, and needles in cosmetic and surgical treatments.",
    icon: "bi-lightning-charge"
  },
  {
    id: "gbt-ems",
    name: "EMS Guided Biofilm Therapy",
    description: "A Swiss-engineered cleaning protocol using soft warm-water air polishing to lift plaque, biofilm, and surface stains without scratching enamel or sensitive gingival structures.",
    icon: "bi-wind"
  },
  {
    id: "itero-5d",
    name: "iTero 5D Element Scanners",
    description: "Ditch messy plaster impressions. Our scanners render a complete 3D digital model of your mouth in under 60 seconds, capturing microscopic structures and planning tooth alignments dynamically.",
    icon: "bi-camera-video"
  },
  {
    id: "cad-cam",
    name: "CAD/CAM Porcelain Milling",
    description: "For rapid restorations, our in-house milling chamber carves crowns and inlays out of high-density ceramic blocks, matching the pre-planned digital blueprints within microns of accuracy.",
    icon: "bi-cpu"
  }
];
