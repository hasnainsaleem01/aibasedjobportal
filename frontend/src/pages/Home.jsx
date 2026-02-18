import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Home = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweo0_-E8NsC_jUAaEgWyZ0cZnQ9Aflt-eHJZIBcDqd1dh6Cp5PCU8ynBFa2eU4WAKK6a1eGv7neSLVxx0yXPFU1d4Npqi3kZie-yG5qpq_kWQDaQqNpjsyemeflphsCzgtCs4C4sQQ=s1360-w1360-h1020-rw" 
            alt="MNSUET University" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Light Overlay for text readability while keeping image visible */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-blue-800/35 to-blue-700/30"></div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-blue-400 rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/30 backdrop-blur-md rounded-full text-white font-semibold mb-6 animate-bounce drop-shadow-xl border border-white/40">
    
              <span>AI-Powered Career Acceleration</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-2xl">
              Land Your Dream Job<br />
              <span className="bg-gradient-to-r from-yellow-300 to-yellow-400 text-transparent bg-clip-text drop-shadow-lg">
                with AI Guidance
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white mb-10 max-w-3xl mx-auto leading-relaxed drop-shadow-lg font-semibold">
              Upload your CV, discover perfect matches, and get personalized AI recommendations 
              to bridge your skill gaps before applying. Transform your job search today!
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              <Link
                to="/register"
                className="group bg-white text-blue-700 px-10 py-5 rounded-xl text-lg font-bold hover:bg-yellow-300 transition transform hover:scale-105 shadow-2xl"
              >
                <span className="flex items-center justify-center">
                  Get Started Free
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
              <Link
                to="/jobs"
                className="bg-blue-800/50 backdrop-blur-sm text-white px-10 py-5 rounded-xl text-lg font-bold hover:bg-blue-800/70 transition border-2 border-white/30 shadow-2xl"
              >
                Browse Jobs
              </Link>
            </div>

            {/* Social Proof */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-white">
              <div className="text-center bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <div className="text-3xl font-bold drop-shadow-lg">1000+</div>
                <div className="text-sm drop-shadow-md">Active Users</div>
              </div>
              <div className="hidden sm:block h-12 w-px bg-white/30"></div>
              <div className="text-center bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <div className="text-3xl font-bold drop-shadow-lg">500+</div>
                <div className="text-sm drop-shadow-md">Jobs Posted</div>
              </div>
              <div className="hidden sm:block h-12 w-px bg-white/30"></div>
              <div className="text-center bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl">
                <div className="text-3xl font-bold drop-shadow-lg">95%</div>
                <div className="text-sm drop-shadow-md">Match Accuracy</div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Our AI Job Portal?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powered by advanced AI to make your job search smarter, faster, and more effective
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Feature 1 */}
            <div className="group relative bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200 rounded-full filter blur-3xl opacity-50 group-hover:opacity-75 transition"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 transform group-hover:rotate-6 transition">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart CV Analysis</h3>
                <p className="text-gray-600 leading-relaxed">
                  Upload your CV in PDF or DOCX format. Our AI instantly extracts your skills, experience, 
                  education, and certifications with 95% accuracy.
                </p>
                <div className="mt-6 flex items-center text-indigo-600 font-semibold">
                  <span>Learn more</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-2xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-200 rounded-full filter blur-3xl opacity-50 group-hover:opacity-75 transition"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 transform group-hover:rotate-6 transition">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Intelligent Matching</h3>
                <p className="text-gray-600 leading-relaxed">
                  AI compares your profile with job requirements, calculates match scores, and shows 
                  exactly which mandatory and preferred skills you're missing.
                </p>
                <div className="mt-6 flex items-center text-green-600 font-semibold">
                  <span>Learn more</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-gradient-to-br from-blue-50 to-cyan-100 p-8 rounded-2xl hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full filter blur-3xl opacity-50 group-hover:opacity-75 transition"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 transform group-hover:rotate-6 transition">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Personalized Guidance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Get detailed learning paths, course recommendations, 30-day skill plans, and 
                  project ideas to close your skill gaps before applying.
                </p>
                <div className="mt-6 flex items-center text-blue-600 font-semibold">
                  <span>Learn more</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-2 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="font-bold text-gray-900 mb-2">Job Recommendations</h4>
              <p className="text-sm text-gray-600">AI suggests jobs that match your profile</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <div className="text-3xl mb-3">📊</div>
              <h4 className="font-bold text-gray-900 mb-2">Gap Analysis</h4>
              <p className="text-sm text-gray-600">See exactly what you need to learn</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <div className="text-3xl mb-3">🚀</div>
              <h4 className="font-bold text-gray-900 mb-2">Career Roadmap</h4>
              <p className="text-sm text-gray-600">Step-by-step guidance to achieve goals</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <div className="text-3xl mb-3">📈</div>
              <h4 className="font-bold text-gray-900 mb-2">Progress Tracking</h4>
              <p className="text-sm text-gray-600">Monitor your skill development journey</p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get matched with your dream job in 4 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl">
                  1
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Upload Your CV</h3>
                <p className="text-gray-600">
                  Simply upload your resume in PDF or DOCX format. Our AI will parse it instantly.
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 border-t-2 border-dashed border-gray-300"></div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl">
                  2
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Browse Jobs</h3>
                <p className="text-gray-600">
                  Explore thousands of job openings or check your AI-powered recommendations.
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 border-t-2 border-dashed border-gray-300"></div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl">
                  3
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Get AI Analysis</h3>
                <p className="text-gray-600">
                  See your match score, missing skills, and personalized guidance for each job.
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 border-t-2 border-dashed border-gray-300"></div>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-xl">
                4
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Improve & Apply</h3>
              <p className="text-gray-600">
                Follow AI recommendations, bridge skill gaps, and apply with confidence.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Stop Applying Blindly.<br />
                <span className="text-blue-700">Start Applying Smart.</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Most job seekers waste time applying to jobs they're not qualified for. 
                Our AI tells you exactly what you need to learn before you apply, 
                saving you time and increasing your chances of success.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Know Before You Apply</h4>
                    <p className="text-gray-600">See exactly which skills and certifications you're missing for each job</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Personalized Learning Paths</h4>
                    <p className="text-gray-600">Get step-by-step guidance, courses, and resources tailored to your goals</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Track Your Progress</h4>
                    <p className="text-gray-600">Monitor your skill development and watch your match scores improve</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 mb-4 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="flex items-center mt-6">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 mr-4">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full" style={{width: '75%'}}></div>
                      </div>
                      <span className="text-2xl font-bold text-green-600">75%</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-lg">
                    <div className="text-3xl mb-2">🎯</div>
                    <div className="text-sm text-gray-600">Skills Matched</div>
                    <div className="text-2xl font-bold text-blue-700">12/16</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-lg">
                    <div className="text-3xl mb-2">📈</div>
                    <div className="text-sm text-gray-600">Match Score</div>
                    <div className="text-2xl font-bold text-green-600">75%</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full filter blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-24 bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Join thousands of job seekers who are using AI to accelerate their careers. 
            Start your journey today - it's completely free!
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
            <Link
              to="/register"
              className="group bg-white text-blue-700 px-12 py-5 rounded-xl text-lg font-bold hover:bg-yellow-300 transition transform hover:scale-105 shadow-2xl"
            >
              <span className="flex items-center justify-center">
                Create Free Account
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <Link
              to="/jobs"
              className="bg-transparent text-white px-12 py-5 rounded-xl text-lg font-bold hover:bg-white/10 transition border-2 border-white backdrop-blur-sm"
            >
              Explore Jobs First
            </Link>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 text-white/90 text-sm">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Free Forever</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Setup in 2 Minutes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
