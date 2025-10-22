import React from 'react';
import { Linkedin, ExternalLink } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const Faculty = () => {
  const facultyMembers = [
    {
      name: "Ankush Singla",
      role: "Co-Founder & Instructor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format",
      teaches: ["Basics of C++ with DSA", "Data Science & Machine Learning", "Competitive Programming"],
      linkedin: "https://linkedin.com/in/ankushsingla"
    },
    {
      name: "Parikh Jain",
      role: "Instructor & Founding Member at Coding Ninjas",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face&auto=format",
      teaches: ["Basics of Python with DSA", "Competitive Programming", "Product Companies Interview Prep"],
      linkedin: "https://linkedin.com/in/parikhjain"
    },
    {
      name: "Nidhi Agarwal",
      role: "Founding member & Product Manager at Coding Ninjas",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face&auto=format",
      teaches: ["Basics of C++ with DSA", "Data Science & Machine Learning", "Data Analytics Course"],
      linkedin: "https://linkedin.com/in/nidhiagarwal"
    },
    {
      name: "Manisha Khattar",
      role: "Instructor & Founding Member at Coding Ninjas",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face&auto=format",
      teaches: ["Basics of Java with DSA", "Product Companies Interview Prep"],
      linkedin: "https://linkedin.com/in/manishakhattar"
    },
    {
      name: "Soham Mukherjee",
      role: "Instructor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format",
      teaches: ["Competitive Programming", "Basics of Python with DSA"],
      linkedin: "https://linkedin.com/in/sohammukherjee"
    },
    {
      name: "Falak Chandni",
      role: "Instructor",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face&auto=format",
      teaches: ["MERN Stack", "Advanced Front End Web Development Course - React.js"],
      linkedin: "https://linkedin.com/in/falakchandni"
    },
    {
      name: "Dheeraj Kumar",
      role: "Instructor",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face&auto=format",
      teaches: ["MERN Stack", "Advanced Front End Web Development Course - React.js"],
      linkedin: "https://linkedin.com/in/dheerajkumar"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-cn-dark mb-4">Faculty that brings out the best in you</h2>
          <p className="text-cn-gray text-lg">Learn from industry experts and experienced instructors</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {facultyMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="text-center">
                <div className="relative mb-4">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto"
                  />
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute -bottom-2 -right-2 w-8 h-8 bg-cn-orange rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="text-lg font-bold text-cn-dark mb-1">{member.name}</h3>
                <p className="text-cn-gray text-sm mb-4">{member.role}</p>

                <div className="text-left">
                  <p className="text-sm font-semibold text-cn-dark mb-2">Teaches:</p>
                  <ul className="space-y-1">
                    {member.teaches.map((subject, idx) => (
                      <li key={idx} className="text-xs text-cn-gray flex items-center">
                        <span className="w-1 h-1 bg-cn-orange rounded-full mr-2"></span>
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-cn-orange text-sm font-semibold mt-4 hover:text-orange-600 transition-colors"
                >
                  <span>LinkedIn profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculty;
