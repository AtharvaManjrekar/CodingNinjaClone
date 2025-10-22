import React from 'react';
import { Phone, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    offerings: [
      "Job Bootcamp",
      "Code 360", 
      "Professional Certifications",
      "Student Certifications"
    ],
    community: [
      "10X Club",
      "Student Chapters",
      "Hire from us"
    ],
    company: [
      "Coding Ninjas",
      "Careers",
      "Privacy policy",
      "Terms & conditions",
      "Pricing & refund policy",
      "Bug bounty",
      "Review",
      "Press release"
    ],
    products: [
      "Job Bootcamp for professionals",
      "Web Development Bootcamp (MERN & Springboot)",
      "Data Analytics Job Bootcamp"
    ],
    iitCertifications: [
      "PG Certification in Data Analytics by E&ICT Academy, IIT Guwahati",
      "PG Certification in Data Science by E&ICT Academy, IIT Guwahati", 
      "Generative AI for Non-Tech Professionals by IITM Pravartak, TIH IIT Madras"
    ],
    studentCertifications: [
      "Training and Internship Certification in Data Analytics by E&ICT Academy, IIT Guwahati",
      "Training and Internship Certification in Advanced DSA by IITM Pravartak, TIH IIT Madras",
      "Training and Internship Certification in Full Stack Web Development with Generative AI + DSA by IITM Pravartak, TIH IIT Madras"
    ]
  };

  return (
    <footer className="bg-cn-dark text-white">
      <div className="container-max section-padding py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Contact Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-cn-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">CN</span>
              </div>
              <span className="text-2xl font-bold">Coding Ninjas</span>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-cn-orange" />
                <span>1800-123-3598</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-cn-orange" />
                <span>contact@codingninjas.com</span>
              </div>
            </div>
          </div>

          {/* Our Offerings */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our offerings</h3>
            <ul className="space-y-2">
              {footerLinks.offerings.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-cn-orange transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Community</h3>
            <ul className="space-y-2">
              {footerLinks.community.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-cn-orange transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-cn-orange transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Important Links Section */}
        <div className="border-t border-gray-700 pt-8">
          <h3 className="text-lg font-semibold mb-6">Important Links</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Job Bootcamp for professionals */}
            <div>
              <h4 className="font-semibold mb-3 text-cn-orange">Job Bootcamp for professionals</h4>
              <ul className="space-y-2">
                {footerLinks.products.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* IIT Certifications for Professionals */}
            <div>
              <h4 className="font-semibold mb-3 text-cn-orange">IIT Certifications for Professionals</h4>
              <ul className="space-y-2">
                {footerLinks.iitCertifications.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* IIT Certifications for Students */}
            <div>
              <h4 className="font-semibold mb-3 text-cn-orange">IIT Certifications for Students</h4>
              <ul className="space-y-2">
                {footerLinks.studentCertifications.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* New Launches */}
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h4 className="font-semibold mb-2 text-cn-orange">Our New Launches</h4>
              <p className="text-gray-300">Advanced Certification in GenAI & Multi Agent Systems</p>
            </div>
            
            <div className="mt-4 md:mt-0">
              <p className="text-gray-300 text-sm mb-2">We accept payments using:</p>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-xs font-bold text-cn-dark">CN</span>
                </div>
                <span className="text-sm text-gray-300">Coding Ninjas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Copyright © Sunrise Mentors Pvt. Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
