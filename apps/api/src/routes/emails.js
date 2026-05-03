import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from '../utils/logger.js';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// In-memory storage for emails
let emailsStore = [];

// POST /emails - Accepts email and stores it
router.post('/', async (req, res) => {
  const { email } = req.body;
  
  // Input validation
  if (!email) {
    return res.status(400).json({ error: 'Email field is required' });
  }
  
  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  
  // Create email record with timestamp
  const emailRecord = {
    id: `email_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    email,
    timestamp: new Date().toISOString(),
  };
  
  // Store in memory
  emailsStore.push(emailRecord);
  
  // Also append to file for persistence
  const emailsPath = path.join(__dirname, '../../data/emails.json');
  
  try {
    let existingEmails = [];
    try {
      const fileContent = await fs.readFile(emailsPath, 'utf-8');
      existingEmails = JSON.parse(fileContent);
    } catch (error) {
      // File doesn't exist yet, start with empty array
      existingEmails = [];
    }
    
    existingEmails.push(emailRecord);
    await fs.writeFile(emailsPath, JSON.stringify(existingEmails, null, 2), 'utf-8');
  } catch (error) {
    logger.error(`Failed to persist email to file: ${error.message}`);
    // Continue anyway - email is stored in memory
  }
  
  logger.info(`Email stored: ${email}`);
  res.status(201).json({
    success: true,
    message: 'Email stored successfully',
    id: emailRecord.id,
  });
});

export default router;