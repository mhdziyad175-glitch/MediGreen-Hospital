import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Stethoscope, Chrome, ArrowRight, ShieldCheck, Clock, HeartPulse } from 'lucide-react';
import { useEffect } from 'react';

export default function Login() {
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-emerald-50/50 p-4">
      <div className="max-w-4xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-100 overflow-hidden flex flex-col md:flex-row border border-emerald-100">
        {/* Left Side - Info */}
        <div className="md:w-1/2 bg-emerald-600 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full -mr-32 -mt-32 opacity-50 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-700 rounded-full -ml-24 -mb-24 opacity-50 blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 font-bold text-2xl mb-12">
              <Stethoscope className="w-8 h-8" />
              <span>MediGreen</span>
            </div>
            
            <h2 className="text-4xl font-bold leading-tight mb-8">
              Welcome to the <br />Future of Healthcare.
            </h2>
            
            <div className="space-y-6">
              {[
                { icon: ShieldCheck, text: 'Secure & Private Medical Records' },
                { icon: Clock, text: 'Instant Appointment Booking' },
                { icon: HeartPulse, text: 'Expert Specialist Consultations' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-emerald-100">
                  <div className="p-2 bg-emerald-500/30 rounded-xl backdrop-blur-sm">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative z-10 mt-12 pt-8 border-t border-emerald-500/30 text-emerald-200 text-xs">
            <p>© {new Date().getFullYear()} MediGreen Hospital. All rights reserved.</p>
          </div>
        </div>
        
        {/* Right Side - Login */}
        <div className="md:w-1/2 p-12 flex flex-col justify-center items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-sm"
          >
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Stethoscope className="w-8 h-8 text-emerald-600" />
            </div>
            
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Get Started</h1>
            <p className="text-slate-500 text-sm mb-10">
              Sign in with your Google account to access your patient dashboard and book appointments.
            </p>
            
            <button
              onClick={handleLogin}
              className="w-full py-4 bg-white border-2 border-slate-100 text-slate-700 font-bold rounded-2xl hover:border-emerald-500 hover:bg-emerald-50 transition-all flex items-center justify-center gap-3 group shadow-sm"
            >
              <Chrome className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
              <span>Continue with Google</span>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
            </button>
            
            <div className="mt-10 pt-8 border-t border-slate-50">
              <p className="text-xs text-slate-400">
                By signing in, you agree to our <br />
                <a href="#" className="text-emerald-600 hover:underline">Terms of Service</a> and <a href="#" className="text-emerald-600 hover:underline">Privacy Policy</a>.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
