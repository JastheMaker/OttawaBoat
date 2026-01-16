
import React, { useState, useMemo } from 'react';
import { supabase } from '../lib/supabase';

const QuoteCalculator: React.FC = () => {
  const [boatSize, setBoatSize] = useState(20);
  const [serviceType, setServiceType] = useState('exterior');
  const [isLogging, setIsLogging] = useState(false);

  const estimate = useMemo(() => {
    let base = 0;
    const sizeMultiplier = boatSize / 15; // Normalized to 15ft

    switch (serviceType) {
      case 'exterior': base = 150; break;
      case 'interior': base = 200; break;
      case 'full': base = 400; break;
      case 'seasonal': base = 800; break;
      default: base = 150;
    }

    const price = base * sizeMultiplier;
    return Math.round(price);
  }, [boatSize, serviceType]);

  const handleBooking = async () => {
    setIsLogging(true);
    try {
      // Log the quote in Supabase for follow-up before redirecting to WhatsApp
      await supabase.from('leads').insert([{
        boat_info: `${boatSize}ft Boat`,
        message: `User generated quote for ${serviceType} service: $${estimate}`,
        source: 'quote_calculator'
      }]);
    } catch (e) {
      console.warn('Could not log quote lead:', e);
    } finally {
      setIsLogging(false);
      window.open(`https://wa.me/14389924701?text=Hi Jasser, I'd like to book a ${serviceType} service for my ${boatSize}ft boat. Estimated: $${estimate}`, '_blank');
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <div className="space-y-8">
        {/* Boat Size */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <label className="text-slate-900 font-bold uppercase text-xs tracking-wider">Boat Length (ft)</label>
            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg font-bold">{boatSize} ft</span>
          </div>
          <input
            type="range"
            min="10"
            max="60"
            step="1"
            value={boatSize}
            onChange={(e) => setBoatSize(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tighter">
            <span>Small (10ft)</span>
            <span>Yacht (60ft+)</span>
          </div>
        </div>

        {/* Service Type */}
        <div>
          <label className="block text-slate-900 font-bold uppercase text-xs tracking-wider mb-4">Service Required</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'exterior', label: 'Exterior Wash' },
              { id: 'interior', label: 'Interior Detail' },
              { id: 'full', label: 'Full Detail + Wax' },
              { id: 'seasonal', label: 'Seasonal Package' },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setServiceType(s.id)}
                className={`py-3 px-4 rounded-xl text-sm font-bold transition-all border ${
                  serviceType === s.id
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase mb-1">Estimated Starting Price</p>
              <p className="text-4xl font-bold text-slate-900">${estimate}</p>
            </div>
            <button 
              onClick={handleBooking}
              disabled={isLogging}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold flex items-center shadow-lg shadow-green-100 transition-all active:scale-95 disabled:opacity-50"
            >
              {isLogging ? (
                <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              )}
              {isLogging ? 'Processing...' : 'WhatsApp Booking'}
            </button>
          </div>
          <p className="text-[10px] text-slate-400 mt-4 font-medium italic">
            *This is an estimate. Final pricing depends on condition of the boat and specific requirements. Mobile travel fees may apply outside Kanata.
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuoteCalculator;
