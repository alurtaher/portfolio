import { ExternalLink, Github, Star } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'AI Code Converter',
      period: '12/2025 – 01/2026',
      description: 'React-based AI code conversion application supporting multiple programming languages with browser-level AI integration.',
      technologies: ['React.js', 'Tailwind CSS', 'CodeMirror', 'Puter.js'],
      highlights: [
        'Built AI code conversion supporting multiple programming languages',
        'Managed component-level state using React Hooks',
        'Integrated browser-level AI using Puter.js',
        'Designed responsive and user-friendly interface',
      ],
      github: 'https://github.com/alurtaher/AI-Code-Converter',
      live: 'https://ai-code-converter.puter.site/',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'BloodMatch',
      period: '10/2025 – 11/2025',
      description: 'Blood donor-recipient matching platform with location-based search and interactive maps.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Leaflet.js', 'AWS (EC2, S3)'],
      highlights: [
        'Built REST APIs with secure JWT-based authentication',
        'Implemented location-based donor search using Leaflet.js',
        'Designed role-based access control',
        'Deployed backend services on AWS EC2',
      ],
      github: 'https://github.com/alurtaher/bloodmatch',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      title: 'Day To Day Expenses',
      period: '08/2025 – 10/2025',
      description: 'Full-stack expense tracker with premium features and payment integration.',
      technologies: ['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'JWT', 'AWS (EC2, S3)'],
      highlights: [
        'Managed over 500 transactions effectively',
        'Integrated Cashfree payments for premium access',
        'Implemented JWT-based authentication',
        'Created CSV export feature for monthly expense tracking',
      ],
      github: 'https://github.com/alurtaher/ExpenseTrackerProject',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Jobbie',
      period: '08/2025 – 09/2025',
      description: 'Job application tracker with dashboard and document management.',
      technologies: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'Swagger API', 'AWS (EC2, S3)'],
      highlights: [
        'Built REST APIs with JWT for job data management',
        'Created dashboard with charts for application status',
        'Utilized AWS S3 for document storage',
        'Established notification reminders',
      ],
      github: 'https://github.com/alurtaher/jobtracker',
      gradient: 'from-orange-500 to-yellow-500',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent mb-4 animate-fade-in">
          Featured Projects
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-12 rounded-full shadow-lg shadow-blue-500/50"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden border border-slate-100 hover:border-blue-200 transition-all duration-500 transform hover:-translate-y-4 cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 150 + 200}ms` }}
            >
              <div className={`h-1 bg-gradient-to-r ${project.gradient} group-hover:h-2 transition-all duration-300`}></div>

              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">{project.title}</h3>
                  <div className="flex items-center gap-2">
                    <Star size={18} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-xs text-slate-500 whitespace-nowrap font-semibold">{project.period}</span>
                  </div>
                </div>

                <p className="text-slate-600 mb-6 leading-relaxed group-hover:text-slate-700 transition-colors duration-300 font-medium">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 rounded-full text-xs font-semibold hover:from-blue-100 hover:to-teal-100 hover:text-blue-700 transition-all duration-300 border border-slate-200 hover:border-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="space-y-3 mb-8">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 group-hover:text-slate-700 transition-colors duration-300">
                      <span className={`text-transparent bg-gradient-to-r ${project.gradient} bg-clip-text mt-0.5 font-bold`}>✓</span>
                      <span className="font-medium">{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3 pt-6 border-t border-slate-100 group-hover:border-blue-200 transition-colors duration-300">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-110 text-sm font-semibold overflow-hidden relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-500 origin-left"></div>
                    <Github size={18} className="relative z-10" />
                    <span className="relative z-10">GitHub</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-110 text-sm font-semibold overflow-hidden relative"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-500 origin-left"></div>
                      <ExternalLink size={18} className="relative z-10" />
                      <span className="relative z-10">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
