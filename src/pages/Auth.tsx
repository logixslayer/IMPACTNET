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
      className="flex flex-col min-h-screen bg-surface max-w-[390px] mx-auto relative overflow-hidden"
    >
      <header className="fixed top-0 w-full max-w-[390px] z-50 bg-surface/80 backdrop-blur-xl h-16 flex items-center px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Network size={18} className="text-white" />
          </div>
          <h1 className="text-lg font-bold text-on-surface tracking-tight">ImpactNet</h1>
        </div>
      </header>

      <section className="flex-1 px-6 pt-24 pb-12 flex flex-col justify-center">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold text-on-surface tracking-tighter leading-tight">Welcome back</h2>
          <p className="text-on-surface-variant text-sm mt-2 font-medium">Join the coordination network.</p>
        </div>

        <div className="bg-surface-container-low p-1 rounded-[14px] flex mb-8">
          <button className="flex-1 py-2.5 rounded-[12px] text-sm font-semibold transition-all bg-surface-container-lowest text-primary shadow-sm">
            Sign In
          </button>
          <button className="flex-1 py-2.5 rounded-[12px] text-sm font-semibold text-on-surface-variant transition-all hover:text-on-surface">
            Register
          </button>
        </div>

        <form 
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            navigate('/dashboard');
          }}
        >
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-on-surface ml-1">Email Address</label>
            <div className="relative">
              <input 
                className="w-full h-[54px] px-4 bg-surface-container-lowest border-0 rounded-[14px] text-on-surface placeholder:text-outline/50 ring-1 ring-outline-variant/30 focus:ring-2 focus:ring-primary/40 transition-all outline-none" 
                placeholder="name@impactnet.org" 
                type="email" 
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-[13px] font-semibold text-on-surface">Password</label>
              <button type="button" className="text-[12px] font-bold text-primary hover:text-primary-container transition-colors">Forgot Password?</button>
            </div>
            <div className="relative">
              <input 
                className="w-full h-[54px] px-4 bg-surface-container-lowest border-0 rounded-[14px] text-on-surface placeholder:text-outline/50 ring-1 ring-outline-variant/30 focus:ring-2 focus:ring-primary/40 transition-all outline-none" 
                placeholder="••••••••" 
                type="password" 
                required
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant hover:text-on-surface-variant transition-colors" type="button">
                <Eye size={20} />
              </button>
            </div>
          </div>

          <button 
            className="w-full h-[54px] rounded-[14px] cta-gradient text-white font-bold text-base shadow-lg shadow-primary/10 active:scale-[0.98] transition-all" 
            type="submit"
          >
            Sign In
          </button>
        </form>

        <div className="relative my-10 flex items-center">
          <div className="flex-grow border-t border-outline-variant/20"></div>
          <span className="flex-shrink mx-4 text-[11px] font-bold uppercase tracking-widest text-outline/60">Or continue with Google</span>
          <div class="flex-grow border-t border-outline-variant/20"></div>
        </div>

        <button 
          onClick={() => navigate('/dashboard')}
          className="w-full h-[54px] rounded-[14px] border border-outline-variant/30 bg-surface-container-lowest flex items-center justify-center gap-3 active:scale-[0.98] transition-all group"
        >
          <svg height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
          </svg>
          <span className="text-on-surface font-semibold text-[15px]">Sign in with Google</span>
        </button>
      </section>

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-surface-container-low -z-10 rounded-t-[40px]"></div>
    </motion.div>
  );
}
