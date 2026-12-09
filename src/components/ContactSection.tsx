import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  preselectedProjectType: string;
}

const PROJECT_TYPE_OPTIONS = [
  'Website Development',
  'WordPress Development',
  'AI-Powered Applications',
  'AI Chatbots & Automation',
  'Prompt Engineering',
  'AI Tools Integration',
  'Website Redesign & Optimization',
  'Other / Remote Collaboration',
];

const BUDGET_OPTIONS = [
  'Prefer to discuss after scoping',
  'Small Project / Starter Scope',
  'Standard Website or WordPress Build',
  'Custom Web + AI Workflow Integration',
];

interface SubmissionState {
  status: 'idle' | 'submitting' | 'delivered' | 'placeholder_fallback' | 'error';
  message: string;
  mailtoUrl?: string;
  summaryText?: string;
}

export function ContactSection({ preselectedProjectType }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const [submission, setSubmission] = useState<SubmissionState>({
    status: 'idle',
    message: '',
  });

  useEffect(() => {
    if (!preselectedProjectType) return;
    const match = PROJECT_TYPE_OPTIONS.find(
      (opt) => opt.toLowerCase() === preselectedProjectType.toLowerCase()
    );
    if (match) {
      setProjectType(match);
    } else {
      setProjectType('Website Development');
      setDescription((prev) =>
        prev.trim()
          ? prev
          : `I would like to discuss a project related to ${preselectedProjectType}.`
      );
    }
  }, [preselectedProjectType]);

  const copyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim() || !description.trim()) {
      setSubmission({
        status: 'error',
        message: 'Please complete your Full Name, Email Address, and Project Description.',
      });
      return;
    }

    setSubmission({ status: 'submitting', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType,
          budget,
          description: description.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        delivered?: boolean;
        configured?: boolean;
        message?: string;
        mailtoUrl?: string;
        summaryText?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmission({
          status: 'error',
          message:
            data.message || 'Unable to process your inquiry. Please check your entries.',
        });
        return;
      }

      if (data.delivered) {
        setSubmission({
          status: 'delivered',
          message:
            data.message ||
            'Your project inquiry has been sent to Ayesha Javaid.',
        });
        setFullName('');
        setEmail('');
        setCompany('');
        setDescription('');
      } else {
        setSubmission({
          status: 'placeholder_fallback',
          message:
            data.message ||
            'Email delivery credentials are not configured on the server yet. Use your email client or copy your validated inquiry below.',
          mailtoUrl: data.mailtoUrl,
          summaryText: data.summaryText,
        });
      }
    } catch {
      setSubmission({
        status: 'error',
        message:
          'Could not reach the server endpoint. You can reach Ayesha directly at ayeshajavaid301@gmail.com.',
      });
    }
  };

  const copySummary = async () => {
    if (!submission.summaryText) return;
    try {
      await navigator.clipboard.writeText(submission.summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0B0B0D] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Details & Social Links */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
                10 · CONTACT &amp; COLLABORATION
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Have an Idea? Let&apos;s Build{' '}
                <span className="text-[#D92332]">Something Meaningful.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A6A6AA]">
                Whether you need a modern website, an AI-powered solution, or want to
                explore a collaboration, I&apos;d love to hear about your project.
              </p>

              {/* Direct Channels */}
              <div className="mt-9 space-y-4">
                <div className="rounded-sm border border-white/10 bg-[#151518] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-[#D92332]" />
                      <div>
                        <p className="text-xs text-[#A6A6AA]">Direct Email</p>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="text-sm font-semibold text-white transition-colors hover:text-[#D92332] sm:text-base"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={copyDirectEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-white/15 bg-[#0B0B0D] px-3 py-1.5 text-xs font-medium text-[#E6E6E8] transition-colors hover:border-[#D92332]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#D92332]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-sm border border-white/10 bg-[#151518] p-5 transition-colors hover:border-[#D92332]"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-[#D92332]" />
                    <div>
                      <p className="text-xs text-[#A6A6AA]">LinkedIn Profile</p>
                      <p className="text-sm font-semibold text-white">
                        Ayesha Javaid
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#D92332]">Connect</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-sm border border-white/10 bg-[#151518] p-5 transition-colors hover:border-[#D92332]"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-[#D92332]" />
                    <div>
                      <p className="text-xs text-[#A6A6AA]">GitHub Repositories</p>
                      <p className="text-sm font-semibold text-white">
                        @ayeshkhan753-jpg
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#D92332]">View Code</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2.5 border-t border-white/10 pt-6 text-sm text-[#A6A6AA]">
              <Globe className="h-4 w-4 shrink-0 text-[#D92332]" />
              <span>
                Based in {PROFILE.location} · Available for{' '}
                {PROFILE.workPreference}
              </span>
            </div>
          </div>

          {/* Right Column: Light Grey Form Fields on Charcoal Surface */}
          <div className="rounded-sm border border-white/10 bg-[#151518] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wide text-[#E6E6E8]"
                  >
                    FULL NAME <span className="text-[#D92332]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-sm bg-[#E6E6E8] px-4 py-3 text-sm text-[#0B0B0D] placeholder:text-[#52525B] focus:outline-2 focus:outline-[#D92332]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wide text-[#E6E6E8]"
                  >
                    EMAIL ADDRESS <span className="text-[#D92332]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-sm bg-[#E6E6E8] px-4 py-3 text-sm text-[#0B0B0D] placeholder:text-[#52525B] focus:outline-2 focus:outline-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold tracking-wide text-[#E6E6E8]"
                  >
                    COMPANY / BUSINESS <span className="text-[#A6A6AA]">(Optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization or brand name"
                    className="mt-2 w-full rounded-sm bg-[#E6E6E8] px-4 py-3 text-sm text-[#0B0B0D] placeholder:text-[#52525B] focus:outline-2 focus:outline-[#D92332]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-semibold tracking-wide text-[#E6E6E8]"
                  >
                    PROJECT TYPE
                  </label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-2 w-full rounded-sm bg-[#E6E6E8] px-4 py-3 text-sm text-[#0B0B0D] focus:outline-2 focus:outline-[#D92332]"
                  >
                    {PROJECT_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-budget"
                  className="block text-xs font-semibold tracking-wide text-[#E6E6E8]"
                >
                  ESTIMATED BUDGET <span className="text-[#A6A6AA]">(Optional)</span>
                </label>
                <select
                  id="contact-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-2 w-full rounded-sm bg-[#E6E6E8] px-4 py-3 text-sm text-[#0B0B0D] focus:outline-2 focus:outline-[#D92332]"
                >
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-description"
                  className="block text-xs font-semibold tracking-wide text-[#E6E6E8]"
                >
                  PROJECT DESCRIPTION <span className="text-[#D92332]">*</span>
                </label>
                <textarea
                  id="contact-description"
                  required
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share your goals, timeline, and what you would like to build..."
                  className="mt-2 w-full rounded-sm bg-[#E6E6E8] px-4 py-3 text-sm text-[#0B0B0D] placeholder:text-[#52525B] focus:outline-2 focus:outline-[#D92332]"
                />
              </div>

              {/* Honest Submission Feedback States */}
              {submission.status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-sm border border-[#D92332] bg-[#D92332]/15 p-4 text-sm text-white"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D92332]" />
                  <span>{submission.message}</span>
                </div>
              )}

              {submission.status === 'delivered' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-sm border border-white/25 bg-[#0B0B0D] p-4 text-sm text-white"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#D92332]" />
                  <span>{submission.message}</span>
                </div>
              )}

              {submission.status === 'placeholder_fallback' && (
                <div
                  role="status"
                  className="space-y-4 rounded-sm border border-[#D92332]/70 bg-[#0B0B0D] p-5 text-sm text-[#E6E6E8]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D92332]" />
                    <div>
                      <p className="font-semibold text-white">
                        Email Integration Placeholder Active
                      </p>
                      <p className="mt-1 leading-relaxed text-[#A6A6AA]">
                        {submission.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {submission.mailtoUrl && (
                      <a
                        href={submission.mailtoUrl}
                        className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-[#D92332] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B81C29]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email App</span>
                      </a>
                    )}
                    {submission.summaryText && (
                      <button
                        type="button"
                        onClick={copySummary}
                        className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-white/20 bg-[#151518] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D92332]"
                      >
                        {copiedSummary ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#D92332]" />
                            <span>Inquiry Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Inquiry Text</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submission.status === 'submitting'}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#D92332] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#B81C29] disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submission.status === 'submitting'
                    ? 'Submitting Inquiry...'
                    : 'Send Project Inquiry'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
