import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Brain, Baby, Bone, Sun, Activity, ArrowRight, Shield, Clock, Users } from 'lucide-react';
import { DEPARTMENTS } from '../data/mockData';

const iconMap: any = { Heart, Brain, Baby, Bone, Sun, Activity };

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-emerald-50 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl font-extrabold text-slate-900 leading-tight mb-6">
                Your Health, Our <span className="text-emerald-600">Priority</span>.
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg">
                Experience world-class healthcare with a green touch. Modern facilities, expert doctors, and personalized care for you and your family.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/doctors"
                  className="px-8 py-3 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center gap-2"
                >
                  Book Appointment <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/doctors"
                  className="px-8 py-3 bg-white text-emerald-600 font-semibold rounded-full border border-emerald-200 hover:bg-emerald-50 transition-all"
                >
                  Find a Doctor
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-emerald-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
                alt="Hospital Interior"
                className="rounded-3xl shadow-2xl relative z-10 border-8 border-white"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Expert Doctors', value: '50+', icon: Users },
              { label: 'Patients Served', value: '10k+', icon: Shield },
              { label: 'Years Experience', value: '25+', icon: Clock },
              { label: 'Departments', value: '12+', icon: Activity },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="p-3 bg-emerald-50 rounded-2xl mb-3">
                  <stat.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <span className="text-3xl font-bold text-slate-900">{stat.value}</span>
                <span className="text-sm text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Departments</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We offer a wide range of medical services across various specialties to ensure comprehensive care for our patients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEPARTMENTS.map((dept, i) => {
              const Icon = iconMap[dept.icon];
              return (
                <motion.div
                  key={dept.id}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-50 hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{dept.name}</h3>
                  <p className="text-slate-600 text-sm mb-6">{dept.description}</p>
                  <Link to={`/doctors?dept=${dept.id}`} className="text-emerald-600 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                    View Specialists <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Book an Appointment?</h2>
          <p className="text-emerald-100 mb-10 max-w-xl mx-auto">
            Take the first step towards better health today. Our specialists are ready to help you.
          </p>
          <Link
            to="/doctors"
            className="px-10 py-4 bg-white text-emerald-600 font-bold rounded-full hover:bg-emerald-50 transition-all shadow-xl"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
