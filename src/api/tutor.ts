import { ChatMessage } from '../types';

export async function askTutor(prompt: string, courseContext: string): Promise<string> {
  const response = await fetch('/api/ai/tutor', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt, courseContext }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch AI response');
  }

  const data = await response.json();
  return data.content;
}

export async function generateRoadmap(goal: string): Promise<any> {
  const response = await fetch('/api/ai/roadmap', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ goal }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to generate roadmap');
  }

  return response.json();
}
