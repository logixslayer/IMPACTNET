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
      className="flex flex-col min-h-screen bg-surface max-w-[390px] mx-auto relative overflow-hidden"
    >
      <header className="flex justify-end items-center px-6 pt-12 pb-4 z-10">
        <button 
          onClick={() => navigate('/auth')}
          className="text-on-surface-variant font-semibold text-sm tracking-wide py-2 px-1 hover:text-primary transition-colors"
        >
          Skip
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-between px-8 pt-4 pb-12">
        <div className="w-full relative aspect-[4/5] rounded-[32px] overflow-hidden bg-surface-container-low shadow-xl">
          <img 
            alt="Volunteers collaborating" 
            className="w-full h-full object-cover grayscale-[20%] contrast-[110%]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW58gDqoIdLC0mjCU8d2irzr-z1L4hYz9DuLLYtnpI_jPufjY8JGulB3dOYv0xFHD5pPKG_emvLMDJxnLUg02GMLTyF5W3xpFO7FN7sWyCVEaODskhq0jjQaTRuX8zVnBBxax72IzUtwVenwZbsBEY46T25nST-1_NQ3YWICce12t1dhMxWLjcHyRIoTc-yMPklCLQfRbTmYNW3ckUbcd7z7UNESF4490k5UmLJdvkIaZ0YB4PAdLhiJtwSfUiFyNu9WuvO7VMZgJl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-40"></div>
        </div>

        <div className="w-full flex flex-col gap-4 text-center mt-8">
          <h1 className="text-[32px] font-extrabold leading-[1.1] tracking-tighter text-on-surface">
            Coordinate.<br />Act. Impact.
          </h1>
          <p className="text-[15px] leading-[1.5] text-on-surface-variant px-2">
            Empowering NGOs and volunteers to respond faster to community needs.
          </p>
        </div>

        <div className="w-full flex flex-col items-center gap-10 mt-auto">
          <div className="flex gap-2">
            <span className="h-1.5 w-6 rounded-full bg-primary transition-all"></span>
            <span className="h-1.5 w-1.5 rounded-full bg-outline-variant/30"></span>
            <span className="h-1.5 w-1.5 rounded-full bg-outline-variant/30"></span>
          </div>

          <button 
            onClick={() => navigate('/auth')}
            className="w-full h-14 cta-gradient text-white font-bold text-lg rounded-[14px] shadow-lg shadow-primary/10 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            Next
            <ArrowRight size={20} />
          </button>
        </div>
      </main>
    </motion.div>
  );
}
