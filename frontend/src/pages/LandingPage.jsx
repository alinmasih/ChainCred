import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Lock, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

const LandingPage = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const features = [
    {
      icon: <Award className="text-cyan-400" size={32} />,
      title: "Immutable Proof",
      desc: "Certificates are stored as NFTs, making them impossible to Forge or alter."
    },
    {
      icon: <CheckCircle2 className="text-purple-400" size={32} />,
      title: "Instant Verification",
      desc: "Anyone can verify the authenticity of a document in seconds using the blockchain."
    },
    {
      icon: <Lock className="text-blue-400" size={32} />,
      title: "Secure Storage",
      desc: "Metadata is decentralised through IPFS, ensuring lifetime availability."
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-glow" />
      <div className="absolute bottom-0 -right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] -z-10" />

      {/* Hero Section */}
      <section className="px-6 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 animate-pulse">
              <Zap size={16} />
              <span className="text-sm font-bold uppercase tracking-wider">Next-Gen Verification</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tight">
              Verify Certificates <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-cyan-400 to-secondary drop-shadow-sm">
                Instantly with Blockchain
              </span>
            </h1>
            
            <p className="text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto font-['Outfit'] font-light">
              CertiChain leverages Ethereum NFTs to provide a tamper-proof, transparent, and permanent way to issue and verify academic excellence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/issue">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary w-full sm:w-auto h-16 flex items-center justify-center gap-2 px-10 group"
                >
                  Issue Certificate
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <Link to="/verify">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary w-full sm:w-auto h-16 flex items-center justify-center gap-2 px-10"
                >
                  Verify Certificate
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Stats/Proof */}
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, i) => (
              <motion.div 
                key={i} 
                variants={item}
                className="glass-card p-10 group hover:border-primary/30 transition-all duration-500"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white uppercase tracking-tight">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed font-light">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Social proof/CTA */}
      <section className="py-20 bg-slate-900/40 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-8">Ready to secure your achievements?</h2>
            <p className="text-slate-400 mb-10 text-lg">Join the future of credentialing today.</p>
            <Link to="/issue" className="btn-primary inline-flex items-center gap-2">
                Get Started Now <ArrowRight size={20} />
            </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
