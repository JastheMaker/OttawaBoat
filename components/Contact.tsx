
import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    boatInfo: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.message) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { error: sbError } = await supabase
        .from('leads')
        .insert([
          {
            full_name: formData.fullName,
            boat_info: formData.boatInfo,
            message: formData.message,
            source: 'contact_form'
          }
        ]);

      if (sbError) throw sbError;

      setSubmitted(true);
      setFormData({ fullName: '', boatInfo: '', message: '' });
    } catch (err: any) {
      console.error('Supabase Error:', err);
      setError("Failed to send message. Please try calling Jasser directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Info Side */}
          <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center text-white bg-gradient-to-br from-blue-700 to-blue-900">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Restore Your Shine?</h2>
            <p className="text-blue-100 text-lg mb-12">
              Contact Jasser directly for immediate booking or custom package requests. We are mobile and serve all major marinas in the Ottawa region.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-blue-200 uppercase text-xs font-bold tracking-widest mb-1">Direct Line</h4>
                  <a href="tel:4389924701" className="text-2xl font-bold hover:text-white transition-colors">438-992-4701</a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-blue-200 uppercase text-xs font-bold tracking-widest mb-1">Service Area</h4>
                  <p className="text-2xl font-bold">Kanata, Ottawa River & Rideau Canal</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-blue-200 uppercase text-xs font-bold tracking-widest mb-1">Owner</h4>
                  <p className="text-2xl font-bold">Jasser Affi</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Side */}
          <div className="lg:w-1/2 p-12 lg:p-20 bg-slate-50 flex flex-col justify-center relative">
            {submitted ? (
              <div className="text-center animate-fade-in-down">
                <div className="bg-green-100 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                <p className="text-slate-600 mb-8">Thanks for reaching out. Jasser will contact you shortly to discuss your boat detailing needs.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-slate-900 mb-8">Send a Message</h3>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium border border-red-100">
                      {error}
                    </div>
                  )}
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">Boat Model & Size</label>
                    <input 
                      type="text" 
                      value={formData.boatInfo}
                      onChange={(e) => setFormData({...formData, boatInfo: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                      placeholder="Sea-Doo Switch 21ft"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">How can we help? *</label>
                    <textarea 
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                      placeholder="Tell us about the condition of your boat..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-5 rounded-xl font-bold text-lg shadow-xl shadow-blue-100 transition-transform active:scale-95 flex items-center justify-center"
                  >
                    {loading ? (
                      <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : 'Request Appointment'}
                  </button>
                  <p className="text-center text-slate-400 text-xs font-medium">
                    We'll get back to you within 24 hours.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
