import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useUniverse } from '../context/UniverseContext';
import { STITCH_IMAGES } from '../data/seedData';
import { formatCountdown, formatInputDateToDisplay, formatInputDateOnly } from '../lib/dateUtils';
import { LetterItem } from '../types/universe';

export const LettersForDhruvView: React.FC<{ recipient?: 'Dhruv' | 'Addy' }> = ({
  recipient = 'Dhruv',
}) => {
  const author = recipient === 'Dhruv' ? 'Addy' : 'Dhruv';
  const { letters, nowMs, createLetter, promoteDraftLetter, currentPerson, requestMutualDelete } = useUniverse();
  const canWrite = currentPerson === author;
  const [perspective, setPerspective] = useState<'reader' | 'writer'>('reader');
  const [activeLetter, setActiveLetter] = useState<LetterItem | null>(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [unlockDate, setUnlockDate] = useState('2026-12-25');
  const [unlockTime, setUnlockTime] = useState('21:00');
  const [submitting, setSubmitting] = useState(false);

  const scopedLetters = letters.filter((l) => (l.recipient || 'Dhruv') === recipient);
  const vaultLetters = scopedLetters.filter((l) => l.status !== 'draft');
  const deskLetters = scopedLetters.filter((l) => l.status === 'scheduled' || l.status === 'draft');

  const handleCreate = async (status: 'draft' | 'scheduled') => {
    if (!title.trim() || !body.trim()) return;
    setSubmitting(true);
    try {
      await createLetter({
        title,
        body,
        unlockDate,
        unlockTime,
        status,
        sealIcon: status === 'draft' ? 'auto_awesome' : 'favorite',
        author,
        recipient,
      });
      setTitle('');
      setBody('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1">
      {/* Romantic Starlit Banner */}
      <section className="relative overflow-hidden bg-deep-midnight text-warm-cream py-section">
        <ResilientImage
          src={STITCH_IMAGES.polaroidNotes}
          alt="Vintage cream envelopes with dusty rose ribbon and gold wax seal"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          fallbackIcon="mail"
        />
        <div className="absolute inset-0 bg-deep-midnight/70" />
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <span className="anim-twinkle absolute top-10 left-[12%] w-2 h-2 rounded-full bg-soft-gold" />
          <span
            className="anim-twinkle absolute top-24 right-[16%] w-1.5 h-1.5 rounded-full bg-blush-pink"
            style={{ animationDelay: '1.2s' }}
          />
          <span
            className="anim-twinkle absolute bottom-10 left-[42%] w-1.5 h-1.5 rounded-full bg-warm-cream"
            style={{ animationDelay: '0.7s' }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-gutter-lg flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm text-soft-gold uppercase tracking-wider">
              Time Vault · Sealed with Love
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-warm-cream text-balance">
              Letters you left for me.
            </h1>
            <p className="font-body text-body-lg text-blush-pink text-pretty">
              Words written in quiet moments, sealed until the exact second they are meant to reach
              your heart.
            </p>
          </div>

          {/* View Switcher: Reader vs Writer */}
          <div
            role="tablist"
            aria-label="Time Vault perspectives"
            className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-deep-midnight/85 border border-soft-gold/30 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={perspective === 'reader'}
              onClick={() => setPerspective('reader')}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap ${
                perspective === 'reader'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-warm-cream hover:text-blush-pink'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span className="font-label text-label-lg">{recipient}&apos;s Vault</span>
            </button>
            {canWrite && (
              <button
                type="button"
                role="tab"
                aria-selected={perspective === 'writer'}
                onClick={() => setPerspective('writer')}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change whitespace-nowrap ${
                  perspective === 'writer'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-warm-cream hover:text-blush-pink'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  edit_note
                </span>
                <span className="font-label text-label-lg">{author}&apos;s Desk</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Panel 1: Dhruv's Vault */}
      {perspective === 'reader' && (
        <section
          role="tabpanel"
          aria-label={`${recipient}'s Vault`}
          className="max-w-[1200px] mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {vaultLetters.map((letter) => {
              const isLocked = letter.status === 'scheduled';
              if (isLocked) {
                return (
                  <article
                    key={letter.id}
                    className="h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg"
                  >
                    <header className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span
                          role="status"
                          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container"
                        >
                          <span
                            className="material-symbols-outlined text-label-lg"
                            aria-hidden="true"
                          >
                            lock_clock
                          </span>
                          <span className="font-label text-label-sm">Waiting</span>
                        </span>
                        <span
                          className={`inline-flex items-center justify-center w-9 h-9 rounded-full ${
                            letter.sealIcon === 'star'
                              ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                              : 'bg-light-primary-container text-light-on-primary-container'
                          }`}
                          aria-hidden="true"
                        >
                          <span
                            className="material-symbols-outlined text-title-md"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            {letter.sealIcon}
                          </span>
                        </span>
                      </div>
                      <h2 className="font-headline text-headline-md text-light-on-surface mt-gutter-xs">
                        {letter.title}
                      </h2>
                      <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        Written {letter.writtenDateLabel} · Unlocks{' '}
                        {formatInputDateToDisplay(letter.unlockDate, letter.unlockTime)}
                      </p>
                    </header>

                    <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
                      <p className="font-body text-body-md text-light-on-surface-variant italic text-pretty">
                        &ldquo;{letter.teaser}&rdquo;
                      </p>
                    </div>

                    <footer className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm text-light-primary tabular-nums">
                        {formatCountdown(letter.unlockAtMs, nowMs)}
                      </span>
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-high text-light-on-surface-variant opacity-75 cursor-not-allowed whitespace-nowrap"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          lock
                        </span>
                        <span className="font-label text-label-sm">Sealed</span>
                      </button>
                    </footer>
                  </article>
                );
              }

              return (
                <article
                  key={letter.id}
                  className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg"
                >
                  <header className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        role="status"
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          drafts
                        </span>
                        <span className="font-label text-label-sm">Unlocked</span>
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {formatInputDateOnly(letter.unlockDate)}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-light-on-surface mt-gutter-xs">
                      {letter.title}
                    </h2>
                    <p className="font-label text-label-sm text-light-primary">
                      Someone was thinking about you.
                    </p>
                  </header>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {letter.teaser}
                  </p>

                  <footer className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-handwritten text-handwritten-md text-light-primary">
                      From {letter.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveLetter(letter)}
                      className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary shadow-sm hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        mail
                      </span>
                      <span className="font-label text-label-lg">Open envelope</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Panel 2: Author's Desk */}
      {canWrite && perspective === 'writer' && (
        <section
          role="tabpanel"
          aria-label={`${author}'s Desk`}
          className="max-w-[1200px] mx-auto px-gutter-lg py-section"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleCreate('scheduled');
              }}
              className="lg:col-span-7 bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
                <div>
                  <span className="font-label text-label-sm text-light-primary">
                    {author}&apos;s Stationery
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Write a letter for {recipient}
                  </h2>
                </div>
                <span
                  className="material-symbols-outlined text-headline-md text-light-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  mark_email_unread
                </span>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">Letter title</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="For a quiet morning when you need a smile..."
                  className="w-full rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm font-headline text-title-lg text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">Your letter</span>
                <textarea
                  rows={7}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={`Dear ${recipient}...`}
                  className="w-full rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-md font-handwritten text-handwritten-lg text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">Unlock date</span>
                  <input
                    type="date"
                    value={unlockDate}
                    onChange={(e) => setUnlockDate(e.target.value)}
                    className="w-full rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">Unlock time</span>
                  <input
                    type="time"
                    value={unlockTime}
                    onChange={(e) => setUnlockTime(e.target.value)}
                    className="w-full rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  disabled={submitting || !title.trim() || !body.trim()}
                  onClick={() => void handleCreate('draft')}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant hover:opacity-90 disabled:opacity-50"
                >
                  <span className="font-label text-label-lg">Save as draft</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting || !title.trim() || !body.trim()}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary shadow-sm hover:opacity-90 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    lock_clock
                  </span>
                  <span className="font-label text-label-lg">Seal &amp; Schedule Letter</span>
                </button>
              </div>
            </form>

            <aside className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Your scheduled &amp; draft letters
              </h3>
              {deskLetters.map((item) => (
                <div
                  key={item.id}
                  className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-title text-title-lg text-light-on-surface">
                      {item.title}
                    </span>
                    <span
                      className={`font-label text-label-sm ${
                        item.status === 'scheduled' ? 'text-light-primary' : 'text-light-secondary'
                      }`}
                    >
                      {item.status === 'scheduled' ? 'Scheduled' : 'Private draft'}
                    </span>
                  </div>
                  <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    {item.status === 'scheduled'
                      ? `Unlocks ${formatInputDateToDisplay(item.unlockDate, item.unlockTime)}`
                      : `Only visible to ${author} until scheduled`}
                  </p>
                  {item.status === 'draft' && (
                    <div className="pt-gutter-xs flex justify-end">
                      <button
                        type="button"
                        onClick={() => void promoteDraftLetter(item.id)}
                        className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-90"
                      >
                        Seal &amp; schedule
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </aside>
          </div>
        </section>
      )}

      {/* Letter Reading Modal */}
      {activeLetter && (
        <div
          className="fixed inset-0 z-50 bg-deep-midnight/75 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="letter-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLetter(null);
          }}
        >
          <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-xl w-full p-gutter-xl shadow-xl flex flex-col gap-gutter-lg">
            <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary tabular-nums">
                  Written {activeLetter.writtenDateLabel} · Unlocked{' '}
                  {formatInputDateOnly(activeLetter.unlockDate)}
                </span>
                <h3
                  id="letter-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {activeLetter.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close letter"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="font-handwritten text-handwritten-lg text-light-on-surface whitespace-pre-line leading-relaxed max-h-[55vh] overflow-y-auto">
              {activeLetter.body}
            </div>
            <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Sealed in Between Us
              </span>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    void requestMutualDelete('letters', activeLetter.id);
                    setActiveLetter(null);
                  }}
                  className="px-gutter-md py-gutter-sm rounded-full border border-red-300 text-red-600 hover:bg-red-50 font-label text-label-sm"
                >
                  {(activeLetter.deleteApprovals || []).includes(currentPerson)
                    ? 'Waiting for partner (1/2)'
                    : (activeLetter.deleteApprovals || []).length > 0
                    ? 'Confirm Delete (1/2)'
                    : 'Delete (needs both)'}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLetter(null)}
                  className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
                >
                  Fold &amp; keep
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
