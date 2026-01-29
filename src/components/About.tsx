import { Code2, Database, Cloud, Award } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: '150+ DSA Problems',
      description: 'Strong problem-solving skills demonstrated on LeetCode',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Database,
      title: 'Full Stack Expertise',
      description: 'Proficient in MERN stack with production experience',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: Cloud,
      title: 'AWS Deployment',
      description: 'Hands-on experience with EC2, S3, and RDS',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Award,
      title: 'Technical Mentor',
      description: 'Mentored 200+ students in JavaScript and backend development',
      color: 'from-pink-500 to-pink-600',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-0 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent mb-4 animate-fade-in">
          About Me
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-12 rounded-full shadow-lg shadow-blue-500/50"></div>

        <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-2xl shadow-blue-500/10 p-8 md:p-12 mb-12 border border-white/80 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-2 animate-fade-in animation-delay-200">
          <p className="text-lg text-slate-600 leading-relaxed mb-6 font-medium">
            Full Stack Developer with strong backend expertise in Node.js, Express.js, MongoDB, and MySQL,
            and hands-on experience building frontend applications using React.js. I specialize in developing
            secure REST APIs, integrating payment gateways, and deploying applications on AWS.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed font-medium">
            With a proven track record of solving 150+ DSA problems on LeetCode, I bring strong analytical
            and problem-solving skills to every project. Currently pursuing M-Tech in Computer Science with
            an 8.5 CGPA while working as a Technical Mentor at Sharpener Tech.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-500 transform hover:-translate-y-4 cursor-pointer border border-slate-100 hover:border-blue-200 animate-fade-in"
              style={{ animationDelay: `${index * 100 + 200}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

              <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-${item.color.split(' ')[1]}/50 group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110 group-hover:-rotate-12`}>
                <item.icon className="text-white" size={28} />
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed group-hover:text-slate-700 transition-colors duration-300">{item.description}</p>

              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-blue-500 group-hover:to-teal-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
