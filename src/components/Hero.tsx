import { Github, Linkedin, Code2, Mail, Phone, MapPin, ArrowDown } from 'lucide-react';
import profileImg from "../assets/profile.jpeg";
const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 px-4 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-8 space-y-6">
          <div className="inline-block animate-float">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden
                  bg-gradient-to-br from-blue-500 via-teal-500 to-blue-600
                  flex items-center justify-center shadow-2xl relative">

              <div className="absolute inset-0 rounded-full bg-gradient-to-br 
                    from-blue-400 to-teal-400 opacity-0 
                    group-hover:opacity-100 transition-opacity duration-500"></div>

              <img
                src={profileImg}
                alt="Profile"
                className="w-full h-full object-cover rounded-full relative z-10"
              />
            </div>
          </div>


          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-teal-600 bg-clip-text text-transparent animate-fade-in">
              Alur Taher Basha
            </h1>

            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {/* <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 rounded-full font-semibold text-sm md:text-base border border-blue-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                Software Engineer
              </span> */}
              <span className="px-4 py-2 bg-gradient-to-r from-teal-100 to-teal-50 text-teal-700 rounded-full font-semibold text-sm md:text-base border border-teal-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                Full Stack Developer
              </span>
              {/* <span className="px-4 py-2 bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 rounded-full font-semibold text-sm md:text-base border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                Backend Developer
              </span> */}
            </div>
          </div>
        </div>

        <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in animation-delay-200">
          Building scalable web applications with modern technologies. Specialized in Node.js, React.js, and cloud deployment.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in animation-delay-400">
          <a
            href="https://github.com/alurtaher"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-700 to-slate-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            <Github size={20} className="relative z-10" />
            <span className="relative z-10">GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/alur-taher-basha-857937233/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            <Linkedin size={20} className="relative z-10" />
            <span className="relative z-10">LinkedIn</span>
          </a>
          <a
            href="https://leetcode.com/u/Alur_Taher_Basha/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            <Code2 size={20} className="relative z-10" />
            <span className="relative z-10">LeetCode</span>
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-slate-600 mb-12 animate-fade-in animation-delay-600">
          <a href="tel:8499089094" className="flex items-center gap-2 hover:text-blue-600 transition-all duration-300 hover:scale-110 group">
            <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
              <Phone size={18} className="text-blue-600" />
            </div>
            <span className="font-medium">8499089094</span>
          </a>
          <a href="mailto:taherbasha295@gmail.com" className="flex items-center gap-2 hover:text-blue-600 transition-all duration-300 hover:scale-110 group">
            <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
              <Mail size={18} className="text-blue-600" />
            </div>
            <span className="font-medium truncate">taherbasha295@gmail.com</span>
          </a>
          <div className="flex items-center gap-2 text-slate-600">
            <div className="p-2 bg-slate-200 rounded-lg">
              <MapPin size={18} className="text-slate-600" />
            </div>
            <span className="font-medium">Bangalore</span>
          </div>
        </div>

        <div className="animate-bounce">
          <ArrowDown className="mx-auto text-blue-600" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
