import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, FileText, CheckCircle2 } from 'lucide-react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { format, addDays, startOfToday } from 'date-fns';
import { cn } from '../lib/utils';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor: any;
}

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
];

export default function AppointmentModal({ isOpen, onClose, doctor }: AppointmentModalProps) {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const dates = Array.from({ length: 7 }, (_, i) => addDays(startOfToday(), i + 1));

  const handleBooking = async () => {
    if (!user || !selectedDate || !selectedTime) return;
    
    setLoading(true);
    try {
      await addDoc(collection(db, 'appointments'), {
        patientId: user.uid,
        patientName: user.displayName,
        patientEmail: user.email,
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        date: selectedDate,
        time: selectedTime,
        notes,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setStep(1);
        setSelectedDate('');
        setSelectedTime('');
        setNotes('');
      }, 2000);
    } catch (error) {
      console.error("Error booking appointment:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
          >
            {success ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h2>
                <p className="text-slate-500">Your appointment with {doctor.name} has been scheduled.</p>
              </div>
            ) : (
              <>
                <div className="p-6 border-b border-emerald-50 flex justify-between items-center bg-emerald-50/50">
                  <div className="flex items-center gap-3">
                    <img src={doctor.image} alt="" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                    <div>
                      <h2 className="font-bold text-slate-900 leading-tight">{doctor.name}</h2>
                      <p className="text-xs text-emerald-600 font-medium uppercase tracking-wider">{doctor.specialty}</p>
                    </div>
                  </div>
                  <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <div className="p-6">
                  {step === 1 ? (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-emerald-600" /> Select Date
                        </label>
                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                          {dates.map((date) => {
                            const dateStr = format(date, 'yyyy-MM-dd');
                            const isSelected = selectedDate === dateStr;
                            return (
                              <button
                                key={dateStr}
                                onClick={() => setSelectedDate(dateStr)}
                                className={cn(
                                  "flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center transition-all border",
                                  isSelected 
                                    ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-100" 
                                    : "bg-white border-emerald-100 text-slate-600 hover:border-emerald-300"
                                )}
                              >
                                <span className="text-[10px] font-bold uppercase opacity-70">{format(date, 'EEE')}</span>
                                <span className="text-lg font-bold">{format(date, 'd')}</span>
                                <span className="text-[10px] font-bold uppercase opacity-70">{format(date, 'MMM')}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-emerald-600" /> Select Time
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {TIME_SLOTS.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={cn(
                                "py-2 px-3 rounded-xl text-xs font-semibold transition-all border",
                                selectedTime === time
                                  ? "bg-emerald-600 border-emerald-600 text-white"
                                  : "bg-white border-emerald-100 text-slate-600 hover:border-emerald-300"
                              )}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        disabled={!selectedDate || !selectedTime}
                        onClick={() => setStep(2)}
                        className="w-full py-3 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-100"
                      >
                        Continue
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                          <FileText className="w-4 h-4 text-emerald-600" /> Additional Notes
                        </label>
                        <textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Tell us about your symptoms or any specific concerns..."
                          className="w-full p-4 border border-emerald-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-sm min-h-[120px]"
                        />
                      </div>

                      <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                        <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">Summary</h4>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Doctor</span>
                          <span className="font-bold text-slate-900">{doctor.name}</span>
                        </div>
                        <div className="flex justify-between text-sm mt-1">
                          <span className="text-slate-600">Date & Time</span>
                          <span className="font-bold text-slate-900">{format(new Date(selectedDate), 'MMMM d, yyyy')} at {selectedTime}</span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => setStep(1)}
                          className="flex-1 py-3 bg-white text-slate-600 font-bold rounded-2xl border border-emerald-100 hover:bg-emerald-50 transition-all"
                        >
                          Back
                        </button>
                        <button
                          onClick={handleBooking}
                          disabled={loading}
                          className="flex-[2] py-3 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                        >
                          {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Confirm Booking'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
