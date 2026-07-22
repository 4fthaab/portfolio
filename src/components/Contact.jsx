import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, Send, CheckCircle2, XCircle } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import { profile } from '../data';

// EmailJS config — carried over from the previous portfolio.
// Get your own IDs at https://dashboard.emailjs.com if you want to swap accounts.
const EMAILJS_PUBLIC_KEY = '7l4r57mf8s_MAANhp';
const EMAILJS_SERVICE_ID = 'service_xb2kiyf';
const EMAILJS_TEMPLATE_ID = 'template_wvbzk78';

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      .then(() => {
        setStatus('success');
        formRef.current.reset();
        setTimeout(() => setStatus('idle'), 4000);
      })
      .catch(() => {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      });
  };

  return (
    <section id="contact" className="py-14 sm:py-24 border-t border-line bg-paper-alt">
      <div className="max-w-2xl mx-auto px-6">
        <p className="section-eyebrow">//contact.send()</p>
        <h2 className="section-title">Let's build something</h2>

        <form ref={formRef} onSubmit={handleSubmit} className="bg-paper border border-line rounded-2xl p-6 sm:p-8 mb-10">
          <div className="mb-5">
            <label htmlFor="name" className="block text-sm font-medium mb-1.5">
              Name
            </label>
            <input
              id="name"
              name="from_name"
              type="text"
              required
              placeholder="Your name"
              className="w-full bg-paper-alt border border-line rounded-lg px-4 py-2.5 text-sm focus:border-indigo transition-colors"
            />
          </div>
          <div className="mb-5">
            <label htmlFor="email" className="block text-sm font-medium mb-1.5">
              Email
            </label>
            <input
              id="email"
              name="from_email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full bg-paper-alt border border-line rounded-lg px-4 py-2.5 text-sm focus:border-indigo transition-colors"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-medium mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="What are you working on?"
              className="w-full bg-paper-alt border border-line rounded-lg px-4 py-2.5 text-sm focus:border-indigo transition-colors resize-none"
            />
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full justify-center disabled:opacity-60">
            {status === 'sending' ? (
              'Sending…'
            ) : (
              <>
                <Send size={16} /> Send message
              </>
            )}
          </button>

          {status === 'success' && (
            <p className="flex items-center gap-2 text-sm text-emerald-600 mt-3">
              <CheckCircle2 size={16} /> Message sent — I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 text-sm text-red-600 mt-3">
              <XCircle size={16} /> Something went wrong. Try emailing me directly instead.
            </p>
          )}
        </form>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mb-6 text-sm">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-slate hover:text-indigo transition-colors">
            <Mail size={16} /> {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate hover:text-indigo transition-colors">
            <LinkedinIcon size={22} />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-slate hover:text-indigo transition-colors">
            <GithubIcon size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
