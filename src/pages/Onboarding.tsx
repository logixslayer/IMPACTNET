import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col min-h-screen bg-surface relative overflow-hidden"
    >
      <header className="flex justify-end items-center px-8 pt-12 pb-4 z-10 max-w-5xl mx-auto w-full">
        <button 
          onClick={() => navigate('/auth')}
          className="text-on-surface-variant font-black text-xs uppercase tracking-[0.2em] py-2 px-4 hover:text-primary transition-all hover:bg-primary/5 rounded-xl"
        >
          Skip Onboarding
        </button>
      </header>

      <main className="flex-1 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 px-8 py-12 max-w-6xl mx-auto w-full">
        <div className="w-full md:w-1/2 relative aspect-[4/5] md:aspect-square rounded-[48px] overflow-hidden bg-surface-container-low shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] group">
          <img 
            alt="Volunteers collaborating" 
            className="w-full h-full object-cover grayscale-[20%] contrast-[110%] transition-transform duration-1000 group-hover:scale-110"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW58gDqoIdLC0mjCU8d2irzr-z1L4hYz9DuLLYtnpI_jPufjY8JGulB3dOYv0xFHD5pPKG_emvLMDJxnLUg02GMLTyF5W3xpFO7FN7sWyCVEaODskhq0jjQaTRuX8zVnBBxax72IzUtwVenwZbsBEY46T25nST-1_NQ3YWICce12t1dhMxWLjcHyRIoTc-yMPklCLQfRbTmYNW3ckUbcd7z7UNESF4490k5UmLJdvkIaZ0YB4PAdLhiJtwSfUiFyNu9WuvO7VMZgJl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-60"></div>
          <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
            <p className="text-white font-bold text-sm leading-tight">"Real-time coordination saved over 400 hours of field work last month alone."</p>
            <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mt-2">— UN Field Report</p>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col gap-8 md:gap-12 text-center md:text-left">
          <div className="space-y-4 md:space-y-6">
            <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter text-on-surface">
              Coordinate.<br />
              <span className="text-primary">Act.</span><br />
              Impact.
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-on-surface-variant font-bold tracking-tight max-w-md">
              Empowering NGOs and volunteers to respond faster to community needs through synchronized intelligence.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-12">
            <div className="flex gap-3">
              <span className="h-2 w-10 rounded-full bg-primary transition-all shadow-lg shadow-primary/20"></span>
              <span className="h-2 w-2 rounded-full bg-outline-variant/30"></span>
              <span className="h-2 w-2 rounded-full bg-outline-variant/30"></span>
            </div>

            <button 
              onClick={() => navigate('/auth')}
              className="w-full md:w-64 h-16 cta-gradient text-white font-black text-lg uppercase tracking-[0.2em] rounded-[20px] shadow-2xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-3 hover:brightness-110 hover:translate-x-1"
            >
              Get Started
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </main>

      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
    </motion.div>
  );
}
