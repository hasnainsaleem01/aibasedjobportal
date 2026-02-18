import pdf from 'pdf-parse';
import mammoth from 'mammoth';
import fs from 'fs/promises';

/**
 * CV Parser Service
 * Extracts structured data from PDF/DOCX files
 */
class CVParser {
  /**
   * Main parsing function
   */
  async parseCV(filePath, fileExtension) {
    try {
      let text = '';

      // Extract text based on file type
      if (fileExtension === '.pdf') {
        text = await this.parsePDF(filePath);
      } else if (fileExtension === '.docx' || fileExtension === '.doc') {
        text = await this.parseDOCX(filePath);
      } else {
        throw new Error('Unsupported file format');
      }

      // Extract structured data from text
      const structuredData = this.extractData(text);

      return structuredData;
    } catch (error) {
      console.error('Error parsing CV:', error);
      throw new Error('Failed to parse CV');
    }
  }

  /**
   * Parse PDF file
   */
  async parsePDF(filePath) {
    try {
      const dataBuffer = await fs.readFile(filePath);
      const data = await pdf(dataBuffer);
      return data.text;
    } catch (error) {
      throw new Error('Failed to parse PDF: ' + error.message);
    }
  }

  /**
   * Parse DOCX file
   */
  async parseDOCX(filePath) {
    try {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    } catch (error) {
      throw new Error('Failed to parse DOCX: ' + error.message);
    }
  }

  /**
   * Extract structured data from text
   */
  extractData(text) {
    const data = {
      technicalSkills: this.extractTechnicalSkills(text),
      softSkills: this.extractSoftSkills(text),
      education: this.extractEducation(text),
      certifications: this.extractCertifications(text),
      experience: this.extractExperience(text),
      totalYearsOfExperience: this.calculateTotalExperience(text),
      projects: this.extractProjects(text),
      languages: this.extractLanguages(text),
      contact: this.extractContact(text),
      summary: this.extractSummary(text),
    };

    return data;
  }

  /**
   * Extract technical skills
   */
  extractTechnicalSkills(text) {
    const skills = [];
    const textLower = text.toLowerCase();

    // Common technical skills database
    const techSkillsDB = [
      // Programming Languages
      'javascript', 'python', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'rust', 'swift',
      'kotlin', 'typescript', 'r', 'matlab', 'scala', 'perl', 'dart',
      
      // Web Technologies
      'html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask',
      'spring', 'asp.net', 'jquery', 'bootstrap', 'tailwind', 'sass', 'webpack', 'vite',
      
      // Mobile Development
      'react native', 'flutter', 'android', 'ios', 'xamarin',
      
      // Databases
      'mongodb', 'mysql', 'postgresql', 'oracle', 'sql server', 'redis', 'cassandra',
      'dynamodb', 'firebase', 'sqlite',
      
      // Cloud & DevOps
      'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'gitlab', 'github actions',
      'terraform', 'ansible', 'ci/cd',
      
      // Data Science & ML
      'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn',
      'pandas', 'numpy', 'data analysis', 'nlp', 'computer vision',
      
      // Others
      'git', 'restful api', 'graphql', 'microservices', 'agile', 'scrum', 'linux',
      'blockchain', 'solidity', 'web3',
    ];

    // Find skills in text
    techSkillsDB.forEach(skill => {
      if (textLower.includes(skill)) {
        skills.push({
          name: skill,
          proficiency: this.estimateProficiency(text, skill),
        });
      }
    });

    // Remove duplicates
    const uniqueSkills = skills.filter((skill, index, self) =>
      index === self.findIndex(s => s.name === skill.name)
    );

    return uniqueSkills;
  }

  /**
   * Estimate proficiency based on context
   */
  estimateProficiency(text, skill) {
    const textLower = text.toLowerCase();
    
    if (textLower.includes(`expert in ${skill}`) || textLower.includes(`expert ${skill}`)) {
      return 'Expert';
    }
    if (textLower.includes(`advanced ${skill}`) || textLower.includes(`proficient in ${skill}`)) {
      return 'Advanced';
    }
    if (textLower.includes(`beginner ${skill}`) || textLower.includes(`basic ${skill}`)) {
      return 'Beginner';
    }
    
    return 'Intermediate'; // Default
  }

