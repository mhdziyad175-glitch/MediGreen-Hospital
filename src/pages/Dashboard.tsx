import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, orderBy, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, FileText, Plus, Trash2, CheckCircle2, AlertCircle, ExternalLink, User, Activity, FileUp } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'appointments' | 'reports'>('appointments');
  
  // Report Upload State
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportUrl, setReportUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!user) return;

    const qAppointments = query(
      collection(db, 'appointments'),
      where('patientId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const qReports = query(
      collection(db, 'reports'),
      where('patientId', '==', user.uid),
      orderBy('date', 'desc')
    );

    const unsubAppointments = onSnapshot(qAppointments, (snapshot) => {
      setAppointments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    const unsubReports = onSnapshot(qReports, (snapshot) => {
      setReports(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubAppointments();
      unsubReports();
    };
  }, [user]);

  const handleUploadReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !reportTitle || !reportUrl) return;

    setUploading(true);
    try {
      await addDoc(collection(db, 'reports'), {
        patientId: user.uid,
        title: reportTitle,
        url: reportUrl,
        date: new Date().toISOString(),
        description: 'Uploaded by patient'
      });
      setIsUploadOpen(false);
      setReportTitle('');
      setReportUrl('');
    } catch (error) {
      console.error("Error uploading report:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteReport = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      await deleteDoc(doc(db, 'reports', id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Profile */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-sm sticky top-24">
            <div className="text-center mb-8">
              <div className="relative inline-block mb-4">
                <img
                  src={user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName}`}
                  alt="Profile"
                  className="w-24 h-24 rounded-full border-4 border-emerald-50 shadow-sm"
                />
                <div className="absolute bottom-1 right-1 w-6 h-6 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
              <h2 className="text-xl font-bold text-slate-900">{user?.displayName}</h2>
              <p className="text-sm text-slate-500">{user?.email}</p>
              <div className="mt-4 inline-flex items-center px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full uppercase tracking-wider">
                {profile?.role || 'Patient'}
              </div>
            </div>
            
            <div className="space-y-2">
              <button
                onClick={() => setActiveTab('appointments')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all",
                  activeTab === 'appointments' ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-slate-500 hover:bg-emerald-50"
                )}
              >
                <Calendar className="w-5 h-5" />
                Appointments
              </button>
              <button
                onClick={() => setActiveTab('reports')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all",
                  activeTab === 'reports' ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-slate-500 hover:bg-emerald-50"
                )}
              >
                <FileText className="w-5 h-5" />
                Medical Reports
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">
              {activeTab === 'appointments' ? 'My Appointments' : 'Medical Reports'}
            </h1>
            {activeTab === 'reports' && (
              <button
                onClick={() => setIsUploadOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-sm"
              >
                <Plus className="w-4 h-4" /> Upload Report
              </button>
            )}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600"></div>
            </div>
          ) : (
            <div className="space-y-4">
              {activeTab === 'appointments' ? (
                appointments.length > 0 ? (
                  appointments.map((apt) => (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={apt.id}
                      className="bg-white p-6 rounded-2xl border border-emerald-50 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                          <Activity className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">{apt.doctorName}</h3>
                          <p className="text-xs text-emerald-600 font-semibold uppercase tracking-wider">{apt.doctorSpecialty}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-6">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Calendar className="w-4 h-4 text-emerald-500" />
                          <span>{format(new Date(apt.date), 'MMM d, yyyy')}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Clock className="w-4 h-4 text-emerald-500" />
                          <span>{apt.time}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                          apt.status === 'confirmed' ? "bg-emerald-100 text-emerald-700" : 
                          apt.status === 'cancelled' ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                        )}>
                          {apt.status}
                        </span>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-emerald-200">
                    <Calendar className="w-12 h-12 text-emerald-200 mx-auto mb-4" />
                    <p className="text-slate-500">No appointments scheduled yet.</p>
                  </div>
                )
              ) : (
                reports.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {reports.map((report) => (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        key={report.id}
                        className="bg-white p-6 rounded-2xl border border-emerald-50 shadow-sm hover:shadow-md transition-all group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="p-3 bg-emerald-50 rounded-xl">
                            <FileText className="w-6 h-6 text-emerald-600" />
                          </div>
                          <button
                            onClick={() => handleDeleteReport(report.id)}
                            className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">{report.title}</h3>
                        <p className="text-xs text-slate-500 mb-4">{format(new Date(report.date), 'MMM d, yyyy')}</p>
                        <a
                          href={report.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700"
                        >
                          View Document <ExternalLink className="w-4 h-4" />
                        </a>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-emerald-200">
                    <FileText className="w-12 h-12 text-emerald-200 mx-auto mb-4" />
                    <p className="text-slate-500">No medical reports uploaded yet.</p>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploadOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUploadOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <FileUp className="w-6 h-6 text-emerald-600" /> Upload Report
                </h2>
                <button onClick={() => setIsUploadOpen(false)} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleUploadReport} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Report Title</label>
                  <input
                    type="text"
                    required
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    placeholder="e.g., Blood Test Results"
                    className="w-full p-3 border border-emerald-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Document URL</label>
                  <input
                    type="url"
                    required
                    value={reportUrl}
                    onChange={(e) => setReportUrl(e.target.value)}
                    placeholder="https://example.com/report.pdf"
                    className="w-full p-3 border border-emerald-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-sm"
                  />
                  <p className="mt-2 text-[10px] text-slate-400 italic">
                    Note: In a real app, this would be a file upload. For this demo, please provide a URL.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                >
                  {uploading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Confirm Upload'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function X({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  );
}
