import React from 'react';
import { useUniverse } from '../context/UniverseContext';

export const SyncModal: React.FC = () => {
  const {
    syncModalOpen,
    setSyncModalOpen,
    user,
    authError,
    isSyncingCloud,
    hasSyncedStarterToCloud,
    signInWithGoogle,
    signOutUser,
    syncStarterDataToCloud,
  } = useUniverse();

  if (!syncModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-midnight/70 flex items-center justify-center p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sync-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSyncModalOpen(false);
      }}
    >
      <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-md w-full p-gutter-xl shadow-xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary">
              Between Us · Cloud Vault
            </span>
            <h3 id="sync-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Dhruv &amp; Addy&apos;s Sanctuary
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSyncModalOpen(false)}
            aria-label="Close"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {user ? (
          <div className="flex flex-col gap-gutter-md">
            <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">
                Signed in &amp; syncing live
              </span>
              <span className="font-headline text-title-lg text-light-on-surface">
                {user.displayName || 'Between Us Member'}
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                {user.email}
              </span>
            </div>

            {!hasSyncedStarterToCloud && (
              <button
                type="button"
                disabled={isSyncingCloud}
                onClick={() => void syncStarterDataToCloud()}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant font-label text-label-lg hover:opacity-90 disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  cloud_upload
                </span>
                <span>{isSyncingCloud ? 'Syncing...' : 'Save starter memories to cloud'}</span>
              </button>
            )}

            <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container text-light-on-surface-variant hover:text-light-on-surface font-label text-label-sm"
              >
                Sign out
              </button>
              <button
                type="button"
                onClick={() => setSyncModalOpen(false)}
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Back to universe
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant">
              Your letters, diary pages, and pinned memories are currently saved in this browser.
              Sign in with Google to sync your private universe across devices in Firestore.
            </p>
            {authError && (
              <p className="p-gutter-sm rounded bg-light-error-container text-light-on-error-container font-label text-label-sm">
                {authError}
              </p>
            )}
            <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setSyncModalOpen(false)}
                className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container text-light-on-surface font-label text-label-lg"
              >
                Keep local
              </button>
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-90"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  cloud_sync
                </span>
                <span>Sign in with Google</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
