import { CheckCircle2, MessageCircle, X, ShieldCheck, FileText } from 'lucide-react';
import { SCHOOL_PROFILE } from '../data/schoolData';

export interface SubmittedAdmission {
  referenceId: string;
  studentName: string;
  guardianName: string;
  phone: string;
  grade: string;
  previousSchool: string;
  transport: 'Yes' | 'No';
  whatsappUrl: string;
}

interface ConfirmationModalProps {
  submission: SubmittedAdmission | null;
  onClose: () => void;
}

export function AdmissionConfirmationModal({ submission, onClose }: ConfirmationModalProps) {
  if (!submission) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation dialog"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
          <span className="text-sm font-semibold">Registration Recorded</span>
        </div>

        <h3 id="confirmation-modal-title" className="text-2xl font-bold tracking-tight">
          Admission Inquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Thank you, <strong className="font-semibold text-slate-900 dark:text-white">{submission.guardianName}</strong>.
          Your inquiry for <strong className="font-semibold text-slate-900 dark:text-white">{submission.studentName}</strong>{' '}
          is ready. Send it directly to the Admission Office on WhatsApp to schedule your campus assessment.
        </p>

        <dl className="mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 text-sm dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex justify-between px-4 py-2.5">
            <dt className="text-slate-500 dark:text-slate-400">Reference ID</dt>
            <dd className="font-mono-tabular font-semibold">{submission.referenceId}</dd>
          </div>
          <div className="flex justify-between px-4 py-2.5">
            <dt className="text-slate-500 dark:text-slate-400">Class / Wing</dt>
            <dd className="font-medium text-right">{submission.grade}</dd>
          </div>
          <div className="flex justify-between px-4 py-2.5">
            <dt className="text-slate-500 dark:text-slate-400">Contact Number</dt>
            <dd className="font-mono-tabular font-medium">{submission.phone}</dd>
          </div>
          <div className="flex justify-between px-4 py-2.5">
            <dt className="text-slate-500 dark:text-slate-400">School Transport</dt>
            <dd className="font-medium">{submission.transport}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submission.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            Send Admission Form on WhatsApp
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

interface PolicyModalProps {
  policyType: 'privacy' | 'admission' | null;
  onClose: () => void;
}

export function PolicyModal({ policyType, onClose }: PolicyModalProps) {
  if (!policyType) return null;

  const isPrivacy = policyType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
    >
      <div className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close policy modal"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-3 inline-flex items-center gap-2 text-blue-800 dark:text-amber-400">
          {isPrivacy ? <ShieldCheck className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
          <span className="text-xs font-semibold tracking-wide">
            {SCHOOL_PROFILE.name}
          </span>
        </div>

        <h3 id="policy-modal-title" className="text-2xl font-bold tracking-tight">
          {isPrivacy ? 'Student & Parent Privacy Policy' : 'Admission & Merit Scholarship Policy'}
        </h3>

        {isPrivacy ? (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              <strong>1. Information Collected:</strong> Student name, father or guardian name, contact telephone/WhatsApp
              number, previous academic institution, and transport requirements submitted via our inquiry desk are used
              exclusively for admission counseling and campus visit scheduling.
            </p>
            <p>
              <strong>2. Zero Third-Party Sharing:</strong> Family phone numbers and student academic records are never
              sold, rented, or shared with external marketing agencies.
            </p>
            <p>
              <strong>3. Campus Security & Media:</strong> {SCHOOL_PROFILE.name} maintains closed-circuit monitoring at
              campus entrances and corridors strictly for student safety at {SCHOOL_PROFILE.street}, {SCHOOL_PROFILE.area},{' '}
              {SCHOOL_PROFILE.city}.
            </p>
            <p>
              <strong>4. Contact Data Custodian:</strong> To update or remove any admission inquiry details, contact the
              Principal Office directly at {SCHOOL_PROFILE.phoneDisplay}.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              <strong>1. Age & Placement Assessment:</strong> Admissions for Playgroup through Prep are conducted via an
              informal interactive readiness session. Admissions for Grade 1 through Grade 10 require a written diagnostic
              evaluation in English, Mathematics, and Science/Urdu.
            </p>
            <p>
              <strong>2. Required Documents:</strong> Upon seat confirmation, parents provide two passport-size student
              photographs, a copy of the Child Registration Certificate (B-Form) or Birth Certificate, guardian CNIC copy,
              and School Leaving Certificate (for Grade 2 and above).
            </p>
            <p>
              <strong>3. Merit & Need Scholarships:</strong> Students scoring 90%+ in BISE Multan or internal scholarship
              assessments qualify for tuition concessions for the 2026–2027 academic session.
            </p>
            <p>
              <strong>4. Office Timings:</strong> Admission counseling is available Monday to Saturday, 8:00 AM to 7:00 PM
              at {SCHOOL_PROFILE.address}.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
