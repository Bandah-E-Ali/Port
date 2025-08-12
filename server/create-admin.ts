#!/usr/bin/env tsx

import { db } from "./db";
import { admins } from "@shared/schema";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";

async function createAdmin() {
  console.log("👤 Creating admin user...");

  const email = process.argv[2];
  const password = process.argv[3];
  const name = process.argv[4] || "Admin";

  if (!email || !password) {
    console.error("❌ Usage: tsx server/create-admin.ts <email> <password> [name]");
    console.error("   Example: tsx server/create-admin.ts admin@bandaheali.com mypassword123 'Bandaheali'");
    process.exit(1);
  }

  try {
    // Check if admin already exists
    const [existingAdmin] = await db.select().from(admins).where(eq(admins.email, email));
    
    if (existingAdmin) {
      console.log(`⚠️ Admin with email ${email} already exists`);
      
      // Update password
      const passwordHash = await bcrypt.hash(password, 10);
      await db.update(admins)
        .set({ passwordHash, name })
        .where(eq(admins.email, email));
      
      console.log("✅ Admin password updated successfully");
    } else {
      // Create new admin
      const passwordHash = await bcrypt.hash(password, 10);
      
      await db.insert(admins).values({
        name,
        email,
        passwordHash,
      });
      
      console.log("✅ Admin created successfully:");
    }
    
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);
    console.log(`   Name: ${name}`);
    
  } catch (error) {
    console.error("❌ Error creating admin:", error);
    process.exit(1);
  }
}

createAdmin().then(() => process.exit(0));
