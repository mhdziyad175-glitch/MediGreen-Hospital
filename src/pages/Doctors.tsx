import { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { MOCK_DOCTORS, DEPARTMENTS } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Calendar, MapPin, Star, ArrowRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import AppointmentModal from '../components/AppointmentModal';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

export default function Doctors() {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || 'all';
  
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [selectedDoctor, setSelectedDoctor] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { user, login } = useAuth();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'doctors'));
        const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        if (docs.length === 0) {
          setDoctors(MOCK_DOCTORS);
        } else {
          setDoctors(docs);
        }
      } catch (error) {
        console.error("Error fetching doctors:", error);
        setDoctors(MOCK_DOCTORS);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'all' || doc.department.toLowerCase() === selectedDept.toLowerCase();
    return matchesSearch && matchesDept;
  });

  const handleBookClick = (doctor: any) => {
    if (!user) {
      login();
      return;
    }
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Our Specialists</h1>
          <p className="text-slate-600 text-sm">Find the right doctor for your health needs.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-grow sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search doctors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-emerald-100 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="pl-10 pr-8 py-2 border border-emerald-100 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm appearance-none cursor-pointer"
            >
              <option value="all">All Departments</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredDoctors.map((doctor) => (
              <motion.div
                key={doctor.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-2xl shadow-sm border border-emerald-50 overflow-hidden hover:shadow-md transition-all group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-emerald-600 flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 fill-emerald-600" />
                    <span>4.9</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full uppercase tracking-wider">
                      {doctor.department}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-2">{doctor.name}</h3>
                    <p className="text-slate-500 text-sm">{doctor.specialty}</p>
                  </div>
                  
                  <p className="text-slate-600 text-sm mb-6 line-clamp-2">
                    {doctor.bio}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-6">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                      <span>{doctor.availability.length} days/wk</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-emerald-500" />
                      <span>Main Clinic</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleBookClick(doctor)}
                    className="w-full py-2.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                  >
                    Book Appointment <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {filteredDoctors.length === 0 && !loading && (
        <div className="text-center py-20">
          <p className="text-slate-500">No doctors found matching your criteria.</p>
        </div>
      )}

      {selectedDoctor && (
        <AppointmentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          doctor={selectedDoctor}
        />
      )}
    </div>
  );
}
