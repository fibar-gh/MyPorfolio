const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('../config/db');
const User = require('../models/User');
const Project = require('../models/Project');

const sampleProjects = [
  {
    title: 'Premium MERN Portfolio',
    description: 'A recruiter-ready portfolio with JWT admin dashboard, dynamic MongoDB projects, contact messages, and animated React UI.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    githubLink: 'https://github.com/yourusername/mern-portfolio',
    liveLink: 'https://your-portfolio.vercel.app',
    featured: true
  },
  {
    title: 'Client Project CRM',
    description: 'A dashboard-style application for tracking client projects, messages, and delivery status with protected admin access.',
    technologies: ['React.js', 'Express.js', 'Mongoose', 'CSS Grid'],
    githubLink: 'https://github.com/yourusername/client-crm',
    liveLink: 'https://example.com',
    featured: false
  }
];

async function seed() {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || 'admin@example.com';
  const existingUser = await User.findOne({ email });

  if (!existingUser) {
    await User.create({
      name: process.env.ADMIN_NAME || 'Portfolio Admin',
      email,
      password: process.env.ADMIN_PASSWORD || 'ChangeMe123!'
    });
    console.log(`Admin created: ${email}`);
  } else {
    console.log(`Admin already exists: ${email}`);
  }

  const count = await Project.countDocuments();
  if (!count) {
    await Project.insertMany(sampleProjects);
    console.log('Sample projects inserted.');
  }

  process.exit(0);
}

seed().catch(error => {
  console.error(error);
  process.exit(1);
});
