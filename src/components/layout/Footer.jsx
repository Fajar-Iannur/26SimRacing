import React from 'react';
import { Mail, Code } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div className="space-y-4">
            <img 
              src="/26SimRacing.png" 
              alt="26SimRacing Logo" 
              className="h-8 w-auto object-contain mb-6"
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              Bespoke sim racing engineering. Designing the ultimate weapon for the hands of virtual racers with high precision.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-extrabold uppercase tracking-widest text-sm mb-6">Built With</h4>
            <ul className="space-y-3 text-gray-400 text-sm font-medium">
              <li>• React.js</li>
              <li>• Tailwind CSS</li>
              <li>• Vite</li>
              <li>• React Router</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-white font-extrabold uppercase tracking-widest text-sm mb-6">The Developer</h4>
            <div className="flex items-center gap-4">
              <a href="https://github.com/Fajar-Iannur" className="bg-[#111] p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-white transition-all">
               <SiGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/fajar-iannur-b30bb7327/" className="bg-[#111] p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-blue-500 transition-all">
                <FaLinkedin size={20} />
              </a>
              
              <a href="mailto:fajar@jarr-iannur.web.id" className="bg-[#111] p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-red-500 transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex items-center justify-between">
          <p className="text-gray-600 text-xs uppercase tracking-widest">© {new Date().getFullYear()} 26SimRacing.</p>
          <p className="text-gray-600 text-xs flex items-center gap-2">
            <Code size={14} /> Crafted by Me
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;