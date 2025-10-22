import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Star, Users, TrendingUp, Award } from 'lucide-react';

const Hero = () => {
  const [formData, setFormData] = useState({
    experience: '',
    topic: '',
    name: '',
    phone: '',
    email: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section className="gradient-bg dark:bg-gray-900 text-white">
      <div className="container-max section-padding py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Get the tech career you deserve. <span className="text-yellow-300">Faster.</span>
              </h1>
              <p className="text-xl text-gray-100">
                Restricted by opportunities? We'll help you break through.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">128%</div>
                <div className="text-sm text-gray-200">average hike via our placement cell</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">1.5 Lac+</div>
                <div className="text-sm text-gray-200">learners cracked top tech companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">1,400+</div>
                <div className="text-sm text-gray-200">alumni in MAANG & 103 unicorn startups</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">1 Cr+</div>
                <div className="text-sm text-gray-200">highest CTC after completing the course</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-outline flex items-center justify-center space-x-2">
                <span>Let's find the right course for you</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Content - Form */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-cn-dark dark:text-white mb-6">Find your course</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Experience */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cn-orange focus:border-transparent"
                >
                  <option value="">Select your experience</option>
                  <option value="working-professional-tech">Working Professional - Technical Roles</option>
                  <option value="working-professional-non-tech">Working Professional - Non Technical</option>
                  <option value="college-final-year">College Student - Final Year</option>
                  <option value="college-1st-to-prefinal">College Student - 1st to Pre-final Year</option>
                  <option value="others">Others</option>
                </select>
              </div>

              {/* Topic of Interest */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select topic of interest</label>
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cn-orange focus:border-transparent"
                >
                  <option value="">Select your options/choices</option>
                  <option value="data-analytics">Data Analytics</option>
                  <option value="full-stack">Full Stack Development</option>
                  <option value="data-science">Data Science</option>
                  <option value="generative-ai">Generative AI</option>
                </select>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cn-orange focus:border-transparent"
                  placeholder="Enter your name"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cn-orange focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cn-orange focus:border-transparent"
                  placeholder="Enter your email"
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-primary w-full">
                Find your course
              </button>

              {/* Terms */}
              <p className="text-xs text-gray-600 text-center">
                I authorise Coding Ninjas to contact me with course updates & offers via Email/SMS/Whatsapp/Call.
                I have read and agree to Privacy Policy & Terms of use
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
