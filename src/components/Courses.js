import React, { useState } from 'react';
import { Clock, Users, Award, Star, ArrowRight } from 'lucide-react';

const Courses = () => {
  const [activeTab, setActiveTab] = useState('working-professionals');

  const workingProfessionalCourses = [
    {
      id: 1,
      title: "Professional Certification in Data Analytics with GenAI",
      institution: "Vishlesan i-hub, IIT Patna",
      type: "Certification",
      duration: "6 months",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      rating: 4.8,
      students: 1200
    },
    {
      id: 2,
      title: "PG Certification in Data Analytics with GenAI",
      institution: "E&ICT Academy, IIT Guwahati",
      type: "Certification",
      duration: "6 months",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
      rating: 4.9,
      students: 1500
    },
    {
      id: 3,
      title: "Data Analytics Job Bootcamp with GenAI",
      institution: "Coding Ninjas",
      type: "Job bootcamp",
      duration: "6 months",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      rating: 4.7,
      students: 2000
    },
    {
      id: 4,
      title: "Advanced Certification in GenAI & Multi Agent Systems",
      institution: "Coding Ninjas",
      type: "Certification",
      duration: "6 months",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop",
      rating: 4.9,
      students: 800
    },
    {
      id: 5,
      title: "Advanced Certification in Data Science with GenAI",
      institution: "Coding Ninjas",
      type: "Certification",
      duration: "9 months",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      rating: 4.8,
      students: 1100
    },
    {
      id: 6,
      title: "Full Stack Web Development Job Bootcamp with GenAI",
      institution: "Coding Ninjas",
      type: "Job bootcamp",
      duration: "9 months",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop",
      rating: 4.9,
      students: 2500
    }
  ];

  const collegeStudentCourses = [
    {
      id: 1,
      title: "Training and Internship Certification in Data Analytics with GenAI",
      institution: "Vishlesan i-hub, IIT Patna",
      type: "Certification",
      duration: "6 months",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      rating: 4.8,
      students: 800
    },
    {
      id: 2,
      title: "Training and Internship Certification in Full Stack Web Development",
      institution: "IITM Pravartak, TIH IIT Madras",
      type: "Certification",
      duration: "9 months",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop",
      rating: 4.9,
      students: 1200
    },
    {
      id: 3,
      title: "Training and Internship Certification in Advanced DSA",
      institution: "IITM Pravartak, TIH IIT Madras",
      type: "Certification",
      duration: "4 months",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop",
      rating: 4.7,
      students: 1500
    }
  ];

  const currentCourses = activeTab === 'working-professionals' ? workingProfessionalCourses : collegeStudentCourses;

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-cn-dark dark:text-white mb-4">OUR COURSES</h2>
          <div className="flex justify-center space-x-8 mb-8">
            <button
              onClick={() => setActiveTab('working-professionals')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${activeTab === 'working-professionals'
                ? 'bg-cn-orange text-white'
                : 'bg-white text-cn-dark hover:bg-gray-100'
                }`}
            >
              For working professionals
            </button>
            <button
              onClick={() => setActiveTab('college-students')}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors ${activeTab === 'college-students'
                ? 'bg-cn-orange text-white'
                : 'bg-white text-cn-dark hover:bg-gray-100'
                }`}
            >
              For College Students
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentCourses.map((course) => (
            <div key={course.id} className="bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-cn-orange text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {course.type}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-cn-dark mb-2 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-cn-gray text-sm mb-4">{course.institution}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4 text-cn-gray" />
                    <span className="text-sm text-cn-gray">{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold">{course.rating}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4 text-cn-gray" />
                    <span className="text-sm text-cn-gray">{course.students.toLocaleString()} students</span>
                  </div>
                  <button className="text-cn-orange font-semibold hover:text-orange-600 transition-colors flex items-center space-x-1">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;
