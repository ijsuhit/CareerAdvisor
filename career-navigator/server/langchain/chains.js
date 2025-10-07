// ✏️ CUSTOMIZE THIS
const { OpenAI } = require('langchain/llms/openai');
const HNSWLib = require('langchain/vectorstores/hnswlib');
// Required: Replace file paths with actual load logic or mock data as needed
// const jobDescriptions = require('../data/job_descriptions.csv');
// const courses = require('../data/course_catalog.csv');
// const skillsDatabase = require('../data/skills_database.json');
// const salaryData = require('../data/salary_data.csv');
// const stories = require('../data/transition_stories.txt');

async function generateRoadmap(currentRole, dreamJob, city) {
  // --- SAMPLE hardcoded data for demonstration, replace with real RAG calls as needed ---
  const skillGap = {
    currentSkills: ['SQL', 'Wireframing', 'Communication', 'Stakeholder Management'],
    neededSkills: ['Product Analytics', 'Advanced SQL', 'Figma/UI Design', 'Experimentation'],
    transferableSkills: ['Engineering Mindset', 'User Empathy', 'Cross-team Collaboration']
  };

  const roadmap = [
    { number: 1, focus: 'Product Management Fundamentals', courses: ['Digital PM Course', 'Inspired by Marty Cagan'], projects: ['Product teardown'], hours: 6 },
    { number: 2, focus: 'Basic SQL + Analytics', courses: ['SQLBolt', 'Mode Analytics'], projects: ['Analyze e-commerce dataset'], hours: 6 },
    { number: 3, focus: 'Advanced Analytics + A/B Testing', courses: ['Mixpanel University', 'Reforge PM'], projects: ['Funnel analysis project'], hours: 6 },
    { number: 4, focus: 'UI Wireframing (Figma)', courses: ['Figma crash course'], projects: ['Redesign checkout flow'], hours: 8 },
    { number: 5, focus: 'Portfolio Assembly', courses: [], projects: ['Build LinkedIn case studies'], hours: 4 },
    { number: 6, focus: 'Interview Prep & Job Applications', courses: ['Cracking the PM Interview'], projects: ['Mock interviews', 'Apply to jobs'], hours: 4 }
  ];

  const jobSearch = {
    when: 'Month 5',
    targetCompanies: ['Razorpay', 'Cred', 'Swiggy', 'fast-growing startups'],
    salaryRange: '₹12L–25L (Bangalore, Mumbai)',
    networking: 'Attend PM mentorship events, use LinkedIn outreach, build personal portfolio'
  };

  const uniqueAngle = {
    background: 'Engineering background shows ability to tackle product tech challenges',
    pitch: 'My hands-on engineering and analysis experience lets me solve real customer problems and communicate effectively with dev teams.'
  };

  return {
    skillGap,
    roadmap,
    jobSearch,
    uniqueAngle
  };
}
module.exports = { generateRoadmap };
