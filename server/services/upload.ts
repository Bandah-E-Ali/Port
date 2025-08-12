import fs from 'fs';
import path from 'path';

// Simple local file storage - in production, use S3/Cloudinary
export async function uploadFile(file: Express.Multer.File): Promise<string> {
  const uploadDir = path.join(process.cwd(), 'uploads');
  
  // Ensure upload directory exists
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  
  const fileName = `${Date.now()}-${file.originalname}`;
  const filePath = path.join(uploadDir, fileName);
  
  // Move file to permanent location
  fs.renameSync(file.path, filePath);
  
  // Return public URL
  return `/uploads/${fileName}`;
}
