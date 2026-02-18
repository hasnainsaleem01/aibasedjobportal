import axios from 'axios';

/**
 * AI Career Advisor Service
 * Analyzes CV against job requirements and provides honest guidance
 */
class AICareerAdvisor {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.model = 'gpt-4-turbo-preview'; // or 'gpt-3.5-turbo' for cost efficiency
  }

  /**
   * Main analysis function - compares CV with job requirements
   */
  async analyzeJobMatch(cvData, jobData) {
    try {
      // Extract and structure data
      const cvSummary = this.extractCVData(cvData);
      const jobRequirements = this.extractJobRequirements(jobData);

      // Perform gap analysis
      const gapAnalysis = this.performGapAnalysis(cvSummary, jobRequirements);

      // Get AI-powered suggestions
      const aiSuggestions = await this.getAISuggestions(cvSummary, jobRequirements, gapAnalysis);

      // Calculate match score
      const matchScore = this.calculateMatchScore(gapAnalysis);

      // Determine eligibility
      const eligibility = this.determineEligibility(gapAnalysis, matchScore);

      // Generate final advice
      const finalAdvice = this.generateFinalAdvice(eligibility, gapAnalysis, matchScore);

      // Create learning path
      const learningPath = this.createLearningPath(gapAnalysis.missingSkills, aiSuggestions);

      return {
        eligibilityStatus: eligibility,
        overallMatchScore: matchScore,
        matchedSkills: gapAnalysis.matchedSkills,
        missingSkills: gapAnalysis.missingSkills,
        missingQualifications: gapAnalysis.missingQualifications,
        experienceGap: gapAnalysis.experienceGap,
        aiSuggestions: aiSuggestions,
        finalAdvice: finalAdvice,
        learningPath: learningPath,
      };
    } catch (error) {
      console.error('Error in AI analysis:', error);
      throw new Error('Failed to analyze job match');
    }
  }

  /**
   * Extract relevant data from CV
   */
  extractCVData(cvData) {
    const parsedData = cvData.parsedData || {};
    
    return {
      technicalSkills: parsedData.technicalSkills?.map(s => s.name.toLowerCase()) || [],
      softSkills: parsedData.softSkills?.map(s => s.toLowerCase()) || [],
      education: parsedData.education || [],
      certifications: parsedData.certifications?.map(c => c.name) || [],
      totalYearsOfExperience: parsedData.totalYearsOfExperience || 0,
      experience: parsedData.experience || [],
      projects: parsedData.projects || [],
    };
  }

  /**
   * Extract job requirements
   */
  extractJobRequirements(jobData) {
    const requirements = jobData.requirements || {};
    
    return {
      mandatorySkills: requirements.mandatorySkills?.map(s => s.toLowerCase()) || [],
      preferredSkills: requirements.preferredSkills?.map(s => s.toLowerCase()) || [],
      softSkills: requirements.softSkills?.map(s => s.toLowerCase()) || [],
      education: requirements.education || {},
      certifications: requirements.certifications || [],
      minExperience: requirements.minExperience || 0,
      maxExperience: requirements.maxExperience,
    };
  }

  /**
   * Perform comprehensive gap analysis
   */
  performGapAnalysis(cvSummary, jobRequirements) {
    // Analyze technical skills
    const technicalAnalysis = this.analyzeSkills(
      cvSummary.technicalSkills,
      jobRequirements.mandatorySkills,
      jobRequirements.preferredSkills,
      'Technical'
    );

    // Analyze soft skills
    const softSkillsAnalysis = this.analyzeSkills(
      cvSummary.softSkills,
      jobRequirements.softSkills,
      [],
      'Soft'
    );

    // Combine matched and missing skills
    const matchedSkills = [...technicalAnalysis.matched, ...softSkillsAnalysis.matched];
    const missingSkills = [...technicalAnalysis.missing, ...softSkillsAnalysis.missing];

    // Analyze education
    const educationGap = this.analyzeEducation(cvSummary.education, jobRequirements.education);

    // Analyze certifications
    const certificationGap = this.analyzeCertifications(
      cvSummary.certifications,
      jobRequirements.certifications
    );

    // Analyze experience
    const experienceGap = this.analyzeExperience(
      cvSummary.totalYearsOfExperience,
      jobRequirements.minExperience
    );

    // Combine all gaps
    const missingQualifications = [
      ...educationGap,
      ...certificationGap,
    ];

    return {
      matchedSkills,
      missingSkills,
      missingQualifications,
      experienceGap,
    };
  }

  /**
   * Analyze skills matching
   */
  analyzeSkills(userSkills, mandatorySkills, preferredSkills, skillType) {
    const matched = [];
    const missing = [];

    // Check mandatory skills
    mandatorySkills.forEach(skill => {
      const isMatched = userSkills.some(userSkill => 
        this.skillsMatch(userSkill, skill)
      );

      if (isMatched) {
        matched.push({
          name: skill,
          type: skillType,
          importance: 'Mandatory',
        });
      } else {
        missing.push({
          name: skill,
          type: skillType,
          importance: 'Mandatory',
          priority: 'Critical',
        });
      }
    });

    // Check preferred skills
    preferredSkills.forEach(skill => {
      const isMatched = userSkills.some(userSkill => 
        this.skillsMatch(userSkill, skill)
      );

      if (isMatched) {
        matched.push({
          name: skill,
          type: skillType,
          importance: 'Preferred',
        });
      } else {
        missing.push({
          name: skill,
          type: skillType,
          importance: 'Preferred',
          priority: 'Medium',
        });
      }
    });

    return { matched, missing };
  }

  /**
   * Check if two skills match (with fuzzy matching)
   */
  skillsMatch(skill1, skill2) {
    // Direct match
    if (skill1 === skill2) return true;

    // Partial match (e.g., "javascript" matches "js")
    const skill1Lower = skill1.toLowerCase();
    const skill2Lower = skill2.toLowerCase();

    // Common skill aliases
    const aliases = {
      'javascript': ['js', 'ecmascript'],
      'typescript': ['ts'],
      'python': ['py'],
      'react': ['reactjs', 'react.js'],
      'node': ['nodejs', 'node.js'],
      'vue': ['vuejs', 'vue.js'],
      'angular': ['angularjs'],
      'c++': ['cpp', 'cplusplus'],
      'c#': ['csharp'],
    };

    // Check aliases
    for (const [key, values] of Object.entries(aliases)) {
      if (skill1Lower === key && values.includes(skill2Lower)) return true;
      if (skill2Lower === key && values.includes(skill1Lower)) return true;
    }

    // Contains match
    if (skill1Lower.includes(skill2Lower) || skill2Lower.includes(skill1Lower)) {
      return true;
    }

    return false;
  }

  /**
   * Analyze education requirements
   */
  analyzeEducation(userEducation, requiredEducation) {
    const gaps = [];

    if (!requiredEducation || !requiredEducation.required) {
      return gaps;
    }

    const degreeHierarchy = {
      'High School': 1,
      'Associate': 2,
      'Bachelor': 3,
      'Master': 4,
      'PhD': 5,
    };

    const requiredLevel = degreeHierarchy[requiredEducation.degree] || 0;
    const userMaxLevel = Math.max(
      ...userEducation.map(edu => degreeHierarchy[edu.degree] || 0),
      0
    );

    if (userMaxLevel < requiredLevel) {
      gaps.push({
        type: 'Degree',
        required: requiredEducation.degree + (requiredEducation.field ? ` in ${requiredEducation.field}` : ''),
        current: userEducation.length > 0 
          ? userEducation[0].degree + (userEducation[0].field ? ` in ${userEducation[0].field}` : '')
          : 'Not specified',
        gap: `Need ${requiredEducation.degree} degree`,
      });
    }

    return gaps;
  }

  /**
   * Analyze certification requirements
   */
  analyzeCertifications(userCerts, requiredCerts) {
    const gaps = [];

    requiredCerts.forEach(reqCert => {
      if (reqCert.required) {
        const hasCert = userCerts.some(cert => 
          cert.toLowerCase().includes(reqCert.name.toLowerCase())
        );

        if (!hasCert) {
          gaps.push({
            type: 'Certification',
            required: reqCert.name,
            current: 'Not obtained',
            gap: `Missing required certification: ${reqCert.name}`,
          });
        }
      }
    });

    return gaps;
  }

  /**
   * Analyze experience requirements
   */
  analyzeExperience(userYears, requiredYears) {
    const hasGap = userYears < requiredYears;
    const difference = requiredYears - userYears;

    return {
      hasGap: hasGap,
      requiredYears: requiredYears,
      currentYears: userYears,
      difference: hasGap ? difference : 0,
      explanation: hasGap
        ? `You need ${difference} more ${difference === 1 ? 'year' : 'years'} of experience to meet the minimum requirement.`
        : `You meet the experience requirement of ${requiredYears} ${requiredYears === 1 ? 'year' : 'years'}.`,
    };
  }

  /**
   * Calculate overall match score (0-100)
   */
  calculateMatchScore(gapAnalysis) {
    const { matchedSkills, missingSkills, experienceGap } = gapAnalysis;

    // Count mandatory vs preferred
    const mandatoryMatched = matchedSkills.filter(s => s.importance === 'Mandatory').length;
    const mandatoryMissing = missingSkills.filter(s => s.importance === 'Mandatory').length;
    const totalMandatory = mandatoryMatched + mandatoryMissing;

    const preferredMatched = matchedSkills.filter(s => s.importance === 'Preferred').length;
    const preferredMissing = missingSkills.filter(s => s.importance === 'Preferred').length;
    const totalPreferred = preferredMatched + preferredMissing;

    // Weights
    const mandatoryWeight = 60;
    const preferredWeight = 20;
    const experienceWeight = 20;

    // Calculate scores
    let mandatoryScore = totalMandatory > 0 
      ? (mandatoryMatched / totalMandatory) * mandatoryWeight 
      : mandatoryWeight;

    let preferredScore = totalPreferred > 0 
      ? (preferredMatched / totalPreferred) * preferredWeight 
      : preferredWeight;

    let experienceScore = experienceGap.hasGap ? 0 : experienceWeight;

    const totalScore = Math.round(mandatoryScore + preferredScore + experienceScore);

    return Math.min(totalScore, 100);
  }

  /**
   * Determine eligibility status
   */
  determineEligibility(gapAnalysis, matchScore) {
    const { missingSkills, missingQualifications, experienceGap } = gapAnalysis;

    // Count critical missing requirements
    const criticalMissingSkills = missingSkills.filter(
      s => s.importance === 'Mandatory'
    ).length;

    const criticalMissingQuals = missingQualifications.filter(
      q => q.type === 'Degree' || q.type === 'Certification'
    ).length;

    // Decision logic
    if (criticalMissingSkills === 0 && criticalMissingQuals === 0 && !experienceGap.hasGap) {
      return 'Eligible';
    }

    if (criticalMissingSkills > 3 || criticalMissingQuals > 1 || 
        (experienceGap.hasGap && experienceGap.difference > 2)) {
      return 'Not Eligible';
    }

    return 'Partially Eligible';
  }

  /**
   * Generate AI-powered suggestions using OpenAI (or fallback to rule-based)
   */
  async getAISuggestions(cvSummary, jobRequirements, gapAnalysis) {
    // If OpenAI is not configured, use rule-based suggestions
    if (!this.apiKey || this.apiKey === 'your_openai_api_key_here') {
      return this.getRuleBasedSuggestions(gapAnalysis);
    }

    try {
      const prompt = this.buildPromptForAI(cvSummary, jobRequirements, gapAnalysis);
      
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: this.model,
          messages: [
            {
              role: 'system',
              content: 'You are an expert career advisor. Provide honest, actionable guidance to help candidates improve their qualifications before applying to jobs.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 1000,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const aiResponse = response.data.choices[0].message.content;
      return this.parseAISuggestions(aiResponse);
    } catch (error) {
      console.error('Error getting AI suggestions:', error.message);
      // Fallback to rule-based
      return this.getRuleBasedSuggestions(gapAnalysis);
    }
  }

  /**
   * Build prompt for AI
   */
  buildPromptForAI(cvSummary, jobRequirements, gapAnalysis) {
    return `
Analyze this job application scenario and provide specific, actionable recommendations:

CANDIDATE'S PROFILE:
- Technical Skills: ${cvSummary.technicalSkills.join(', ')}
- Years of Experience: ${cvSummary.totalYearsOfExperience}
- Education: ${cvSummary.education.map(e => `${e.degree} in ${e.field}`).join(', ')}
- Certifications: ${cvSummary.certifications.join(', ')}

JOB REQUIREMENTS:
- Required Skills: ${jobRequirements.mandatorySkills.join(', ')}
- Preferred Skills: ${jobRequirements.preferredSkills.join(', ')}
- Minimum Experience: ${jobRequirements.minExperience} years
- Required Education: ${jobRequirements.education.degree || 'Not specified'}

GAP ANALYSIS:
- Missing Mandatory Skills: ${gapAnalysis.missingSkills.filter(s => s.importance === 'Mandatory').map(s => s.name).join(', ')}
- Missing Preferred Skills: ${gapAnalysis.missingSkills.filter(s => s.importance === 'Preferred').map(s => s.name).join(', ')}
- Experience Gap: ${gapAnalysis.experienceGap.explanation}

Provide 3-5 specific suggestions in this format:
1. [Category: Skill/Certification/Education] - [Specific action] - [Estimated time] - [Benefit]

Be honest and direct. Focus on what will truly improve their chances.
`;
  }

  /**
   * Parse AI response into structured suggestions
   */
  parseAISuggestions(aiResponse) {
    // Simple parsing - in production, use more robust parsing
    const suggestions = [];
    const lines = aiResponse.split('\n').filter(line => line.trim());

    lines.forEach((line, index) => {
      if (line.match(/^\d+\./)) {
        suggestions.push({
          category: 'Skill', // Default, can be improved with better parsing
          recommendation: line.replace(/^\d+\.\s*/, '').trim(),
          priority: index < 2 ? 'Critical' : 'High',
          estimatedBenefit: 'Significantly improves job match',
          estimatedTimeToComplete: 'Varies',
        });
      }
    });

    return suggestions.slice(0, 5); // Max 5 suggestions
  }

  /**
   * Rule-based suggestions (fallback when OpenAI is not available)
   */
  getRuleBasedSuggestions(gapAnalysis) {
    const suggestions = [];

    // Prioritize mandatory missing skills with detailed guidance
    const mandatoryMissing = gapAnalysis.missingSkills.filter(
      s => s.importance === 'Mandatory'
    ).slice(0, 3);

    mandatoryMissing.forEach((skill, index) => {
      const skillDetails = this.getDetailedSkillGuidance(skill.name);
      suggestions.push({
        category: 'Skill',
        recommendation: `🎯 CRITICAL: Master ${skill.name}
        
WHY IT'S IMPORTANT:
This is a MANDATORY requirement for this job. Without this skill, your application will likely be rejected immediately.

LEARNING PATH:
${skillDetails.learningPath}

RESOURCES:
${skillDetails.resources}

PROJECTS TO BUILD:
${skillDetails.projects}

HOW TO UPDATE CV:
${skillDetails.cvUpdate}

ESTIMATED TIMELINE: ${this.estimateLearningTime(skill.name)}`,
        priority: 'Critical',
        estimatedBenefit: '🚀 Essential for job eligibility - Makes you a qualified candidate',
        estimatedTimeToComplete: this.estimateLearningTime(skill.name),
      });
    });

    // Add experience gap suggestion with detailed plan
    if (gapAnalysis.experienceGap.hasGap) {
      suggestions.push({
        category: 'Experience',
        recommendation: `⏰ Build ${gapAnalysis.experienceGap.difference} More Years of Experience

CURRENT GAP:
• You have: ${gapAnalysis.experienceGap.currentYears} years
• Required: ${gapAnalysis.experienceGap.requiredYears} years
• Gap: ${gapAnalysis.experienceGap.difference} years

STRATEGIC APPROACH:

1. IMMEDIATE (0-3 months):
   • Build 3-5 substantial portfolio projects
   • Contribute to 2-3 open source projects
   • Take on freelance work (Upwork, Fiverr)
   • Document everything on GitHub

2. SHORT-TERM (3-12 months):
   • Apply for junior/mid-level positions
   • Look for contract or part-time roles
   • Participate in hackathons
   • Create a technical blog/YouTube channel

3. LONG-TERM (1-${gapAnalysis.experienceGap.difference} years):
   • Build progressively complex projects
   • Mentor junior developers
   • Speak at meetups/conferences
   • Get promoted in current role

CV UPDATE STRATEGY:
• Emphasize project complexity over years
• List freelance/contract work
• Highlight impact of your work (numbers!)
• Show continuous learning and growth`,
        priority: 'High',
        estimatedBenefit: '📈 Bridges experience gap - Demonstrates capability',
        estimatedTimeToComplete: `${gapAnalysis.experienceGap.difference} years (accelerate through intensive projects)`,
      });
    }

    // Add qualification suggestions with detailed roadmap
    gapAnalysis.missingQualifications.forEach(qual => {
      suggestions.push({
        category: qual.type === 'Degree' ? 'Education' : qual.type,
        recommendation: `🎓 Obtain ${qual.required}

CURRENT STATUS: ${qual.current}
REQUIRED: ${qual.required}
GAP: ${qual.gap}

OPTIONS TO FULFILL:

${qual.type === 'Degree' ? `
1. TRADITIONAL DEGREE (2-4 years):
   • Enroll in accredited university
   • Consider online programs (WGU, Georgia Tech Online)
   • Part-time evening/weekend programs
   
2. ALTERNATIVE PATHS (6-18 months):
   • Professional certifications (may be accepted)
   • Bootcamp + portfolio (demonstrate equivalent knowledge)
   • Online degrees (Coursera, edX) with university credit
   
3. WORKAROUND (Immediate):
   • Apply to positions that value experience over degrees
   • Build strong portfolio to compensate
   • Network with hiring managers directly
` : `
CERTIFICATION PATH:
   • Official vendor certification
   • Online courses + exam
   • Hands-on labs and practice
   • Join study groups/communities
   
RECOMMENDED PLATFORMS:
   • Coursera, Udemy, Pluralsight
   • Official vendor training
   • Practice exam platforms
`}

CV UPDATE:
• Add "Currently pursuing [qualification]" if enrolled
• Highlight related coursework/projects
• List relevant self-study and certifications`,
        priority: 'High',
        estimatedBenefit: '✅ Meets formal qualification requirements - Essential for application consideration',
        estimatedTimeToComplete: qual.type === 'Degree' ? '2-4 years (or explore alternatives)' : '1-6 months',
      });
    });

    // Add preferred skills with modern approach
    const preferredMissing = gapAnalysis.missingSkills.filter(
      s => s.importance === 'Preferred'
    ).slice(0, 2);

    preferredMissing.forEach(skill => {
      const skillDetails = this.getDetailedSkillGuidance(skill.name);
      suggestions.push({
        category: 'Skill',
        recommendation: `💡 RECOMMENDED: Learn ${skill.name}

COMPETITIVE ADVANTAGE:
This is a PREFERRED skill - having it will make you stand out from other candidates.

QUICK START:
${skillDetails.quickStart}

30-DAY LEARNING PLAN:
Week 1-2: ${skillDetails.week1_2}
Week 3-4: ${skillDetails.week3_4}

BUILD THIS PROJECT:
${skillDetails.quickProject}

ADD TO CV:
• ${skill.name} - [Proficiency Level]
• List in skills section
• Mention in project descriptions
• Include in summary/objective`,
        priority: 'Medium',
        estimatedBenefit: '⭐ Increases competitiveness - Sets you apart from average candidates',
        estimatedTimeToComplete: this.estimateLearningTime(skill.name),
      });
    });

    return suggestions.slice(0, 6); // Return top 6 detailed suggestions
  }

  /**
   * Get detailed guidance for specific skills
   */
  getDetailedSkillGuidance(skillName) {
    const skill = skillName.toLowerCase();
    
    // Programming Languages
    if (skill.includes('typescript') || skill.includes('ts')) {
      return {
        learningPath: '1. Learn JavaScript basics first (if needed)\n2. Understand TypeScript syntax and types\n3. Learn interfaces, generics, and decorators\n4. Practice with real projects',
        resources: '• Official TypeScript Handbook (free)\n• TypeScript Deep Dive book\n• Execute Program TypeScript course\n• Frontend Masters courses',
        projects: '1. Convert existing JavaScript project to TypeScript\n2. Build a type-safe REST API\n3. Create a TypeScript library/package',
        cvUpdate: '• Add "TypeScript" to skills section\n• Mention "Migrated codebase to TypeScript" in project descriptions\n• List type-safe projects in portfolio',
        quickStart: 'Install TypeScript, convert a small JS file, run tsc compiler',
        week1_2: 'Complete official handbook, practice basic types and interfaces',
        week3_4: 'Build a small TypeScript project from scratch',
        quickProject: 'Todo app with full type safety and API integration'
      };
    }
    
    if (skill.includes('python')) {
      return {
        learningPath: '1. Python basics and syntax\n2. OOP concepts in Python\n3. Popular libraries (requests, pandas, etc.)\n4. Web frameworks (Django/Flask)',
        resources: '• Python.org official tutorial\n• Automate the Boring Stuff (free book)\n• Real Python website\n• CS50 Python course',
        projects: '1. Web scraper with BeautifulSoup\n2. REST API with FastAPI\n3. Data analysis with Pandas',
        cvUpdate: '• Python (Proficient) - Web Development, Automation\n• List Python frameworks you know\n• Highlight Python projects',
        quickStart: 'Install Python, write your first script, learn print() and variables',
        week1_2: 'Complete basic syntax, loops, functions, and file I/O',
        week3_4: 'Build a CLI tool or simple web scraper',
        quickProject: 'Weather API CLI tool with error handling'
      };
    }

    if (skill.includes('react')) {
      return {
        learningPath: '1. HTML, CSS, JavaScript foundations\n2. React basics (components, props, state)\n3. Hooks (useState, useEffect, custom hooks)\n4. State management (Context API or Redux)\n5. React Router and deployment',
        resources: '• React.dev official docs\n• FreeCodeCamp React course\n• Scrimba React course\n• Josh Comeau CSS for JavaScript Developers',
        projects: '1. Portfolio website with React\n2. Todo app with local storage\n3. Weather app with API\n4. E-commerce site with cart\n5. Social media dashboard',
        cvUpdate: '• React.js - Component-based UI development\n• List: "Built responsive web apps using React Hooks"\n• Mention specific features: "State management, API integration"',
        quickStart: 'Create React App, build your first component, understand JSX',
        week1_2: 'Master components, props, state, and basic hooks',
        week3_4: 'Build a complete app with API integration and routing',
        quickProject: 'Movie search app using OMDB API with favorites feature'
      };
    }

    if (skill.includes('node') || skill.includes('nodejs')) {
      return {
        learningPath: '1. JavaScript ES6+ features\n2. Node.js fundamentals and npm\n3. Express.js framework\n4. MongoDB/PostgreSQL databases\n5. Authentication and REST APIs\n6. Deployment (Heroku, Vercel)',
        resources: '• Node.js official docs\n• NodeSchool workshops\n• The Net Ninja Node.js course\n• Express.js documentation',
        projects: '1. REST API with CRUD operations\n2. Authentication system (JWT)\n3. File upload service\n4. Real-time chat with Socket.io',
        cvUpdate: '• Node.js - Backend development, REST APIs\n• Express.js - Server-side routing and middleware\n• Built scalable APIs serving X users',
        quickStart: 'Install Node, create server with Express, return "Hello World"',
        week1_2: 'Learn Express routing, middleware, connect to database',
        week3_4: 'Build complete REST API with auth and database',
        quickProject: 'Task management API with user authentication'
      };
    }

    if (skill.includes('aws') || skill.includes('amazon web services')) {
      return {
        learningPath: '1. Cloud computing basics\n2. AWS Core services (EC2, S3, RDS)\n3. IAM and security\n4. Lambda and serverless\n5. Get AWS Certified Cloud Practitioner',
        resources: '• AWS Free Tier account\n• AWS Skill Builder (free)\n• A Cloud Guru courses\n• AWS Certified Solutions Architect path',
        projects: '1. Host static website on S3\n2. Deploy app on EC2\n3. Serverless function with Lambda\n4. Build CI/CD pipeline',
        cvUpdate: '• AWS - EC2, S3, Lambda, RDS\n• AWS Certified Cloud Practitioner (if obtained)\n• Deployed and managed cloud infrastructure',
        quickStart: 'Create AWS account, launch EC2 instance, upload file to S3',
        week1_2: 'Learn EC2, S3, and IAM basics, deploy simple app',
        week3_4: 'Build serverless function, connect database, get certified',
        quickProject: 'Serverless image upload with S3 and Lambda processing'
      };
    }

    if (skill.includes('docker')) {
      return {
        learningPath: '1. Containerization concepts\n2. Dockerfile basics\n3. Docker Compose\n4. Container orchestration intro\n5. Best practices and optimization',
        resources: '• Docker official docs\n• Play with Docker (free labs)\n• Docker Mastery course\n• Docker Hub documentation',
        projects: '1. Containerize existing application\n2. Multi-container app with Docker Compose\n3. Create optimized production images',
        cvUpdate: '• Docker - Containerization and deployment\n• Created Docker images for microservices\n• Reduced deployment time by X%',
        quickStart: 'Install Docker, run hello-world container, explore Docker Hub',
        week1_2: 'Write Dockerfile, build and run containers, use volumes',
        week3_4: 'Use Docker Compose, optimize images, deploy to production',
        quickProject: 'Containerized full-stack app with database and Redis'
      };
    }

    // Generic guidance for other skills
    return {
      learningPath: `1. Learn fundamentals of ${skillName}\n2. Study documentation and tutorials\n3. Build practical projects\n4. Join community and get feedback`,
      resources: `• Official ${skillName} documentation\n• YouTube tutorials\n• Udemy/Coursera courses\n• Stack Overflow and Reddit communities`,
      projects: `1. Beginner project using ${skillName}\n2. Intermediate project with real-world use case\n3. Advanced project showcasing expertise`,
      cvUpdate: `• Add ${skillName} to skills section\n• Mention proficiency level\n• List projects using ${skillName}\n• Quantify impact where possible`,
      quickStart: `Research ${skillName} basics, install required tools, follow a tutorial`,
      week1_2: `Complete fundamentals, understand core concepts and syntax`,
      week3_4: `Build a working project that demonstrates your knowledge`,
      quickProject: `Small functional application using ${skillName}`
    };
  }

  /**
   * Estimate learning time for a skill
   */
  estimateLearningTime(skillName) {
    const complexSkills = ['machine learning', 'ai', 'deep learning', 'data science', 'blockchain'];
    const intermediateSkills = ['react', 'angular', 'vue', 'node', 'python', 'java', 'c++'];
    
    if (complexSkills.some(s => skillName.toLowerCase().includes(s))) {
      return '3-6 months';
    }
    
    if (intermediateSkills.some(s => skillName.toLowerCase().includes(s))) {
      return '1-3 months';
    }
    
    return '2-4 weeks';
  }

  /**
   * Generate final advice
   */
  generateFinalAdvice(eligibility, gapAnalysis, matchScore) {
    const { missingSkills, experienceGap, missingQualifications } = gapAnalysis;

    const mandatoryMissing = missingSkills.filter(s => s.importance === 'Mandatory').length;
    
    if (eligibility === 'Eligible') {
      return `Great news! You meet all the critical requirements for this job with a ${matchScore}% match. Your profile aligns well with what the employer is looking for. You should feel confident applying for this position. Focus on showcasing your relevant experience and projects in your application.`;
    }

    if (eligibility === 'Not Eligible') {
      let advice = `Based on the analysis, you're not yet ready to apply for this job (${matchScore}% match). `;
      
      if (mandatoryMissing > 0) {
        advice += `You're missing ${mandatoryMissing} critical required ${mandatoryMissing === 1 ? 'skill' : 'skills'}: ${missingSkills.filter(s => s.importance === 'Mandatory').map(s => s.name).slice(0, 3).join(', ')}. `;
      }
      
      if (experienceGap.hasGap) {
        advice += `You also need ${experienceGap.difference} more ${experienceGap.difference === 1 ? 'year' : 'years'} of experience. `;
      }

      if (missingQualifications.length > 0) {
        advice += `Additionally, you need: ${missingQualifications[0].required}. `;
      }
      
      advice += `\n\nRecommendation: Focus on building these skills and gaining experience first. Apply to entry-level or junior positions in the meantime, and revisit this opportunity after strengthening your profile. Don't waste time on applications you're unlikely to succeed in - invest that time in learning and building projects.`;
      
      return advice;
    }

    // Partially Eligible
    let advice = `You have a ${matchScore}% match with this job. You meet some requirements, but there are important gaps. `;
    
    if (mandatoryMissing > 0) {
      advice += `You're missing ${mandatoryMissing} required ${mandatoryMissing === 1 ? 'skill' : 'skills'} (${missingSkills.filter(s => s.importance === 'Mandatory').map(s => s.name).slice(0, 2).join(', ')}). `;
    }
    
    advice += `\n\nRecommendation: Before applying, spend 1-3 months building the missing critical skills through online courses, personal projects, or freelance work. This will significantly improve your chances. Once you've gained these skills and can demonstrate them through projects, your application will be much stronger. `;
    
    if (experienceGap.hasGap && experienceGap.difference <= 1) {
      advice += `The experience gap is small, so you can potentially overcome it with strong projects and skills.`;
    }
    
    return advice;
  }

  /**
   * Create a learning path with ordered steps
   */
  createLearningPath(missingSkills, suggestions) {
    const path = [];
    let stepNumber = 1;

    // Prioritize critical skills
    const criticalSkills = missingSkills
      .filter(s => s.importance === 'Mandatory')
      .slice(0, 3);

    criticalSkills.forEach(skill => {
      path.push({
        step: stepNumber++,
        action: `Learn ${skill.name}`,
        resources: this.getSkillResources(skill.name),
        estimatedDuration: this.estimateLearningTime(skill.name),
      });
    });

    // Add suggestions that aren't skills
    suggestions
      .filter(s => s.category !== 'Skill')
      .slice(0, 2)
      .forEach(suggestion => {
        path.push({
          step: stepNumber++,
          action: suggestion.recommendation,
          resources: [],
          estimatedDuration: suggestion.estimatedTimeToComplete,
        });
      });

    return path;
  }

  /**
   * Get learning resources for a skill
   */
  getSkillResources(skillName) {
    const resources = {
      'react': ['React Official Docs', 'freeCodeCamp React Course', 'Udemy React Course'],
      'node': ['Node.js Official Docs', 'The Odin Project', 'Node.js Course on Coursera'],
      'python': ['Python.org Tutorial', 'Automate the Boring Stuff', 'Python for Everybody'],
      'javascript': ['MDN Web Docs', 'JavaScript.info', 'freeCodeCamp'],
      'typescript': ['TypeScript Official Docs', 'TypeScript Course on Udemy'],
      'mongodb': ['MongoDB University', 'MongoDB Official Docs'],
      'sql': ['SQLBolt', 'Mode SQL Tutorial', 'Khan Academy SQL'],
      'default': ['Udemy', 'Coursera', 'freeCodeCamp', 'YouTube tutorials'],
    };

    const key = Object.keys(resources).find(k => skillName.toLowerCase().includes(k));
    return resources[key] || resources['default'];
  }
}

export default new AICareerAdvisor();
