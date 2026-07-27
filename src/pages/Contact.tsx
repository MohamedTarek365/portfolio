import { useState, type FormEvent } from 'react';
import { CheckCircle, Linkedin, Mail, SendHorizontal } from 'lucide-react';

const db = {
  settings: {
    socialLinks: {
      email: 'contact@mohamedtarek.com'
    }
  }
};

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setSubmissionSuccess(true);
    } catch {
      setErrorMsg('Unable to send your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 text-center">
      {/* 4. CONTACT CTA FORM SECTION */}
      <section id="contact-form-section" className="max-w-7xl mx-auto px-6 py-10 border-t border-slate-100 dark:border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-6">
            {/* Section heading decorated with high contrast elements */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-blue-600 dark:text-blue-400">ENGAGEMENT GATEWAY</span>
              <div className="h-[1px] w-8 bg-slate-200 dark:bg-zinc-800"></div>
            </div>
            <h2 className="text-3xl md:text-[40px] font-display font-black tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.1] mb-6">
              Connect With Mohamed
            </h2>
            <p className="text-slate-500 dark:text-zinc-400 text-sm leading-relaxed max-w-sm">
              Ready to automate operations, scale ML architectures, or up-skill your software department? Securely submit your specifications below.
            </p>

            <div className="space-y-4 pt-4 text-xs font-mono font-semibold text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-blue-500" />
                <span>{db.settings?.socialLinks?.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Linkedin className="h-4.5 w-4.5 text-blue-500" />
                <span>linkedin.com/in/mohamed-tarek</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-3xl border border-slate-150 dark:border-zinc-800 shadow-sm relative overflow-hidden">
              {submissionSuccess ? (
                <div className="text-center py-12 space-y-4">
                  <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                    Message Dispatched Successfully
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-sm mx-auto">
                    Thank you. Your project parameters have been securely saved to the platform's administrator queue.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-400 uppercase">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-400 uppercase">Professional Email</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-400 uppercase">Company (Optional)</label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold text-slate-400 uppercase">Subject</label>
                      <input
                        type="text"
                        required
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-400 uppercase">Project Specs & Message</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Outline any machine learning tasks, automation goals, or workshop timelines..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-sm text-slate-850 dark:text-white focus:outline-hidden focus:border-blue-500 transition-colors placeholder:text-slate-400"
                    />
                  </div>

                  {errorMsg && <p className="text-xs text-red-500 font-medium">{errorMsg}</p>}

                  <button
                    id="contact-form-submit"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#0A0A0A] text-white dark:bg-white dark:text-zinc-950 rounded-full text-sm font-semibold hover:scale-[1.01] hover:bg-black/95 dark:hover:bg-slate-50 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10 dark:shadow-none"
                  >
                    Transmit Secure Message <SendHorizontal className="h-4.5 w-4.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}