
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import QuoteCalculator from './components/QuoteCalculator';
import AIAdvisor from './components/AIAdvisor';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLeads from './components/AdminLeads';
import { supabase } from './lib/supabase';

const App: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    // Listen for authentication changes
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // If Jasser is logged in and wants to see the dashboard
  if (session && showAdmin) {
    return (
      <div className="min-h-screen bg-slate-50">
        <nav className="bg-white shadow-sm py-4 border-b">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-slate-900">Admin Dashboard</h1>
            <div className="flex space-x-4">
              <button 
                onClick={() => setShowAdmin(false)}
                className="text-slate-600 hover:text-blue-600 font-medium"
              >
                View Website
              </button>
              <button 
                onClick={() => supabase.auth.signOut()}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-100 transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </nav>
        <main className="container mx-auto px-4 py-12">
          <AdminLeads />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col scroll-smooth">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <section id="quote" className="py-20 bg-blue-50">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Estimate Your Service</h2>
              <p className="text-lg text-slate-600 mb-8">
                Every boat is unique. Use our calculator to get an estimated price range for your specific needs on the Ottawa River or Rideau Canal.
              </p>
              <QuoteCalculator />
            </div>
            <div className="lg:sticky lg:top-24">
              <AIAdvisor />
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer onAdminClick={() => setShowAdmin(true)} session={session} />
    </div>
  );
};

export default App;
