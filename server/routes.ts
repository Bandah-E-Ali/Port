import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema, insertContactSchema, loginSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import { authenticateToken } from "./middleware/auth";
import { sendTelegramMessage } from "./services/telegram";
import { uploadFile } from "./services/upload";

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint for deployment platforms
  app.get('/api/health', (req, res) => {
    res.status(200).json({ 
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Bandaheali Portfolio API'
    });
  });

  // Auth routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      
      const admin = await storage.getAdminByEmail(email);
      if (!admin) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      const validPassword = await bcrypt.compare(password, admin.passwordHash);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      const token = jwt.sign({ adminId: admin.id }, JWT_SECRET, { expiresIn: '24h' });
      
      res.cookie('auth-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      });
      
      res.json({ admin: { id: admin.id, name: admin.name, email: admin.email } });
    } catch (error) {
      res.status(400).json({ message: "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie('auth-token');
    res.json({ message: "Logged out successfully" });
  });

  app.get("/api/auth/me", authenticateToken, async (req, res) => {
    try {
      const admin = await storage.getAdmin(req.adminId!);
      if (!admin) {
        return res.status(404).json({ message: "Admin not found" });
      }
      res.json({ admin: { id: admin.id, name: admin.name, email: admin.email } });
    } catch (error) {
      res.status(500).json({ message: "Failed to get admin info" });
    }
  });

  // Public project routes
  app.get("/api/projects", async (req, res) => {
    try {
      const featured = req.query.featured === 'true';
      const projects = featured 
        ? await storage.getFeaturedProjects()
        : await storage.getProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  // Admin project routes
  app.post("/api/admin/projects", authenticateToken, upload.single('image'), async (req, res) => {
    try {
      const projectData = insertProjectSchema.parse({
        ...req.body,
        tags: req.body.tags ? JSON.parse(req.body.tags) : [],
        featured: req.body.featured === 'true',
      });

      let imageUrl = projectData.imageUrl;
      if (req.file) {
        imageUrl = await uploadFile(req.file);
      }

      const project = await storage.createProject({
        ...projectData,
        imageUrl,
      });
      
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ message: "Failed to create project" });
    }
  });

  app.put("/api/admin/projects/:id", authenticateToken, upload.single('image'), async (req, res) => {
    try {
      const projectData = insertProjectSchema.partial().parse({
        ...req.body,
        tags: req.body.tags ? JSON.parse(req.body.tags) : undefined,
        featured: req.body.featured ? req.body.featured === 'true' : undefined,
      });

      let imageUrl = projectData.imageUrl;
      if (req.file) {
        imageUrl = await uploadFile(req.file);
      }

      const project = await storage.updateProject(req.params.id, {
        ...projectData,
        imageUrl,
      });
      
      res.json(project);
    } catch (error) {
      res.status(400).json({ message: "Failed to update project" });
    }
  });

  app.delete("/api/admin/projects/:id", authenticateToken, async (req, res) => {
    try {
      await storage.deleteProject(req.params.id);
      res.json({ message: "Project deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete project" });
    }
  });

  // Contact routes
  app.post("/api/contact", upload.single('attachment'), async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      
      let attachmentUrl = undefined;
      if (req.file) {
        attachmentUrl = await uploadFile(req.file);
      }

      const contact = await storage.createContact({
        ...contactData,
        attachmentUrl,
      });

      // Send to Telegram if configured
      const telegramSent = await sendTelegramMessage(
        `<b>New Contact</b>\nName: ${contact.name}\nEmail: ${contact.email}\nSubject: ${contact.subject}\nMessage: ${contact.message}`,
        contact.id
      );

      await storage.updateContactTelegramStatus(contact.id, telegramSent);
      
      res.status(201).json({ 
        message: "Message sent — I'll reply on Telegram when token is active.",
        contact: { id: contact.id }
      });
    } catch (error) {
      res.status(400).json({ message: "Failed to send message" });
    }
  });

  // Admin contact routes
  app.get("/api/admin/contacts", authenticateToken, async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });

  app.patch("/api/admin/contacts/:id/read", authenticateToken, async (req, res) => {
    try {
      await storage.markContactRead(req.params.id);
      res.json({ message: "Contact marked as read" });
    } catch (error) {
      res.status(500).json({ message: "Failed to mark contact as read" });
    }
  });

  // Admin stats
  app.get("/api/admin/stats", authenticateToken, async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
