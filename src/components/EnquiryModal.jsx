import { useState } from 'react';
import { DEGREES_DATA } from '../data/degrees';

export default function EnquiryModal({ isOpen, onClose, initialDegreeId }) {
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    degreeId: initialDegreeId || '',
    message: ''
  });

  if (!isOpen) return null;

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    // Simulate API request success
    setEnquirySuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-zoom-in">
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <i className="bi bi-chat-text text-primary"></i> Degree Enquiry
          </h3>
          <p className="text-xs text-slate-400 mt-1">Get detailed course structure, syllabus and scholarship eligibility directly to your mailbox.</p>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <i className="bi bi-x-lg text-sm"></i>
          </button>
        </div>

        {/* Content Form / Success Message */}
        <div className="p-6">
          {enquirySuccess ? (
            // Success screen
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 text-emerald-500 rounded-full flex items-center justify-center text-3xl mx-auto animate-bounce">
                <i className="bi bi-check-circle-fill"></i>
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-slate-900">Enquiry Submitted!</h4>
                <p className="text-sm text-slate-500">We have received your details. One of our admission experts will reach out to you shortly.</p>
              </div>
              <button
                onClick={onClose}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-2 rounded-full text-sm mt-4 cursor-pointer"
              >
                Close Window
              </button>
            </div>
          ) : (
            // Standard form
            <form onSubmit={handleEnquirySubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jane Doe"
                  value={enquiryForm.name}
                  onChange={(e) => setEnquiryForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 px-4 text-sm outline-none transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. jane.doe@example.com"
                  value={enquiryForm.email}
                  onChange={(e) => setEnquiryForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 px-4 text-sm outline-none transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Select Degree of Interest</label>
                <select
                  value={enquiryForm.degreeId}
                  onChange={(e) => setEnquiryForm(prev => ({ ...prev, degreeId: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 px-4 text-sm outline-none transition-colors cursor-pointer"
                >
                  <option value="">-- General Inquiry --</option>
                  {DEGREES_DATA.map((deg) => (
                    <option key={deg.id} value={deg.id}>{deg.title} ({deg.university})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase">Message</label>
                <textarea
                  rows="3"
                  placeholder="Ask us about tuition fees, schedule options, or credit transfers..."
                  value={enquiryForm.message}
                  onChange={(e) => setEnquiryForm(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl py-2.5 px-4 text-sm outline-none transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-xl transition-all shadow-md mt-6 cursor-pointer"
              >
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
