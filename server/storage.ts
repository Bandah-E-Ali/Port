import { admins, projects, contacts, type Admin, type InsertAdmin, type Project, type InsertProject, type Contact, type InsertContact } from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Admin methods
  getAdmin(id: string): Promise<Admin | undefined>;
  getAdminByEmail(email: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;
  
  // Project methods
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project>;
  deleteProject(id: string): Promise<void>;
  getFeaturedProjects(): Promise<Project[]>;
  
  // Contact methods
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
  markContactRead(id: string): Promise<void>;
  updateContactTelegramStatus(id: string, sent: boolean): Promise<void>;
  getUnreadContactsCount(): Promise<number>;
  
  // Stats
  getStats(): Promise<{
    totalProjects: number;
    totalContacts: number;
    unreadContacts: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getAdmin(id: string): Promise<Admin | undefined> {
    const [admin] = await db.select().from(admins).where(eq(admins.id, id));
    return admin || undefined;
  }

  async getAdminByEmail(email: string): Promise<Admin | undefined> {
    const [admin] = await db.select().from(admins).where(eq(admins.email, email));
    return admin || undefined;
  }

  async createAdmin(admin: InsertAdmin): Promise<Admin> {
    const [newAdmin] = await db.insert(admins).values(admin).returning();
    return newAdmin;
  }

  async getProjects(): Promise<Project[]> {
    return db.select().from(projects).orderBy(desc(projects.createdAt));
  }

  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db.insert(projects).values({
      ...project,
      updatedAt: sql`now()`,
    }).returning();
    return newProject;
  }

  async updateProject(id: string, project: Partial<InsertProject>): Promise<Project> {
    const [updatedProject] = await db
      .update(projects)
      .set({
        ...project,
        updatedAt: sql`now()`,
      })
      .where(eq(projects.id, id))
      .returning();
    return updatedProject;
  }

  async deleteProject(id: string): Promise<void> {
    await db.delete(projects).where(eq(projects.id, id));
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return db
      .select()
      .from(projects)
      .where(eq(projects.featured, true))
      .orderBy(desc(projects.createdAt));
  }

  async getContacts(): Promise<Contact[]> {
    return db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async createContact(contact: InsertContact): Promise<Contact> {
    const [newContact] = await db.insert(contacts).values(contact).returning();
    return newContact;
  }

  async markContactRead(id: string): Promise<void> {
    await db.update(contacts).set({ read: true }).where(eq(contacts.id, id));
  }

  async updateContactTelegramStatus(id: string, sent: boolean): Promise<void> {
    await db.update(contacts).set({ telegramSent: sent }).where(eq(contacts.id, id));
  }

  async getUnreadContactsCount(): Promise<number> {
    const [result] = await db
      .select({ count: sql<number>`count(*)` })
      .from(contacts)
      .where(eq(contacts.read, false));
    return result.count;
  }

  async getStats(): Promise<{
    totalProjects: number;
    totalContacts: number;
    unreadContacts: number;
  }> {
    const [projectCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(projects);
    
    const [contactCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(contacts);
    
    const [unreadCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(contacts)
      .where(eq(contacts.read, false));

    return {
      totalProjects: projectCount.count,
      totalContacts: contactCount.count,
      unreadContacts: unreadCount.count,
    };
  }
}

export const storage = new DatabaseStorage();
