import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from '../utils/logger.js';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// GET /resources - Returns all resources
router.get('/', async (req, res) => {
  const resourcesPath = path.join(__dirname, '../../data/resources.json');
  
  const fileContent = await fs.readFile(resourcesPath, 'utf-8');
  const resources = JSON.parse(fileContent);
  
  logger.info(`Returned ${resources.length} resources`);
  res.json(resources);
});

export default router;