  /**
   * Extract soft skills
   */
  extractSoftSkills(text) {
    const skills = [];
    const textLower = text.toLowerCase();

    const softSkillsDB = [
      'leadership', 'communication', 'teamwork', 'problem solving', 'critical thinking',
      'time management', 'adaptability', 'creativity', 'collaboration', 'analytical',
      'project management', 'presentation', 'negotiation', 'conflict resolution',
      'emotional intelligence', 'mentoring', 'decision making',
    ];

    softSkillsDB.forEach(skill => {
      if (textLower.includes(skill)) {
        skills.push(skill);
      }
    });

    return [...new Set(skills)]; // Remove duplicates
  }

  /**
   * Extract education
   */
  extractEducation(text) {
    const education = [];
    
    // Degree patterns
    const degreePatterns = [
      /bachelor['']?s?\s+(?:of\s+)?(?:science|arts|engineering)?\s+in\s+([^\n,.]+)/gi,
      /master['']?s?\s+(?:of\s+)?(?:science|arts|engineering)?\s+in\s+([^\n,.]+)/gi,
      /phd\s+in\s+([^\n,.]+)/gi,
      /b\.?tech\.?\s+in\s+([^\n,.]+)/gi,
      /m\.?tech\.?\s+in\s+([^\n,.]+)/gi,
      /b\.?e\.?\s+in\s+([^\n,.]+)/gi,
      /m\.?e\.?\s+in\s+([^\n,.]+)/gi,
    ];

    degreePatterns.forEach(pattern => {
      const matches = text.matchAll(pattern);
      for (const match of matches) {
        education.push({
          degree: this.normalizeDegree(match[0]),
          field: match[1]?.trim(),
          institution: 'Not specified', // Could be improved with more parsing
          startDate: null,
          endDate: null,
          gpa: null,
        });
      }
    });

    return education;
  }

  /**
   * Normalize degree name
   */
  normalizeDegree(degreeText) {
    const text = degreeText.toLowerCase();
    
    if (text.includes('phd') || text.includes('doctorate')) return 'PhD';
    if (text.includes('master') || text.includes('m.tech') || text.includes('m.e')) return 'Master';
    if (text.includes('bachelor') || text.includes('b.tech') || text.includes('b.e')) return 'Bachelor';
    if (text.includes('associate')) return 'Associate';
    
    return 'Other';
  }

  /**
   * Extract certifications
   */
  extractCertifications(text) {
    const certifications = [];
    
    // Common certification patterns
    const certPatterns = [
      /certified?\s+([^\n,.]+)/gi,
      /certification\s+in\s+([^\n,.]+)/gi,
    ];

    // Well-known certifications
    const knownCerts = [
      'aws certified', 'azure certified', 'pmp', 'scrum master', 'cissp',
      'comptia', 'ccna', 'ccnp', 'oracle certified', 'google certified',
      'microsoft certified', 'salesforce certified',
    ];

    knownCerts.forEach(cert => {
      if (text.toLowerCase().includes(cert)) {
        certifications.push({
          name: cert,
          issuer: 'Not specified',
          issueDate: null,
          expiryDate: null,
          credentialId: null,
        });
      }
    });

    return certifications;
  }

  /**
   * Extract work experience
   */
  extractExperience(text) {
    const experience = [];
    
    // This is simplified - in production, use more sophisticated NLP
    const lines = text.split('\n');
    const experienceSection = this.findSection(lines, ['experience', 'work history', 'employment']);
    
    // Parse experience section
    // This is a basic implementation - could be enhanced
    if (experienceSection) {
      experience.push({
        title: 'Position extracted from CV',
        company: 'Company name',
        location: 'Location',
        startDate: null,
        endDate: null,
        current: false,
        description: experienceSection.substring(0, 200),
        achievements: [],
      });
    }

    return experience;
  }

