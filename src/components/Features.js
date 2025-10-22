import React from 'react';
import { CheckCircle, MessageCircle, Users, Award, BookOpen, Target, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Structured + problem solving based",
      description: "Learn with a structured curriculum focused on problem-solving"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Fastest 1:1 doubt support",
      description: "Get instant help with 500+ dedicated Teaching Assistants"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Integrated prep platform",
      description: "All-in-one platform for learning, practice, and preparation"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Profiles highlighted on Naukri",
      description: "Get better visibility to top recruiters"
    }
  ];

  const learningStages = [
    {
      stage: "Learn",
      title: "Experience seamless learning with problem solving modules, leaderboard and awards.",
      icon: <BookOpen className="w-8 h-8" />
    },
    {
      stage: "Excel",
      title: "Track your skill level and make meaningful progress for you to grow",
      icon: <Target className="w-8 h-8" />
    },
    {
      stage: "Standout",
      title: "Standout to recruiters, showcase ratings, get feedback and interview insights.",
      icon: <Award className="w-8 h-8" />
    }
  ];

  const advantages = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Always available when you get stuck",
      description: "Resolve doubts any time through chat, voice notes or calling."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "500+ dedicated Teaching Assistants",
      description: "to resolve your doubts quickly"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "5/5 rating for 90% doubt resolutions",
      description: "Get the best support when you need it"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-max section-padding">
        {/* Coding Ninjas Advantage */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-cn-dark mb-8">The Coding Ninjas advantage</h2>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 bg-cn-orange bg-opacity-10 rounded-full flex items-center justify-center text-cn-orange">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="font-semibold text-cn-dark mb-2">{feature.title}</h3>
                  <p className="text-sm text-cn-gray">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Model */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-cn-dark text-center mb-12">
            A 3-stage learning model to turn you into a Coding Ninja
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {learningStages.map((stage, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-cn-orange rounded-full flex items-center justify-center text-white mx-auto mb-6">
                  {stage.icon}
                </div>
                <h3 className="text-2xl font-bold text-cn-dark mb-4">{stage.stage}</h3>
                <p className="text-cn-gray">{stage.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Support Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {advantages.map((advantage, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-cn-orange bg-opacity-10 rounded-full flex items-center justify-center text-cn-orange mx-auto mb-4">
                {advantage.icon}
              </div>
              <h3 className="text-lg font-semibold text-cn-dark mb-2">{advantage.title}</h3>
              <p className="text-cn-gray">{advantage.description}</p>
            </div>
          ))}
        </div>

        {/* Mentorship Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-cn-dark text-center mb-8">1:1 Mentorship sessions</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-cn-orange bg-opacity-10 rounded-full flex items-center justify-center text-cn-orange mx-auto mb-4">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-cn-dark mb-2">Mock interview</h3>
              <p className="text-cn-gray">Nail coding assessments and technical challenges. Gain insights into problem-solving and algorithmic thinking.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-cn-orange bg-opacity-10 rounded-full flex items-center justify-center text-cn-orange mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-cn-dark mb-2">Profile review</h3>
              <p className="text-cn-gray">Get your profile & resume reviewed by industry leaders. Focus on different aspects of your job search.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-cn-orange bg-opacity-10 rounded-full flex items-center justify-center text-cn-orange mx-auto mb-4">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-cn-dark mb-2">Project guidance</h3>
              <p className="text-cn-gray">Career counselling with industry experts. Get assistance on how to build real time projects.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
