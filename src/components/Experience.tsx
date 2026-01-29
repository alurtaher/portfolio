import { Briefcase, Users, Code, Award } from 'lucide-react';

const Experience = () => {
  const responsibilities = [
    {
      icon: Users,
      text: 'Mentored 200+ students in JavaScript, SQL, DSA, and backend development',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Award,
      text: 'Conducted SQL & DSA mock interviews for 100+ students',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: Code,
      text: 'Guided end-to-end project development using Node.js, Express.js, JavaScript, REST APIs, and AWS deployment',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Briefcase,
      text: 'Provided code reviews, debugging support, and best practices for scalable applications',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent mb-4 animate-fade-in">
          Professional Experience
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-12 rounded-full shadow-lg shadow-blue-500/50"></div>

        <div className="group relative bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-2xl shadow-blue-500/10 p-10 md:p-12 border border-white/80 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-2 animate-fade-in animation-delay-200">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
              <div>
                <h3 className="text-3xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">Technical Mentor (Part-Time)</h3>
                <p className="text-xl text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">Sharpener Tech (Remote)</p>
              </div>
              <div className="mt-6 md:mt-0">
                <span className="inline-block px-6 py-3 bg-gradient-to-r from-blue-100 to-teal-100 text-blue-700 rounded-full font-semibold border border-blue-200 shadow-md group-hover:shadow-lg transition-all duration-300">
                  09/2025 – Present
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {responsibilities.map((item, index) => (
                <div
                  key={index}
                  className="group/item flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white hover:from-blue-50 hover:to-teal-50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg border border-slate-100 hover:border-blue-200 cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 100 + 300}ms` }}
                >
                  <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg group-hover/item:shadow-2xl transition-all duration-300 transform group-hover/item:scale-125 group-hover/item:rotate-12`}>
                    <item.icon className="text-white" size={24} />
                  </div>
                  <p className="text-slate-700 flex-1 leading-relaxed font-medium group-hover/item:text-slate-800 transition-colors duration-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