  /**
   * Calculate total years of experience
   */
  calculateTotalExperience(text) {
    const textLower = text.toLowerCase();
    
    // Look for experience mentions
    const patterns = [
      /(\d+)\+?\s+years?\s+of\s+experience/gi,
      /experience:\s*(\d+)\+?\s+years?/gi,
    ];

    let maxYears = 0;

    patterns.forEach(pattern => {
      const matches = textLower.matchAll(pattern);
      for (const match of matches) {
        const years = parseInt(match[1]);
        if (years > maxYears) {
          maxYears = years;
        }
      }
    });

    return maxYears;
  }

  /**
   * Extract projects
   */
  extractProjects(text) {
    const projects = [];
    
    // Basic project extraction - can be enhanced
    if (text.toLowerCase().includes('projects')) {
      projects.push({
        name: 'Project extracted from CV',
        description: 'Project description',
        technologies: [],
        url: null,
      });
    }

    return projects;
  }

  /**
   * Extract languages
   */
  extractLanguages(text) {
    const languages = [];
    const textLower = text.toLowerCase();

    const commonLanguages = [
      'english', 'spanish', 'french', 'german', 'chinese', 'japanese',
      'hindi', 'arabic', 'portuguese', 'russian', 'italian', 'urdu',
    ];

    commonLanguages.forEach(lang => {
      if (textLower.includes(lang)) {
        // Try to detect proficiency level near the language mention
        let proficiency = 'Conversational'; // Default value
        
        // Create a regex to find text around the language name
        const langRegex = new RegExp(`${lang}[^.]{0,50}`, 'i');
        const match = text.match(langRegex);
        
        if (match) {
          const context = match[0].toLowerCase();
          
          // Check for proficiency keywords
          if (context.includes('native') || context.includes('mother tongue')) {
            proficiency = 'Native';
          } else if (context.includes('fluent') || context.includes('proficient') || context.includes('advanced')) {
            proficiency = 'Fluent';
          } else if (context.includes('basic') || context.includes('elementary') || context.includes('beginner')) {
            proficiency = 'Basic';
          } else if (context.includes('conversational') || context.includes('intermediate')) {
            proficiency = 'Conversational';
          }
        }
        
        languages.push({
          name: lang.charAt(0).toUpperCase() + lang.slice(1),
          proficiency: proficiency,
        });
      }
    });

    return languages;
  }

  /**
   * Extract contact information
   */
  extractContact(text) {
    const contact = {
      email: null,
      phone: null,
      linkedIn: null,
      github: null,
      portfolio: null,
      location: null,
    };

    // Email
    const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/);
    if (emailMatch) contact.email = emailMatch[0];

    // Phone
    const phoneMatch = text.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
    if (phoneMatch) contact.phone = phoneMatch[0];

    // LinkedIn
    const linkedInMatch = text.match(/linkedin\.com\/in\/[\w-]+/i);
    if (linkedInMatch) contact.linkedIn = linkedInMatch[0];

    // GitHub
    const githubMatch = text.match(/github\.com\/[\w-]+/i);
    if (githubMatch) contact.github = githubMatch[0];

    return contact;
  }

  /**
   * Extract summary/objective
   */
  extractSummary(text) {
    const lines = text.split('\n');
    const summarySection = this.findSection(lines, ['summary', 'objective', 'profile', 'about']);
    
    if (summarySection) {
      return summarySection.substring(0, 500); // First 500 chars
    }

    return null;
  }

  /**
   * Find a section in CV
   */
  findSection(lines, keywords) {
    let sectionText = '';
    let inSection = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].toLowerCase();
      
      if (keywords.some(keyword => line.includes(keyword))) {
        inSection = true;
        continue;
      }

      if (inSection) {
        // Check if we've hit another section
        const sectionHeaders = ['education', 'experience', 'skills', 'projects', 'certifications'];
        if (sectionHeaders.some(header => line.includes(header)) && 
            !keywords.some(keyword => line.includes(keyword))) {
          break;
        }
        
        sectionText += lines[i] + ' ';
      }
    }

    return sectionText.trim();
  }
}

export default new CVParser();
