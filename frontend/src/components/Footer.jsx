import React from 'react';
import { Shield, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-12 px-6 py-12 border-t border-white/5 bg-slate-950/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6 justify-center md:justify-start">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Shield className="text-white" size={18} />
            </div>
            <span className="text-xl font-bold font-['Inter']">CertiChain</span>
          </div>
          <p className="text-slate-400 max-w-sm mx-auto md:mx-0">
            Eliminating fake certificates through decentralized blockchain technology and NFT-based immutability.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400">
            <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
            <li><a href="/verify" className="hover:text-primary transition-colors">Verify</a></li>
            <li><a href="/issue" className="hover:text-primary transition-colors">Issue</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Community</h4>
          <div className="flex justify-center md:justify-start gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-300">
              <Github size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-300">
              <Twitter size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-300">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2026 CertiChain Protcol. Built with ❤️ on Ethereum.</p>
      </div>
    </footer>
  );
};

export default Footer;
