import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Network, Eye, Mail, Lock } from 'lucide-react';

export default function Auth() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col min-h-screen bg-surface relative overflow-hidden"
    >
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl h-20 flex items-center px-8">
        <div className="flex items-center gap-3 max-w-5xl mx-auto w-full">
          <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Network size={22} className="text-white" />
          </div>
          <h1 className="text-xl font-black text-on-surface tracking-tighter uppercase">ImpactNet</h1>
        </div>
      </header>

      <section className="flex-1 px-6 pt-32 pb-12 flex flex-col items-center justify-center">
        <div className="w-full max-w-[440px]">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-black text-on-surface tracking-tighter leading-none mb-3">Welcome back</h2>
            <p className="text-on-surface-variant text-base font-bold tracking-tight">Join the global coordination network.</p>
          </div>

          <div className="bg-surface-container-low p-1.5 rounded-[20px] flex mb-10 shadow-inner">
            <button className="flex-1 py-3.5 rounded-[16px] text-sm font-black uppercase tracking-widest transition-all bg-white text-primary shadow-xl">
              Sign In
            </button>
            <button className="flex-1 py-3.5 rounded-[16px] text-sm font-black uppercase tracking-widest text-on-surface-variant transition-all hover:text-on-surface">
              Register
            </button>
          </div>

          <form 
            className="space-y-8"
            onSubmit={(e) => {
              e.preventDefault();
              navigate('/dashboard');
            }}
          >
            <div className="space-y-3">
              <label className="text-xs font-black text-on-surface uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <input 
                  className="w-full h-[64px] px-6 bg-surface-container-lowest border-2 border-transparent rounded-[20px] text-on-surface font-bold placeholder:text-outline/40 ring-1 ring-outline-variant/20 focus:ring-8 focus:ring-primary/5 focus:border-primary/20 transition-all outline-none shadow-sm" 
                  placeholder="name@impactnet.org" 
                  type="email" 
                  required
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-outline-variant">
                  <Mail size={20} />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-black text-on-surface uppercase tracking-widest">Password</label>
                <button type="button" className="text-xs font-black text-primary hover:text-primary-container transition-colors uppercase tracking-widest">Forgot?</button>
              </div>
              <div className="relative">
                <input 
                  className="w-full h-[64px] px-6 bg-surface-container-lowest border-2 border-transparent rounded-[20px] text-on-surface font-bold placeholder:text-outline/40 ring-1 ring-outline-variant/20 focus:ring-8 focus:ring-primary/5 focus:border-primary/20 transition-all outline-none shadow-sm" 
                  placeholder="••••••••" 
                  type="password" 
                  required
                />
                <button className="absolute right-6 top-1/2 -translate-y-1/2 text-outline-variant hover:text-on-surface-variant transition-colors" type="button">
                  <Eye size={20} />
                </button>
              </div>
            </div>

            <button 
              className="w-full h-[64px] rounded-[20px] cta-gradient text-white font-black text-lg uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 active:scale-[0.98] transition-all hover:brightness-110" 
              type="submit"
            >
              Sign In
            </button>
          </form>

          <div className="relative my-12 flex items-center">
            <div className="flex-grow border-t-2 border-outline-variant/10"></div>
            <span className="flex-shrink mx-6 text-[10px] font-black uppercase tracking-[0.3em] text-outline/50">Or continue with</span>
            <div className="flex-grow border-t-2 border-outline-variant/10"></div>
          </div>

          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full h-[64px] rounded-[20px] border-2 border-outline-variant/20 bg-white flex items-center justify-center gap-4 active:scale-[0.98] transition-all group hover:bg-surface-container-low"
          >
            <svg height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            <span className="text-on-surface font-black text-base uppercase tracking-widest">Google Account</span>
          </button>
        </div>
      </section>

      <div className="absolute bottom-0 left-0 right-0 h-64 bg-surface-container-low -z-10 rounded-t-[80px] opacity-50"></div>
    </motion.div>
  );
}
