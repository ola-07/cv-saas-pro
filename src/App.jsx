import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal, Code, Cpu, Layers, Zap, User, Briefcase, Mail, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const containerRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.from('.hero-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      });

      // Section Animations
      const sections = gsap.utils.toArray('.reveal-section');
      sections.forEach((section) => {
        gsap.from(section, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Modal Animation effect
  useEffect(() => {
    if (isModalOpen) {
      gsap.fromTo('.modal-content', 
        { scale: 0.8, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' }
      );
    }
  }, [isModalOpen]);

  return (
    <div ref={containerRef} className="min-h-screen bg-neon-bg text-gray-300 font-sans selection:bg-neon-gold selection:text-black">
      {/* Navigation - Centered on Mobile */}
      <nav className="fixed w-full top-0 z-40 bg-neon-bg/80 backdrop-blur-md border-b border-neon-cyan/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-mono text-xl font-bold text-white tracking-widest uppercase">
            <span className="text-neon-cyan">&lt;</span>JD<span className="text-neon-gold">/&gt;</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 font-mono text-sm">
            <a href="#about" className="hover:text-neon-gold transition-colors">01. About</a>
            <a href="#experience" className="hover:text-neon-gold transition-colors">02. Experience</a>
            <a href="#skills" className="hover:text-neon-gold transition-colors">03. Skills</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-36 md:pt-32 pb-20 overflow-hidden">
        {/* Hero Section - Centered on mobile */}
        <section className="min-h-[80vh] flex flex-col justify-center items-center md:items-start text-center md:text-left mt-8 md:mt-0">
          <p className="hero-text font-mono text-neon-cyan mb-4">Disponible pour un partenariat</p>
          <h1 className="hero-text text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            <span className="glitch-text" data-text="Jean Dupont">Jean Dupont</span>
          </h1>
          <h2 className="hero-text text-2xl sm:text-3xl md:text-5xl font-bold text-gray-500 mb-8">
            Développeur Frontend Senior.
          </h2>
          <p className="hero-text max-w-2xl text-base md:text-lg text-gray-400 mb-10 leading-relaxed">
            Ingénieur logiciel avec 5 ans d'expérience, spécialisé dans la création de systèmes scalables et d'interfaces utilisateur élégantes.
          </p>
          <button onClick={() => setIsModalOpen(true)} className="hero-text inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-neon-gold text-neon-gold font-mono hover:bg-neon-gold hover:text-black transition-all duration-300 rounded shadow-neon-gold">
            <Terminal size={18} />
            Initialize Contact
          </button>
        </section>

        {/* About Section */}
        <section id="about" className="reveal-section py-20 border-t border-white/5">
          <div className="flex items-center gap-4 mb-10">
            <h3 className="text-2xl font-bold text-white font-mono">
              <span className="text-neon-gold">01.</span> À Propos
            </h3>
            <div className="h-px bg-neon-gold/30 flex-1"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Passionné par l'intersection entre le design et la technologie, je construis des expériences digitales qui allient esthétique cyberpunk et performances optimales.
              </p>
              <p>
                Mon approche se concentre sur l'écriture de code propre, modulaire et maintenable, tout en repoussant les limites de ce qui est possible sur le web moderne.
              </p>
            </div>
            <div className="relative group mx-auto md:mx-0 w-full max-w-sm">
              <div className="absolute inset-0 border-2 border-neon-gold translate-x-4 translate-y-4 rounded transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
              <div className="relative bg-neon-panel border border-white/10 aspect-video rounded flex items-center justify-center overflow-hidden">
                <User size={64} className="text-neon-gold opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-tr from-neon-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="reveal-section py-20 border-t border-white/5">
          <div className="flex items-center gap-4 mb-10">
            <h3 className="text-2xl font-bold text-white font-mono">
              <span className="text-neon-cyan">02.</span> Expérience
            </h3>
            <div className="h-px bg-neon-cyan/30 flex-1"></div>
          </div>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-neon-cyan/30 before:to-transparent">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-neon-panel group-hover:border-neon-cyan group-hover:shadow-neon-cyan text-neon-cyan shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_#050505] transition-colors z-10">
                <Briefcase size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] neon-border bg-neon-panel p-6 rounded">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-white text-lg">Lead Frontend</h4>
                  <span className="text-neon-cyan font-mono text-sm text-right ml-2">TechCorp</span>
                </div>
                <p className="text-gray-400 text-sm">Direction technique de l'équipe frontend, architecture de la nouvelle plateforme web.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-neon-panel group-hover:border-neon-gold group-hover:shadow-neon-gold text-gray-500 group-hover:text-neon-gold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_#050505] transition-colors z-10">
                <Code size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] neon-border-gold bg-neon-panel p-6 rounded">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-white text-lg">Freelance</h4>
                  <span className="text-gray-400 font-mono text-sm text-right ml-2">Indépendant</span>
                </div>
                <p className="text-gray-400 text-sm">Création de solutions sur mesure pour divers clients internationaux.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-neon-panel group-hover:border-neon-cyan group-hover:shadow-neon-cyan text-gray-500 group-hover:text-neon-cyan shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_#050505] transition-colors z-10">
                <Zap size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] neon-border bg-neon-panel p-6 rounded">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-white text-lg">Créateur</h4>
                  <span className="text-gray-400 font-mono text-sm text-right ml-2">Startup X</span>
                </div>
                <p className="text-gray-400 text-sm">Développement MVP et lancement du produit SaaS sur le marché.</p>
              </div>
            </div>

          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="reveal-section py-20 border-t border-white/5">
          <div className="flex items-center gap-4 mb-10">
            <h3 className="text-2xl font-bold text-white font-mono">
              <span className="text-neon-gold">03.</span> Compétences Clés
            </h3>
            <div className="h-px bg-neon-gold/30 flex-1"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: 'React', icon: <Code size={24} /> },
              { name: 'Tailwind CSS', icon: <Layers size={24} /> },
              { name: 'GSAP', icon: <Zap size={24} /> },
              { name: 'UI/UX Design', icon: <Cpu size={24} /> },
              { name: 'TypeScript', icon: <Terminal size={24} /> },
            ].map((skill, index) => (
              <div key={index} className="neon-border-gold bg-neon-panel p-6 rounded flex flex-col items-center justify-center gap-4 group cursor-pointer">
                <div className="text-gray-500 group-hover:text-neon-gold transition-colors duration-300">
                  {skill.icon}
                </div>
                <span className="font-mono text-sm text-gray-300 group-hover:text-white transition-colors text-center">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="reveal-section py-32 border-t border-white/5 text-center">
          <p className="font-mono text-neon-cyan mb-4">04. What's Next?</p>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h3>
          <p className="max-w-md mx-auto text-gray-400 mb-10">
            Mon inbox est toujours ouverte. Que vous ayez une question ou que vous vouliez simplement dire bonjour, je ferai de mon mieux pour vous répondre !
          </p>
          <button onClick={() => setIsModalOpen(true)} className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-neon-cyan text-neon-cyan font-mono hover:bg-neon-cyan hover:text-black transition-all duration-300 rounded shadow-neon-cyan">
            <Mail size={20} />
            Say Hello
          </button>
        </section>
      </main>

      <footer className="py-6 text-center text-sm font-mono text-gray-600 border-t border-white/5">
        <p>Built with React & Tailwind. Designed by Jean Dupont.</p>
      </footer>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="modal-content relative w-full max-w-lg bg-neon-panel border border-neon-gold rounded-lg shadow-neon-gold p-8">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-neon-gold transition-colors"
            >
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold text-white mb-6 font-mono border-b border-white/10 pb-4">
              <span className="text-neon-gold">System</span>.contact()
            </h3>
            
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">Nom / Entreprise</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-black/50 border border-white/20 rounded px-4 py-3 text-white focus:outline-none focus:border-neon-gold focus:shadow-[0_0_10px_rgba(255,215,0,0.2)] transition-all"
                  placeholder="Ex: Acme Corp"
                />
              </div>
              
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">Mission</label>
                <textarea 
                  required
                  rows="3"
                  className="w-full bg-black/50 border border-white/20 rounded px-4 py-3 text-white focus:outline-none focus:border-neon-gold focus:shadow-[0_0_10px_rgba(255,215,0,0.2)] transition-all"
                  placeholder="Parlez-moi de votre projet..."
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">Budget (Optionnel)</label>
                <input 
                  type="text" 
                  className="w-full bg-black/50 border border-white/20 rounded px-4 py-3 text-white focus:outline-none focus:border-neon-gold focus:shadow-[0_0_10px_rgba(255,215,0,0.2)] transition-all"
                  placeholder="Ex: 5000€"
                />
              </div>

              <button 
                type="submit" 
                className="w-full mt-6 bg-neon-gold text-black font-bold font-mono py-3 rounded hover:shadow-neon-gold hover:bg-yellow-400 transition-all duration-300"
              >
                Envoyer la requête
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
