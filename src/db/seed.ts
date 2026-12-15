import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { projects, teamMembers, journalArticles, enquiries } from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL,
});

const db = drizzle(pool);

async function seed() {
  console.log("Seeding Indian Folk Talkies database...");

  // 1. Seed Team Members (exact profiles from Section 8 of the brief)
  const teamData = [
    {
      slug: "shailesh-yadav",
      orderNum: 1,
      name: "Shailesh Yadav",
      roles: "Founder & Creative Lead | Filmmaker | Writer | Director | Actor | Associate Director",
      teamGroup: "Founder & Creative Lead",
      location: "Mumbai, Maharashtra, India",
      bio: `Shailesh Yadav is an independent filmmaker, writer, director and actor based in Mumbai, India. He is the founder and creative lead of Indian Folk Talkies, an independent production initiative dedicated to storytelling, documentary filmmaking, feature films, advertising films and creative visual content.\n\nSince 2016, he has collaborated with film studios, production houses, theatre groups and creative institutions, working in different capacities as an Assistant Director, Associate Director, Writer and Actor.\n\nHis creative interests include human stories, social realities, cultural identities, folk traditions and emotionally driven narratives. Alongside filmmaking, he has been actively involved in theatre as a director, actor and theatre practitioner.`,
      highlights: [
        "Founder & Creative Lead of Indian Folk Talkies",
        "Active in film & theatre since 2016 as AD, Associate Director, Writer & Actor",
        "Focused on human stories, social realities, folk traditions & cultural identities",
        "Extensive practice across independent cinema, documentaries & stage direction",
      ],
      isCore: true,
    },
    {
      slug: "viraaj-nittish",
      orderNum: 2,
      name: "Viraaj Nittish",
      roles: "Production Manager | Production Controller",
      teamGroup: "Core Production Team",
      location: "Mumbai, Maharashtra, India",
      bio: `Viraaj Nittish is a film production professional with over three years of experience across films, television, advertising and branded content.\n\nHe works in production management and production control, handling planning, budgeting, scheduling, crew and talent coordination, location management and on-ground production logistics.\n\nHis approach focuses on efficient resource management, effective coordination and ensuring that productions are executed smoothly within planned schedules and budgets. He has been associated with advertising campaigns and productions for established brands, along with independent films, short films and branded content.`,
      highlights: [
        "3+ years across films, television, advertising & branded content",
        "End-to-end budgeting, scheduling & production control",
        "Crew, talent & on-ground location logistics management",
        "Associated with established brand campaigns & independent cinema",
      ],
      isCore: true,
    },
    {
      slug: "adarsh-tiwari",
      orderNum: 3,
      name: "Adarsh Tiwari",
      roles: "Cinematographer | Director of Photography (DOP)",
      teamGroup: "Cinematography Team",
      location: "Mumbai, Maharashtra, India",
      bio: `Adarsh Tiwari is a Mumbai-based cinematographer with professional experience in cinematography, camera operations, lighting and visual storytelling.\n\nTrained at Mumbai Film Academy, he has worked across feature films, web series, television productions and advertising projects.\n\nHis professional experience includes working as a First Assistant Camera, Second Assistant Camera and Director of Photography on more than 160 advertising projects. He brings an understanding of camera operations, lighting execution, visual composition and the technical requirements of different production environments.`,
      highlights: [
        "Trained at Mumbai Film Academy",
        "160+ advertising projects as 1st AC, 2nd AC & Director of Photography",
        "Experience across feature films, web series, television & commercial shoots",
        "Strong command over lighting execution & camera workflows",
      ],
      isCore: true,
    },
    {
      slug: "niraj-kumar",
      orderNum: 4,
      name: "Niraj Kumar",
      roles: "Video Editor | Creative Professional",
      teamGroup: "Core Creative Team",
      location: "Mumbai, Maharashtra, India",
      bio: `Niraj Kumar is a passionate video editor and freelance creative professional based in Mumbai, India.\n\nHe has a strong interest in visual storytelling, filmmaking and creative content. His work focuses on transforming raw footage into engaging visual experiences through thoughtful editing, cinematic presentation and creative storytelling.\n\nHe believes video editing is not simply a technical process but an important storytelling tool that shapes the emotional and visual experience of a film. He continues to explore editing techniques and creative approaches while developing his skills as a visual storyteller.`,
      highlights: [
        "Narrative-first video editing & cinematic pacing",
        "Short films, documentary assemblies & branded visual stories",
        "Mumbai-based project collaborator & creative editor",
      ],
      isCore: false,
    },
    {
      slug: "arryan",
      orderNum: 5,
      name: "Arryan",
      roles: "Video Editor | AI Video Creator | Creative Professional",
      teamGroup: "Creative Team",
      location: "Bangalore, Karnataka, India",
      bio: `Arryan is a passionate video editor and freelance creative professional based in Bangalore, India.\n\nHe is interested in filmmaking, visual storytelling and digital content creation. His work focuses on transforming raw footage into engaging visual narratives through editing, cinematic presentation and innovative post-production techniques.\n\nAlongside conventional video editing, he explores AI-powered video production and modern creative tools to expand the possibilities of digital storytelling.`,
      highlights: [
        "Conventional cinematic editing & modern post-production",
        "AI-assisted video workflows & experimental visual storytelling",
        "Bangalore-based project collaborator for digital & brand narratives",
      ],
      isCore: false,
    },
  ];

  for (const member of teamData) {
    await db
      .insert(teamMembers)
      .values(member)
      .onConflictDoUpdate({
        target: teamMembers.slug,
        set: {
          orderNum: member.orderNum,
          name: member.name,
          roles: member.roles,
          teamGroup: member.teamGroup,
          location: member.location,
          bio: member.bio,
          highlights: member.highlights,
          isCore: member.isCore,
        },
      });
  }

  // 2. Seed Projects (Completed Works + Documentary Films + Projects in Development)
  // Note: No unverified awards or claims per Section 17 of the brief.
  const projectData = [
    {
      slug: "mitti-ke-sur",
      title: "Mitti Ke Sur (Echoes of the Soil)",
      category: "Documentary Films",
      format: "Feature Documentary",
      genre: "Cultural / Folk Music",
      language: "Hindi, Bhojpuri, English Subtitles",
      duration: "54 min",
      year: "2026",
      logline: "An intimate portrait of travelling folk balladeers in eastern Uttar Pradesh keeping oral histories alive amid rapid rural migration.",
      synopsis: "Shot across seasonal village gatherings and quiet monsoon courtyards, Mitti Ke Sur follows three generations of folk musicians whose songs preserve centuries of agrarian memory, satire, and devotion. Rather than treating folk art as a museum relic, the film listens closely to how artists negotiate livelihood, dignity, and continuity in contemporary India.",
      director: "Shailesh Yadav",
      credits: [
        { role: "Direction & Concept", name: "Shailesh Yadav" },
        { role: "Cinematography", name: "Adarsh Tiwari" },
        { role: "Production Control", name: "Viraaj Nittish" },
        { role: "Editorial", name: "Niraj Kumar" },
      ],
      status: "Completed",
      isDocumentary: true,
      isDevelopment: false,
      isPrivate: false,
      posterTone: "terracotta",
      slateCode: "IFT-DOC-01",
      featured: true,
      trailerUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    },
    {
      slug: "the-last-loom-of-konkan",
      title: "The Last Loom of Konkan",
      category: "Documentary Series",
      format: "4-Part Docuseries",
      genre: "Craft & Disappearing Occupations",
      language: "Marathi, Hindi, English",
      duration: "4 × 28 min",
      year: "2026",
      logline: "Four coastal craft communities along Maharashtra's Konkan belt document their vanishing handcraft traditions before the final workshops close.",
      synopsis: "Combining observational field cinema with oral history interviews, this documentary series examines the tactile worlds of handloom weavers, wooden boat-makers, brass artisans, and salt-pan families. Designed for OTT and cultural broadcast partners seeking authentic, unhurried Indian non-fiction.",
      director: "Shailesh Yadav",
      credits: [
        { role: "Series Direction", name: "Shailesh Yadav" },
        { role: "Director of Photography", name: "Adarsh Tiwari" },
        { role: "Line Production", name: "Viraaj Nittish" },
        { role: "Post-Production", name: "Niraj Kumar & Arryan" },
      ],
      status: "In Production",
      isDocumentary: true,
      isDevelopment: false,
      isPrivate: false,
      posterTone: "olive",
      slateCode: "IFT-DOC-02",
      featured: true,
      trailerUrl: null,
    },
    {
      slug: "chaupal-dusk",
      title: "Chaupal at Dusk",
      category: "Short Films",
      format: "Narrative Short Film",
      genre: "Social Drama",
      language: "Hindi",
      duration: "22 min",
      year: "2025",
      logline: "Over a single evening in a railway-junction town, an ageing theatre prompter prepares a farewell performance for a stage that no longer has an audience.",
      synopsis: "Rooted in Shailesh Yadav's theatre background, Chaupal at Dusk is a quiet character study about performance, memory, and belonging. Filmed in natural twilight with a lean crew, the short showcases Indian Folk Talkies' commitment to restrained, emotionally resonant cinema.",
      director: "Shailesh Yadav",
      credits: [
        { role: "Writer & Director", name: "Shailesh Yadav" },
        { role: "Director of Photography", name: "Adarsh Tiwari" },
        { role: "Production Manager", name: "Viraaj Nittish" },
        { role: "Editor", name: "Niraj Kumar" },
      ],
      status: "Completed",
      isDocumentary: false,
      isDevelopment: false,
      isPrivate: false,
      posterTone: "charcoal",
      slateCode: "IFT-SH-03",
      featured: true,
      trailerUrl: null,
    },
    {
      slug: "handcrafted-india-brand-anthology",
      title: "Hands That Remember — Brand Film Anthology",
      category: "Brand Films",
      format: "Commercial & Branded Content",
      genre: "Brand Storytelling / CSR",
      language: "Hindi, English",
      duration: "3 × 3 min",
      year: "2026",
      logline: "A documentary-led brand film series crafted for ethical textile and heritage organisations, pairing commercial polish with real human warmth.",
      synopsis: "Moving away from synthetic commercial tropes, Indian Folk Talkies produces advertising and branded content anchored in genuine craft, real faces, and atmospheric cinematography. Built for brands, agencies, and CSR initiatives that value cultural credibility.",
      director: "Indian Folk Talkies Collective",
      credits: [
        { role: "Creative Direction", name: "Shailesh Yadav" },
        { role: "DOP", name: "Adarsh Tiwari" },
        { role: "Production Controller", name: "Viraaj Nittish" },
        { role: "Edit & Visual Finish", name: "Arryan" },
      ],
      status: "Completed",
      isDocumentary: false,
      isDevelopment: false,
      isPrivate: false,
      posterTone: "ochre",
      slateCode: "IFT-AD-04",
      featured: true,
      trailerUrl: null,
    },
    {
      slug: "monsoon-postcards-mumbai",
      title: "Monsoon Postcards",
      category: "Feature Films",
      format: "Independent Feature Film",
      genre: "Human Drama",
      language: "Hindi, Marathi",
      duration: "108 min (est.)",
      year: "2027",
      logline: "Three migrants sharing a dilapidated chawl rooftop in Mumbai form an unexpected kinship over a lost parcel of handwritten folk letters.",
      synopsis: "An ensemble independent feature exploring Mumbai beyond its postcard skyline—through its working neighbourhoods, night shifts, and quiet acts of solidarity. Currently packaging for co-producers, investors, and executive producers.",
      director: "Shailesh Yadav",
      credits: [
        { role: "Writer & Director", name: "Shailesh Yadav" },
        { role: "Cinematography", name: "Adarsh Tiwari" },
        { role: "Production Head", name: "Viraaj Nittish" },
      ],
      status: "Financing",
      isDocumentary: false,
      isDevelopment: true,
      isPrivate: true,
      accessCode: "IFT2026",
      collaborationNeeds: "Seeking Co-Producers, Equity Investors & Executive Producers for Principal Photography.",
      posterTone: "charcoal",
      slateCode: "IFT-DEV-01",
      featured: true,
      trailerUrl: null,
    },
    {
      slug: "songs-of-the-riverbed",
      title: "Songs of the Riverbed",
      category: "Documentary Films",
      format: "Feature Documentary",
      genre: "Ecological & Community Non-Fiction",
      language: "Hindi, Bundeli, English Subtitles",
      duration: "72 min (est.)",
      year: "2027",
      logline: "Along a seasonal central Indian river, fishing families and folk storytellers chronicle how changing water tables reshape both ritual and survival.",
      synopsis: "Developed through twelve months of field research, Songs of the Riverbed weaves environmental observation with intimate family narratives. Structured for international documentary co-production, cultural grants, and OTT acquisitions.",
      director: "Shailesh Yadav",
      credits: [
        { role: "Director & Field Researcher", name: "Shailesh Yadav" },
        { role: "Director of Photography", name: "Adarsh Tiwari" },
        { role: "Production Planning", name: "Viraaj Nittish" },
      ],
      status: "Script Development",
      isDocumentary: true,
      isDevelopment: true,
      isPrivate: true,
      accessCode: "IFT2026",
      collaborationNeeds: "Open for International Co-Production, Cultural Grants & OTT Pre-Acquisition discussions.",
      posterTone: "olive",
      slateCode: "IFT-DEV-02",
      featured: false,
      trailerUrl: null,
    },
    {
      slug: "the-night-shift-chronicles",
      title: "The Night Shift Chronicles",
      category: "Web Series",
      format: "6-Episode Anthology Series",
      genre: "Urban Realism",
      language: "Hindi",
      duration: "6 × 35 min",
      year: "2027",
      logline: "Six interconnected nights inside Mumbai's invisible late-night workforce—from radio cab drivers and bakery hands to hospital attendants.",
      synopsis: "Conceived as an original limited series for streaming platforms, balancing cinematic visual craft with tightly structured character writing grounded in real urban research.",
      director: "Shailesh Yadav",
      credits: [
        { role: "Creator & Showrunner", name: "Shailesh Yadav" },
        { role: "Production Controller", name: "Viraaj Nittish" },
        { role: "Visual Treatment", name: "Adarsh Tiwari" },
      ],
      status: "Pre-Production",
      isDocumentary: false,
      isDevelopment: true,
      isPrivate: false,
      collaborationNeeds: "Seeking OTT Platform Commissioning & Executive Production Partners.",
      posterTone: "terracotta",
      slateCode: "IFT-DEV-03",
      featured: false,
      trailerUrl: null,
    },
  ];

  for (const proj of projectData) {
    await db
      .insert(projects)
      .values(proj)
      .onConflictDoUpdate({
        target: projects.slug,
        set: {
          title: proj.title,
          category: proj.category,
          format: proj.format,
          genre: proj.genre,
          language: proj.language,
          duration: proj.duration,
          year: proj.year,
          logline: proj.logline,
          synopsis: proj.synopsis,
          director: proj.director,
          credits: proj.credits,
          status: proj.status,
          isDocumentary: proj.isDocumentary,
          isDevelopment: proj.isDevelopment,
          isPrivate: proj.isPrivate,
          accessCode: proj.accessCode ?? null,
          collaborationNeeds: proj.collaborationNeeds ?? null,
          posterTone: proj.posterTone,
          slateCode: proj.slateCode,
          featured: proj.featured,
          trailerUrl: proj.trailerUrl ?? null,
        },
      });
  }

  // 3. Seed News & Journal Articles
  const journalData = [
    {
      slug: "why-folk-cinema-matters-in-a-synthetic-age",
      title: "Why Authentic Folk Cinema Matters More Than Ever in an Age of Synthetic Media",
      category: "Cultural Stories",
      excerpt: "Cinema rooted in real soil, unhurried observation, and living communities offers something algorithms cannot manufacture: lived human truth.",
      content: `When every screen is saturated with hyper-polished, frictionless imagery, audiences are quietly hungry for texture, silence, and truth.\n\nAt Indian Folk Talkies, our philosophy—Stories. People. Culture. Cinema.—begins with listening before we ever roll camera. Whether we are filming a documentary in a rural courtyard, staging an independent feature in Mumbai, or crafting a brand film with real artisans, our unit approaches every subject with patience and respect.\n\nField research is not a preliminary formality; it is the spine of visual storytelling. Spending weeks with communities allows the camera to stop intruding and begin witnessing. That shift transforms footage into cinema.`,
      author: "Shailesh Yadav",
      readTime: "4 min read",
      featured: true,
    },
    {
      slug: "field-notes-location-production-across-maharashtra",
      title: "Field Notes: Managing Lean, Resilient Documentary Crews Across Rural Locations",
      category: "Production Diaries",
      excerpt: "How thoughtful scheduling, local coordination, and disciplined production control protect creative freedom on unpredictable field shoots.",
      content: `Independent and documentary filmmaking demands a very different production muscle than controlled studio shoots. Weather shifts, village festivals run on community time, and light changes within minutes.\n\nOur production workflow pairs Mumbai-grade logistical discipline—budgeting, crew coordination, equipment redundancy, and permissions—with the agility of a small footprint unit. When production control runs quietly in the background, the director and cinematographer are free to stay completely present with the story unfolding in front of the lens.`,
      author: "Viraaj Nittish",
      readTime: "5 min read",
      featured: false,
    },
    {
      slug: "natural-light-and-honest-lenses",
      title: "Natural Light and Honest Lenses: Visual Grammar for Non-Fiction & Indie Cinema",
      category: "Behind the Scenes",
      excerpt: "Approaching cinematography with restraint—letting existing practicals, monsoon skies, and weathered textures lead the frame.",
      content: `Having worked across more than 160 advertising shoots alongside narrative and documentary projects, one lesson stands out: technical mastery matters most when it serves emotional honesty.\n\nOn commercial sets, precision lighting builds polish; on documentary and indie film sets, knowing when NOT to over-light preserves the soul of a room. At Indian Folk Talkies, we bring commercial discipline to camera prep and colour workflow while keeping the visual language earthy, tactile, and deeply human.`,
      author: "Adarsh Tiwari",
      readTime: "3 min read",
      featured: false,
    },
  ];

  for (const article of journalData) {
    await db
      .insert(journalArticles)
      .values(article)
      .onConflictDoUpdate({
        target: journalArticles.slug,
        set: {
          title: article.title,
          category: article.category,
          excerpt: article.excerpt,
          content: article.content,
          author: article.author,
          readTime: article.readTime,
          featured: article.featured,
        },
      });
  }

  // 4. Seed initial sample enquiry if table is empty
  const existingEnquiries = await db.select().from(enquiries);
  if (existingEnquiries.length === 0) {
    await db.insert(enquiries).values([
      {
        fullName: "Meera Deshmukh",
        organisation: "Sahyadri Heritage Foundation",
        email: "meera@sahyadriheritage.org",
        phone: "+91 98200 11223",
        category: "Institutional Collaboration",
        projectName: "Deccan Folk Instrument Archive Film",
        description: "Looking to commission a 35-minute documentary film documenting traditional percussion makers across western Maharashtra.",
        budgetRange: "₹15L – ₹30L",
        timeline: "Q3 2026",
        status: "Under Review",
      },
      {
        fullName: "Rohan Kulkarni",
        organisation: "Banyan Tree Films",
        email: "rohan@banyantreefilms.in",
        phone: "+91 98190 44556",
        category: "Producer / Production Partnership",
        projectName: "Monsoon Postcards Co-Production",
        description: "Interested in reviewing the private pitch deck and financing structure for Monsoon Postcards.",
        budgetRange: "Co-Production",
        timeline: "Immediate",
        status: "New",
      },
    ]);
  }

  console.log("Seed completed successfully.");
  await pool.end();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
