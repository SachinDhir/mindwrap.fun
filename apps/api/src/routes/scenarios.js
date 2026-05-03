import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from '../utils/logger.js';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// GET /scenarios - Returns all scenarios
router.get('/', async (req, res) => {
  const scenariosPath = path.join(__dirname, '../../data/scenarios.json');
  
  const fileContent = await fs.readFile(scenariosPath, 'utf-8');
  const scenarios = JSON.parse(fileContent);
  
  logger.info(`Returned ${scenarios.length} scenarios`);
  res.json(scenarios);
});

export default router;