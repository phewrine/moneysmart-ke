'use client';

import { useState } from 'react';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ 
          type: 'success', 
          message: 'Successfully subscribed! Check your email for updates.' 
        });
        setEmail('');
      } else {
        setStatus({ 
          type: 'error', 
          message: data.error || 'Subscription failed. Please try again.' 
        });
      }
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: 'Something went wrong. Please try again later.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-4">
          <Mail size={48} className="text-yellow-300" />
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Get Smart Money Tips Every Week!
        </h2>
        
        <p className="text-lg mb-8 opacity-90">
          Join 2,000+ readers who get our free email updates on saving, investing, and managing money in Kenya.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            disabled={loading}
            className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-yellow-300 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-yellow-300 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-400 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>

        {/* Status Messages */}
        {status.message && (
          <div className={`mt-6 p-4 rounded-lg flex items-center justify-center gap-2 max-w-xl mx-auto ${
            status.type === 'success' 
              ? 'bg-green-500/20 text-green-100 border border-green-400' 
              : 'bg-red-500/20 text-red-100 border border-red-400'
          }`}>
            {status.type === 'success' ? (
              <CheckCircle size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
            <p>{status.message}</p>
          </div>
        )}
      </div>
    </section>
  );
}