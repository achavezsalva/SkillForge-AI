import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // AI Service Lazy Initialization
  let genAI: any = null;
  const getGenAI = () => {
    if (!genAI) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is not set');
      }
      genAI = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return genAI;
  };

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'SkillForge AI API is online 🚀' });
  });

  // Example AI Tutor Endpoint
  app.post('/api/ai/tutor', async (req, res) => {
    const { prompt, courseContext } = req.body;
    
    try {
      const ai = getGenAI();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { role: 'user', parts: [{ text: `You are the SkillForge AI Tutor. Help the student understand concepts related to: ${courseContext}. 
          Keep explanations clear, encouraging, and industry-focused.
          
          Student: ${prompt}` }] }
        ]
      });
      res.json({ content: response.text });
    } catch (error: any) {
      console.error('AI Tutor Error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  // AI Roadmap Generator Endpoint
  app.post('/api/ai/roadmap', async (req, res) => {
    const { goal } = req.body;
    
    try {
      const ai = getGenAI();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { role: 'user', parts: [{ text: `Generate a structured learning roadmap for the following goal: ${goal}.
          The response must be in JSON format with the following structure:
          {
            "goal": "The goal string",
            "steps": [
              {
                "title": "Step Title",
                "description": "What to learn in this step",
                "estimatedWeeks": 2,
                "resources": ["Resource Name 1", "Resource Name 2"]
              }
            ]
          }
          Be realistic and industry-focused. Provide at least 5 meaningful steps.` }] }
        ],
        config: {
          responseMimeType: "application/json"
        }
      });
      
      const roadmapData = JSON.parse(response.text || '{}');
      res.json(roadmapData);
    } catch (error: any) {
      console.error('AI Roadmap Error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite Middleware for Dev
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SkillForge AI running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
