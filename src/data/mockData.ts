import { Course } from '../types';

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Full-Stack Web Architect',
    description: 'Master React, Node.js, and PostgreSQL to build professional SaaS applications.',
    category: 'Development',
    instructorId: 'inst1',
    enrollmentCount: 1240,
    isPublished: true,
    price: 4999,
    createdAt: new Date().toISOString()
  },
  {
    id: 'c2',
    title: 'Amazon VA Masterclass',
    description: 'Learn Product Research, Keepa analysis, and Seller Central management from scratch.',
    category: 'Virtual Assistant',
    instructorId: 'inst2',
    enrollmentCount: 850,
    isPublished: true,
    price: 2499,
    createdAt: new Date().toISOString()
  },
  {
    id: 'c3',
    title: 'Digital Freelancing 101',
    description: 'Optimize your Upwork profile and learn how to close 4-figure deals consistently.',
    category: 'Freelancing',
    instructorId: 'inst3',
    enrollmentCount: 2100,
    isPublished: true,
    price: 0,
    createdAt: new Date().toISOString()
  }
];

export const MOCK_LESSONS: Record<string, any[]> = {
  'c1': [
    {
      id: 'l1',
      courseId: 'c1',
      title: 'Introduction to PostgreSQL',
      contentType: 'VIDEO',
      videoUrl: 'https://example.com/video1',
      markdownContent: '## What is PostgreSQL?\nPostgreSQL is a powerful, open source object-relational database system.',
      sortOrder: 1
    },
    {
      id: 'l2',
      courseId: 'c1',
      title: 'Setting up Supabase',
      contentType: 'TEXT',
      markdownContent: '## Getting Started with Supabase\nSupabase is an open source Firebase alternative.',
      sortOrder: 2
    }
  ],
  'c2': [
    {
      id: 'l3',
      courseId: 'c2',
      title: 'Product Research Fundamentals',
      contentType: 'VIDEO',
      videoUrl: 'https://example.com/video3',
      markdownContent: '## Finding Winning Products\nLearn the basics of Amazon product research.',
      sortOrder: 1
    }
  ]
};
