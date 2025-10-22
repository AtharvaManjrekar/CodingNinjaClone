import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Download } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Engineer at Google",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face&auto=format",
      content: "Coding Ninjas helped me transition from a non-tech background to landing my dream job at Google. The structured curriculum and mentorship were game-changers.",
      rating: 5,
      category: "Non tech to tech"
    },
    {
      name: "Rahul Kumar",
      role: "Product Manager at Microsoft",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face&auto=format",
      content: "The Full Stack Development course gave me all the skills I needed to move from service to product companies. Highly recommended!",
      rating: 5,
      category: "Service to product"
    },
    {
      name: "Anjali Singh",
      role: "Data Scientist at Amazon",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&auto=format",
      content: "Coming from a tier-3 college, I never thought I'd make it to Amazon. Coding Ninjas made it possible with their excellent training.",
      rating: 5,
      category: "Tier 2/3 colleges"
    },
    {
      name: "Vikram Patel",
      role: "Senior Developer at Netflix",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face&auto=format",
      content: "The job bootcamp was exactly what I needed to upskill and land a senior role. The placement support was exceptional.",
      rating: 5,
      category: "Job Bootcamp"
    }
  ];

  const categories = [
    "Non tech to tech",
    "Service to product",
    "Tier 2/3 colleges",
    "Job Bootcamp",
    "Upskilling Courses"
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container-max section-padding">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-cn-dark mb-4">Stories from people like you</h2>
          <p className="text-cn-gray text-lg">Read all success stories</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className="px-6 py-3 bg-gray-100 text-cn-dark rounded-lg hover:bg-cn-orange hover:text-white transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={prevTestimonial}
                className="p-2 bg-white rounded-full shadow-md hover:bg-cn-orange hover:text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full ${index === currentTestimonial ? 'bg-cn-orange' : 'bg-gray-300'
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 bg-white rounded-full shadow-md hover:bg-cn-orange hover:text-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-6">
                <ImageWithFallback
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-20 h-20 rounded-full"
                />
              </div>

              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <blockquote className="text-lg text-cn-gray mb-6 italic">
                "{testimonials[currentTestimonial].content}"
              </blockquote>

              <div>
                <h3 className="text-xl font-semibold text-cn-dark">
                  {testimonials[currentTestimonial].name}
                </h3>
                <p className="text-cn-orange font-medium">
                  {testimonials[currentTestimonial].role}
                </p>
                <span className="inline-block mt-2 px-4 py-1 bg-cn-orange bg-opacity-10 text-cn-orange rounded-full text-sm">
                  {testimonials[currentTestimonial].category}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Download Report Button */}
        <div className="text-center mt-12">
          <button className="btn-primary flex items-center space-x-2 mx-auto">
            <Download className="w-5 h-5" />
            <span>Download placement report</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
