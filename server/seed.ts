import { db } from "./db";
import { projects, admins } from "@shared/schema";
import bcrypt from "bcrypt";

const exampleProjects = [
  {
    title: "EDITH-MD (WhatsApp Bot)",
    description: "WhatsApp bot built with Baileys — features plugins, session management, auto reactions, and deployment tooling.",
    imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    repoUrl: "https://github.com/BANDAH-e-Ali/Edith-MD",
    liveUrl: null,
    tags: ["whatsapp-bot", "baileys", "nodejs", "automation"],
    featured: true
  },
  {
    title: "PairSite",
    description: "Pairing site for EDITH-MD. Allows users to pair via web for bot connection.",
    imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    repoUrl: null,
    liveUrl: "https://pair-clcy.onrender.com/",
    tags: ["pairing", "web", "render"],
    featured: true
  },
  {
    title: "Free VPS by Bandaheali",
    description: "A free VPS info site and deployment portal.",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    repoUrl: null,
    liveUrl: "https://free-vps-by-bandaheali.koyeb.app",
    tags: ["vps", "hosting", "koyeb"],
    featured: false
  }
];

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Check if projects already exist
    const existingProjects = await db.select().from(projects);
    
    if (existingProjects.length === 0) {
      console.log("📦 Adding example projects...");
      await db.insert(projects).values(exampleProjects);
      console.log("✅ Example projects added successfully");
    } else {
      console.log("📦 Projects already exist, skipping...");
    }

    // Check if admin exists
    const existingAdmins = await db.select().from(admins);
    
    if (existingAdmins.length === 0) {
      console.log("👤 Creating default admin user...");
      const defaultPassword = process.env.ADMIN_PASSWORD || "bandaheali123";
      const passwordHash = await bcrypt.hash(defaultPassword, 10);
      
      await db.insert(admins).values({
        name: "Bandaheali",
        email: process.env.ADMIN_EMAIL || "admin@bandaheali.com",
        passwordHash,
      });
      
      console.log("✅ Default admin created:");
      console.log(`   Email: ${process.env.ADMIN_EMAIL || "admin@bandaheali.com"}`);
      console.log(`   Password: ${defaultPassword}`);
    } else {
      console.log("👤 Admin user already exists, skipping...");
    }

    console.log("🎉 Database seeding completed successfully!");
    
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seed().then(() => process.exit(0));
}

export { seed };
