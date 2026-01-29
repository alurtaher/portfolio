import { GraduationCap, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent mb-4 animate-fade-in">
          Education & Certifications
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-12 rounded-full shadow-lg shadow-blue-500/50"></div>

        <div className="space-y-8">
          <div className="group relative bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-xl hover:shadow-2xl p-10 border border-white/80 overflow-hidden transition-all duration-500 transform hover:-translate-y-4 cursor-pointer animate-fade-in animation-delay-200">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            <div className="absolute -top-40 right-0 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-12">
                <GraduationCap className="text-white" size={36} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 gap-4">
                  <h3 className="text-3xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">Master of Technology (M-Tech)</h3>
                  <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-semibold whitespace-nowrap group-hover:bg-blue-200 transition-colors duration-300">07/2024 – 03/2026</span>
                </div>
                <p className="text-xl text-blue-600 font-semibold mb-2 group-hover:text-blue-700 transition-colors duration-300">Computer Science & Engineering</p>
                <p className="text-slate-600 mb-4 group-hover:text-slate-700 transition-colors duration-300">Bheema Institute Of Technology And Science, Adoni</p>
                <div className="inline-block px-5 py-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 rounded-full font-bold border border-green-200 shadow-md group-hover:shadow-lg transition-all duration-300">
                  CGPA: 8.5/10
                </div>
              </div>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl shadow-xl hover:shadow-2xl p-10 border border-orange-100 overflow-hidden transition-all duration-500 transform hover:-translate-y-4 cursor-pointer animate-fade-in animation-delay-400">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-yellow-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            <div className="absolute -bottom-40 left-0 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110 group-hover:-rotate-12">
                <Award className="text-white" size={36} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 gap-4">
                  <h3 className="text-3xl font-bold text-slate-800 group-hover:text-orange-600 transition-colors duration-300">Advanced Skill Development Training</h3>
                  <span className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full font-semibold whitespace-nowrap group-hover:bg-orange-200 transition-colors duration-300">04/2025 – 09/2025</span>
                </div>
                <p className="text-xl text-orange-600 font-semibold mb-4 group-hover:text-orange-700 transition-colors duration-300">Sharpener.Tech</p>
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                  Comprehensive training in full-stack development, covering JavaScript, Node.js, Express.js,
                  React.js, databases, and AWS deployment
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
