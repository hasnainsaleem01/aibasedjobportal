import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Job from './models/Job.js';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const sampleJobs = [
  {
    title: 'Full Stack Developer',
    company: 'Tech Innovators Inc',
    location: 'San Francisco, CA',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    description: `We are looking for an experienced Full Stack Developer to join our dynamic team. 
    
You will be responsible for developing and maintaining web applications using modern technologies. The ideal candidate should have strong problem-solving skills and be able to work in a fast-paced environment.

Responsibilities:
- Design and develop scalable web applications
- Write clean, maintainable code
- Collaborate with cross-functional teams
- Participate in code reviews
- Optimize applications for performance`,
    requirements: {
      mandatorySkills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'REST API'],
      preferredSkills: ['TypeScript', 'AWS', 'Docker', 'Git'],
      softSkills: ['Communication', 'Teamwork', 'Problem Solving'],
      education: {
        degree: 'Bachelor',
        field: 'Computer Science',
        required: false,
      },
      minExperience: 3,
      maxExperience: 5,
    },
    salary: {
      min: 90000,
      max: 130000,
      currency: 'USD',
      period: 'Yearly',
    },
    benefits: [
      'Health Insurance',
      'Flexible Working Hours',
      'Remote Work Options',
      'Professional Development Budget',
      'Stock Options',
    ],
    status: 'Open',
  },
  {
    title: 'Junior Frontend Developer',
    company: 'StartUp Labs',
    location: 'Remote',
    jobType: 'Full-time',
    workMode: 'Remote',
    description: `Join our growing startup as a Junior Frontend Developer. This is a great opportunity for someone looking to kickstart their career in web development.

You'll work alongside experienced developers and have the opportunity to learn and grow rapidly.

What You'll Do:
- Build responsive user interfaces
- Implement designs from Figma/Sketch
- Write clean HTML, CSS, and JavaScript
- Learn React and modern frontend tools
- Contribute to code reviews`,
    requirements: {
      mandatorySkills: ['HTML', 'CSS', 'JavaScript'],
      preferredSkills: ['React', 'Git', 'Responsive Design'],
      softSkills: ['Learning Agility', 'Communication'],
      education: {
        degree: 'Bachelor',
        field: 'Computer Science',
        required: false,
      },
      minExperience: 0,
      maxExperience: 2,
    },
    salary: {
      min: 50000,
      max: 70000,
      currency: 'USD',
      period: 'Yearly',
    },
    benefits: [
      'Remote Work',
      'Learning & Development',
      'Flexible Hours',
      'Health Insurance',
    ],
    status: 'Open',
  },
  {
    title: 'Senior React Developer',
    company: 'Digital Solutions Pro',
    location: 'New York, NY',
    jobType: 'Full-time',
    workMode: 'On-site',
    description: `We're seeking a Senior React Developer to lead our frontend development team. You'll architect complex web applications and mentor junior developers.

This role requires deep expertise in React ecosystem and modern frontend technologies.

Key Responsibilities:
- Lead frontend architecture decisions
- Mentor junior and mid-level developers
- Implement complex React applications
- Optimize performance and scalability
- Establish coding standards and best practices`,
    requirements: {
      mandatorySkills: ['React', 'TypeScript', 'Redux', 'JavaScript', 'Webpack'],
      preferredSkills: ['Next.js', 'GraphQL', 'Testing (Jest, RTL)', 'CI/CD'],
      softSkills: ['Leadership', 'Mentoring', 'Communication'],
      education: {
        degree: 'Bachelor',
        field: 'Computer Science',
        required: true,
      },
      certifications: [
        { name: 'AWS Certified Developer', required: false },
      ],
      minExperience: 5,
      maxExperience: 8,
    },
    salary: {
      min: 120000,
      max: 160000,
      currency: 'USD',
      period: 'Yearly',
    },
    benefits: [
      'Health Insurance',
      '401(k) Matching',
      'Gym Membership',
      'Professional Development',
      'Annual Bonus',
    ],
    status: 'Open',
  },
  {
    title: 'Python Backend Developer',
    company: 'Data Dynamics Corp',
    location: 'Austin, TX',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    description: `Looking for a talented Python Backend Developer to build scalable APIs and microservices.

You'll work on exciting projects involving data processing, API development, and system integration.

What We're Looking For:
- Strong Python programming skills
- Experience with Django or Flask
- Database design expertise
- API development experience
- Understanding of scalable architectures`,
    requirements: {
      mandatorySkills: ['Python', 'Django', 'PostgreSQL', 'REST API'],
      preferredSkills: ['FastAPI', 'Redis', 'Docker', 'AWS', 'Celery'],
      softSkills: ['Problem Solving', 'Teamwork'],
      education: {
        degree: 'Bachelor',
        field: 'Computer Science',
        required: false,
      },
      minExperience: 2,
      maxExperience: 4,
    },
    salary: {
      min: 85000,
      max: 115000,
      currency: 'USD',
      period: 'Yearly',
    },
    benefits: [
      'Health Insurance',
      'Remote Work Options',
      'Learning Budget',
      'Stock Options',
    ],
    status: 'Open',
  },
  {
    title: 'DevOps Engineer',
    company: 'Cloud Native Systems',
    location: 'Seattle, WA',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    description: `We're hiring a DevOps Engineer to manage our cloud infrastructure and deployment pipelines.

You'll work with cutting-edge technologies and help build reliable, scalable systems.

Responsibilities:
- Manage AWS/Azure infrastructure
- Build CI/CD pipelines
- Implement monitoring and alerting
- Optimize system performance
- Ensure security best practices`,
    requirements: {
      mandatorySkills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
      preferredSkills: ['Terraform', 'Ansible', 'Jenkins', 'Python', 'Monitoring Tools'],
      softSkills: ['Problem Solving', 'Communication'],
      education: {
        degree: 'Bachelor',
        field: 'Computer Science',
        required: false,
      },
      certifications: [
        { name: 'AWS Certified Solutions Architect', required: true },
      ],
      minExperience: 3,
      maxExperience: 6,
    },
    salary: {
      min: 110000,
      max: 145000,
      currency: 'USD',
      period: 'Yearly',
    },
    benefits: [
      'Health Insurance',
      'Retirement Plan',
      'Flexible Hours',
      'Certification Reimbursement',
      'Stock Options',
    ],
    status: 'Open',
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing jobs (optional)
    await Job.deleteMany({});
    console.log('🗑️  Cleared existing jobs');

    // Create admin user if doesn't exist
    const adminExists = await User.findOne({ email: 'admin@jobportal.com' });
    
    let adminUser;
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@jobportal.com',
        password: hashedPassword,
        role: 'admin',
      });
      console.log('✅ Admin user created (admin@jobportal.com / admin123)');
    } else {
      adminUser = adminExists;
      console.log('ℹ️  Admin user already exists');
    }

    // Create employer user if doesn't exist
    const employerExists = await User.findOne({ email: 'employer@jobportal.com' });
    
    let employerUser;
    if (!employerExists) {
      const hashedPassword = await bcrypt.hash('employer123', 10);
      employerUser = await User.create({
        name: 'Employer User',
        email: 'employer@jobportal.com',
        password: hashedPassword,
        role: 'employer',
      });
      console.log('✅ Employer user created (employer@jobportal.com / employer123)');
    } else {
      employerUser = employerExists;
      console.log('ℹ️  Employer user already exists');
    }

    // Insert jobs with employer as postedBy
    const jobsWithEmployer = sampleJobs.map(job => ({
      ...job,
      postedBy: employerUser._id,
    }));

    const insertedJobs = await Job.insertMany(jobsWithEmployer);
    console.log(`✅ Inserted ${insertedJobs.length} sample jobs`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('   Admin: admin@jobportal.com / admin123');
    console.log('   Employer: employer@jobportal.com / employer123');
    console.log('\n💡 Create a regular user account through the UI to test job seeker features.');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
