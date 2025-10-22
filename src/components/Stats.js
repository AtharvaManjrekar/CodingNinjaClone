import React from 'react';
import { Users, TrendingUp, Award, Star } from 'lucide-react';

const Stats = () => {
  const stats = [
    {
      number: "9 years of",
      description: "transforming tech careers",
      icon: <Award className="w-8 h-8" />
    },
    {
      number: "1.5 Lac+ learners",
      description: "cracked dream roles at top tech companies",
      icon: <Users className="w-8 h-8" />
    },
    {
      number: "1,400 Alumni in MAANG",
      description: "& more in 103/111 Unicorns",
      icon: <Star className="w-8 h-8" />
    },
    {
      number: "1 Cr+ highest CTC",
      description: "after completing the course",
      icon: <TrendingUp className="w-8 h-8" />
    },
    {
      number: "128% average hike",
      description: "via our placement cell",
      icon: <TrendingUp className="w-8 h-8" />
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-cn-orange bg-opacity-10 rounded-full flex items-center justify-center text-cn-orange group-hover:bg-cn-orange group-hover:text-white transition-colors duration-300">
                  {stat.icon}
                </div>
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-cn-dark mb-2">
                {stat.number}
              </div>
              <div className="text-cn-gray text-sm">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
