import { useState, FormEvent } from 'react';
import { Mail, ArrowRight, Milestone, CheckCircle } from 'lucide-react';

export default function ContactInfo() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorStatus, setErrorStatus] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorStatus('Please provide a valid email address.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorStatus('Invalid email format, please verify.');
      return;
    }
    setErrorStatus('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-gradient-to-b from-navy-900 to-navy-950 overflow-hidden">
      {/* Absolute glow points */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-ocean-500/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Centered contact / brief request form */}
        <div className="max-w-xl mx-auto" id="contact-wrapper-flow">

          {/* Elegant Contact/Brief Request Form */}
          <div id="contact-right-form">
            <div className="glassmorphism-card rounded-3xl p-8 md:p-10 relative overflow-hidden" id="request-brief-form-card">
              {/* Wire lines decals */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-ocean-500/20 to-transparent blur-md pointer-events-none" />
              
              <div className="space-y-6 mb-8">
                <div className="w-10 h-10 rounded-xl bg-ocean-500/10 border border-ocean-500/25 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-ocean-400" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-xl text-white">Receive Engineering Brief</h3>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed">
                    Submit your email below to get immediate access to technical block diagrams, mechatronic CAN commands datasets, and physical catamaran hull blueprints.
                  </p>
                </div>
              </div>

              {submitted ? (
                /* Success Slate Card animation replacement */
                <div className="p-6 bg-emerald-500/15 border border-emerald-500/25 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 shadow-inner" id="submission-success-banner">
                  <CheckCircle className="w-8 h-8 text-emerald-400 animate-bounce" />
                  <div className="space-y-1.5">
                    <h4 className="font-display font-bold text-white text-base">Request Registered</h4>
                    <p className="font-sans text-xs text-gray-300 leading-normal">
                      The catamaran CAD schemas and technical manuals have been routed successfully to:
                    </p>
                    <p className="font-mono text-[11px] font-bold text-emerald-300 select-all underline bg-black/30 px-3 py-1.5 rounded-md mt-1 italic break-all">
                      {email}
                    </p>
                  </div>
                  <button
                    onClick={() => { setSubmitted(false); setEmail(''); }}
                    className="mt-2 text-[10px] font-mono font-medium uppercase tracking-widest text-[#9ca3af] hover:text-white underline transition-colors"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="engineering-brief-form" noValidate>
                  <div className="space-y-1">
                    <label htmlFor="user-email-input" className="font-mono text-[10px] uppercase text-gray-500 tracking-wider">
                      Business or Academic Email
                    </label>
                    <input
                      type="email"
                      id="user-email-input"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorStatus) setErrorStatus('');
                      }}
                      placeholder="e.g., researcher@university.edu"
                      className="w-full bg-navy-950/80 border border-white/10 hover:border-white/20 focus:border-ocean-400 flex px-4 py-4 rounded-xl font-sans text-sm text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                    />
                  </div>

                  {errorStatus && (
                    <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl" id="validation-error">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      <span className="font-mono text-[10px] text-red-300">{errorStatus}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 bg-white hover:bg-gray-100 text-navy-950 font-display font-semibold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center gap-2 transition-all duration-300"
                    id="submit-brief-request"
                  >
                    Request Brief Dossier
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="pt-2 flex justify-between items-center pointer-events-none text-center">
                    <span className="font-mono text-[8px] text-gray-600 uppercase tracking-widest flex items-center gap-1.5">
                      <Milestone className="w-3 h-3 text-ocean-400" /> SSL SECURE telemetric channel
                    </span>
                    <span className="font-mono text-[8.5px] text-gray-600 block">v1.1 Concept Release</span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
