import React, { useState } from 'react';
import { useUniverse } from '../context/UniverseContext';

export const LoginGateView: React.FC = () => {
  const {
    user,
    authError,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
    resendVerificationEmail,
    refreshVerification,
    resetPassword,
    signOutUser,
  } = useUniverse();

  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setBusy(true);
    try {
      if (mode === 'signin') {
        await signInWithEmail(email, password);
      } else {
        await registerWithEmail(email, password);
      }
    } finally {
      setBusy(false);
    }
  };

  if (user && !user.emailVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-deep-midnight text-warm-cream px-4 py-12">
        <div className="w-full max-w-md rounded-2xl bg-light-surface text-light-on-surface p-8 shadow-2xl border border-light-outline-variant text-center space-y-5">
          <span
            className="material-symbols-outlined text-4xl text-light-primary"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            mark_email_unread
          </span>
          <h1 className="font-headline text-headline-sm">Verify your Gmail inbox</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            We sent a verification link to <strong>{user.email}</strong>. Open your Gmail inbox,
            click the link, and then press the button below to enter.
          </p>

          {authError && (
            <p className="text-body-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {authError}
            </p>
          )}

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={() => void refreshVerification()}
              className="w-full py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              I&apos;ve verified my email
            </button>
            <button
              type="button"
              onClick={() => void resendVerificationEmail()}
              className="w-full py-2.5 px-4 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-md border border-light-outline-variant hover:bg-light-surface-container-high transition-colors"
            >
              Resend verification email
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="text-label-sm text-light-on-surface-variant hover:underline pt-1"
            >
              Use a different account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-deep-midnight text-warm-cream px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-light-surface text-light-on-surface p-8 shadow-2xl border border-light-outline-variant space-y-6">
        <div className="text-center space-y-2">
          <span
            className="material-symbols-outlined text-4xl text-light-primary"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            auto_awesome
          </span>
          <h1 className="font-headline text-headline-md">A little universe, just for us.</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Somewhere between two people, there is a whole universe.
          </p>
        </div>

        {authError && (
          <p className="text-body-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-center">
            {authError}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="block font-label text-label-sm text-light-on-surface-variant">
              Authorized Gmail
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jaindhruv1980@gmail.com or aditi68702sd@gmail.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant text-light-on-surface text-body-md focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="space-y-1">
            <label className="block font-label text-label-sm text-light-on-surface-variant">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (min 6 characters)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container border border-light-outline-variant text-light-on-surface text-body-md focus:outline-none focus:border-light-primary"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity disabled:opacity-60"
          >
            {busy
              ? 'Please wait...'
              : mode === 'signin'
              ? 'Sign in with Email'
              : 'Create Account & Send Verification'}
          </button>
        </form>

        <div className="flex items-center justify-between text-center gap-2">
          <button
            type="button"
            onClick={() => setMode(mode === 'signin' ? 'register' : 'signin')}
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            {mode === 'signin'
              ? 'First time here? Create account'
              : 'Already verified? Sign in'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (email.trim()) void resetPassword(email);
            }}
            className="font-label text-label-sm text-light-on-surface-variant hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-light-outline-variant" />
          <span className="px-3 font-label text-label-sm text-light-on-surface-variant">or</span>
          <div className="flex-grow border-t border-light-outline-variant" />
        </div>

        <button
          type="button"
          onClick={() => void signInWithGoogle()}
          className="w-full py-2.5 px-4 rounded-full bg-light-surface-container hover:bg-light-surface-container-high border border-light-outline-variant font-label text-label-lg text-light-on-surface transition-colors"
        >
          Continue with Google
        </button>

        <p className="text-center font-label text-label-sm text-light-on-surface-variant">
          This little world belongs to two.
        </p>
      </div>
    </div>
  );
};
