import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from '../utils/logger.js';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Helper function to load challenges data
async function loadChallenges() {
  const challengesPath = path.join(__dirname, '../../data/challenges.json');
  const fileContent = await fs.readFile(challengesPath, 'utf-8');
  return JSON.parse(fileContent);
}

// GET /challenges/random - Returns a random challenge
router.get('/random', async (req, res) => {
  const challenges = await loadChallenges();
  
  if (!challenges || challenges.length === 0) {
    throw new Error('No challenges available');
  }
  
  const randomIndex = Math.floor(Math.random() * challenges.length);
  const randomChallenge = challenges[randomIndex];
  
  logger.info(`Returned random challenge: ${randomChallenge.id}`);
  res.json(randomChallenge);
});

// GET /challenges/daily - Returns a daily rotating challenge (same challenge all day)
router.get('/daily', async (req, res) => {
  const challenges = await loadChallenges();
  
  if (!challenges || challenges.length === 0) {
    throw new Error('No challenges available');
  }
  
  // Use date-based index to ensure same challenge all day
  const today = new Date();
  const dateString = today.toISOString().split('T')[0]; // YYYY-MM-DD
  const dateHash = dateString.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const dailyIndex = dateHash % challenges.length;
  const dailyChallenge = challenges[dailyIndex];
  
  logger.info(`Returned daily challenge for ${dateString}: ${dailyChallenge.id}`);
  res.json(dailyChallenge);
});

// GET /challenges/:id - Returns specific challenge by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  
  if (!id) {
    return res.status(400).json({ error: 'Challenge ID is required' });
  }
  
  const challenges = await loadChallenges();
  const challenge = challenges.find(c => c.id === id);
  
  if (!challenge) {
    throw new Error(`Challenge with ID ${id} not found`);
  }
  
  logger.info(`Returned challenge: ${id}`);
  res.json(challenge);
});

export default router;