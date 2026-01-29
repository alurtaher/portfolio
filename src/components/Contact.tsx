import { Mail, Phone, MapPin, Github, Linkedin, Code2 } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'taherbasha295@gmail.com',
      href: 'mailto:taherbasha295@gmail.com',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '8499089094',
      href: 'tel:8499089094',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bangalore, India',
      color: 'from-red-500 to-red-600',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/alurtaher',
      color: 'hover:bg-slate-800',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/alur-taher-basha-857937233/',
      color: 'hover:bg-blue-600',
    },
    {
      icon: Code2,
      label: 'LeetCode',
      href: 'https://leetcode.com/u/Alur_Taher_Basha/',
      color: 'hover:bg-orange-500',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-slate-800 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Let's Connect
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-teal-400 mx-auto mb-8"></div>
        <p className="text-center text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((item, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all">
              <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mb-4`}>
                <item.icon className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.label}</h3>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-slate-300">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4 mb-12">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-14 h-14 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center ${link.color} transition-all hover:scale-110`}
              aria-label={link.label}
            >
              <link.icon size={24} />
            </a>
          ))}
        </div>

        <div className="text-center text-slate-400 pt-8 border-t border-slate-700">
          <p>&copy; 2026 Alur Taher Basha. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
