import { Code, Layout, Server, Database, Cloud, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Languages',
      skills: ['JavaScript (Advanced)', 'Java (Core)', 'TypeScript (Basic)'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Server,
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Sequelize', 'Swagger'],
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Layout,
      title: 'Frontend',
      skills: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Bootstrap', 'CodeMirror'],
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['MongoDB (Mongoose)', 'MySQL (Sequelize)'],
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Cloud,
      title: 'Cloud & Deployment',
      skills: ['AWS (EC2, S3, RDS)', 'Netlify', 'PM2', 'Nginx', 'CI/CD (Jenkins)'],
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: Wrench,
      title: 'Tools & Integrations',
      skills: ['Git/GitHub', 'Cashfree', 'Razorpay', 'OpenCage API', 'Puter.js', 'Postman'],
      color: 'from-slate-500 to-slate-600',
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-br from-white via-blue-50 to-teal-50 relative overflow-hidden">
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent mb-4 animate-fade-in">
          Technical Skills
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-12 rounded-full shadow-lg shadow-blue-500/50"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-500 transform hover:-translate-y-4 border border-slate-100 hover:border-blue-200 cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 100 + 200}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

              <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-125 group-hover:rotate-12`}>
                <category.icon className="text-white group-hover:text-white" size={28} />
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mb-6 group-hover:text-blue-600 transition-colors duration-300">{category.title}</h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 rounded-full text-sm font-semibold hover:from-blue-100 hover:to-teal-100 hover:text-blue-700 transition-all duration-300 transform hover:scale-110 border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md"
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 group relative bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-10 border border-white/20 shadow-2xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 transform hover:scale-105 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>

          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-6">Additional Expertise</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group/item">
                <h4 className="font-semibold text-white/90 mb-3 text-lg group-hover/item:text-white transition-colors duration-300">Development Practices</h4>
                <p className="text-white/70 group-hover/item:text-white/80 transition-colors duration-300">MVC Architecture, OOP, Clean Code Principles</p>
              </div>
              <div className="group/item">
                <h4 className="font-semibold text-white/90 mb-3 text-lg group-hover/item:text-white transition-colors duration-300">Data Structures & Algorithms</h4>
                <p className="text-white/70 group-hover/item:text-white/80 transition-colors duration-300">Arrays, Linked Lists, Stacks, Queues, Trees, Sorting & Searching</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
