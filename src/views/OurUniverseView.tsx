import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useUniverse } from '../context/UniverseContext';
import { STITCH_IMAGES } from '../data/seedData';
import { formatCountdown, formatInputDateOnly, formatShortDate } from '../lib/dateUtils';
import { LetterItem, MoodOption } from '../types/universe';

const MOODS: MoodOption[] = ['Dreamy', 'Missing you', 'Grateful', 'Soft'];

export const OurUniverseView: React.FC = () => {
  const {
    navigate,
    letters,
    memories,
    nowMs,
    saveDiaryEntry,
  } = useUniverse();

  const [mood, setMood] = useState<MoodOption>('Dreamy');
  const [title, setTitle] = useState('A quiet Saturday night thought');
  const [body, setBody] = useState(
    "Dear Dhruv, I was re-reading our old Telegram messages tonight and couldn't stop smiling. Even on busy days, knowing this little world is ours makes everything softer..."
  );
  const [revealDate, setRevealDate] = useState('2026-12-25');
  const [revealTime, setRevealTime] = useState('21:00');
  const [editingSchedule, setEditingSchedule] = useState(false);
  const [saving, setSaving] = useState(false);

  const [activeLetter, setActiveLetter] = useState<LetterItem | null>(null);

  const waitingLetters = letters.filter((l) => l.status === 'scheduled');
  const unlockedLetters = letters.filter((l) => l.status === 'unlocked');

  const featuredLocked = waitingLetters[0] || null;
  const featuredUnlocked = unlockedLetters[0] || null;
  const previewMemories = memories.slice(0, 2);

  const handleSaveQuickDiary = async (status: 'draft' | 'scheduled') => {
    if (!title.trim() && !body.trim()) return;
    setSaving(true);
    try {
      await saveDiaryEntry({
        title: title.trim() || 'A quiet thought',
        body,
        mood,
        status,
        revealDate,
        revealTime,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex-1">
      {/* Cinematic Animated Universe Hero */}
      <section className="relative overflow-hidden bg-deep-midnight text-warm-cream">
        <ResilientImage
          src={STITCH_IMAGES.heroSky}
          alt="Dreamy twilight meadow under a crescent moon and floating stars"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          fallbackIcon="nights_stay"
        />
        <div className="absolute inset-0 bg-deep-midnight/55" />

        {/* Ambient Floating Stars & Glowing Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <span className="anim-twinkle absolute top-12 left-[12%] w-2 h-2 rounded-full bg-soft-gold" />
          <span
            className="anim-twinkle absolute top-24 left-[28%] w-1.5 h-1.5 rounded-full bg-warm-cream"
            style={{ animationDelay: '1.1s' }}
          />
          <span
            className="anim-twinkle absolute top-16 right-[22%] w-2 h-2 rounded-full bg-soft-gold"
            style={{ animationDelay: '0.6s' }}
          />
          <span
            className="anim-twinkle absolute top-32 right-[10%] w-1.5 h-1.5 rounded-full bg-blush-pink"
            style={{ animationDelay: '1.9s' }}
          />
          <span className="anim-float absolute bottom-16 left-[18%] w-3 h-3 rounded-full bg-soft-gold/60 blur-[1px]" />
          <span
            className="anim-float absolute bottom-24 right-[26%] w-2.5 h-2.5 rounded-full bg-blush-pink/70 blur-[1px]"
            style={{ animationDelay: '2.4s' }}
          />
          <div className="anim-cloud absolute -top-10 left-[8%] w-72 h-24 rounded-full bg-lavender/10 blur-xl" />
          <div
            className="anim-cloud absolute top-14 right-[6%] w-80 h-28 rounded-full bg-blush-pink/10 blur-xl"
            style={{ animationDelay: '5s' }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-gutter-lg py-section lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full bg-deep-midnight/75 border border-soft-gold/40 text-soft-gold">
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                nights_stay
              </span>
              <span className="font-label text-label-sm">This little world belongs to two</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-warm-cream text-balance">
              Some stories begin with a hello. Ours began with a profile picture.
            </h1>

            <p className="font-body text-body-lg text-blush-pink max-w-prose text-pretty">
              Welcome to our little universe, Dhruv &amp; Addy.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => navigate('story')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary shadow-sm hover:opacity-90 active:scale-95 transition-transform duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_stories
                </span>
                <span className="font-label text-label-lg">Explore Our Story</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('letters')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant hover:opacity-90 active:scale-95 transition-transform duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail_lock
                </span>
                <span className="font-label text-label-lg">Open Time Vault</span>
              </button>
            </div>
          </div>

          {/* Ambient Story Highlight Card */}
          <div className="lg:col-span-4">
            <div className="bg-light-surface/95 text-light-on-surface rounded-lg border border-light-outline-variant p-gutter-lg shadow-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-light-primary">
                  Now Playing · Our Story
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  10 Chapters
                </span>
              </div>
              <p className="font-headline text-title-lg text-light-on-surface">
                &ldquo;And somehow, after all those little moments, we became US.&rdquo;
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                From an Instagram group chat to late-night K-drama talks, quiet distance, and
                finally finding each other.
              </p>
              <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-handwritten text-handwritten-md text-light-primary">
                  Forever chapter
                </span>
                <button
                  type="button"
                  onClick={() => navigate('story')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
                >
                  <span>Read timeline</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Dashboard */}
      <section className="max-w-[1200px] mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Time Vault & Little Things */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
          {/* Time Vault Summary */}
          <div id="letters" className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Letters for Dhruv
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Sealed envelopes waiting for their moment.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('letters')}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container hover:opacity-90 transition-opacity"
              >
                <span className="font-label text-label-sm tabular-nums">
                  {waitingLetters.length} Waiting · {unlockedLetters.length} Unlocked
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {featuredLocked && (
                <article className="h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          lock_clock
                        </span>
                        Waiting
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {formatInputDateOnly(featuredLocked.unlockDate)}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface mt-gutter-xs">
                      {featuredLocked.title}
                    </h3>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Written by {featuredLocked.author} · {featuredLocked.writtenDateLabel}
                    </p>
                  </header>
                  <div>
                    <p className="font-body text-body-md text-light-on-surface-variant italic">
                      &ldquo;{featuredLocked.teaser}&rdquo;
                    </p>
                  </div>
                  <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm text-light-primary tabular-nums">
                      {formatCountdown(featuredLocked.unlockAtMs, nowMs)}
                    </span>
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-high text-light-on-surface-variant opacity-75 cursor-not-allowed"
                    >
                      <span className="font-label text-label-sm">Sealed</span>
                    </button>
                  </footer>
                </article>
              )}

              {featuredUnlocked && (
                <article className="h-full bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          drafts
                        </span>
                        Unlocked
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {formatInputDateOnly(featuredUnlocked.unlockDate)}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface mt-gutter-xs">
                      {featuredUnlocked.title}
                    </h3>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Someone was thinking about you.
                    </p>
                  </header>
                  <div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {featuredUnlocked.teaser}
                    </p>
                  </div>
                  <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Ready to read
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveLetter(featuredUnlocked)}
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
                    >
                      <span className="font-label text-label-sm">Open letter</span>
                    </button>
                  </footer>
                </article>
              )}
            </div>
          </div>

          {/* Recent Little Things (Memory Wall Preview) */}
          <div id="little-things" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Little Things
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Recent pins from Addy&apos;s memory wall.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('memories')}
                className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
              >
                {memories.length} pinned memories
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {previewMemories.map((pin, idx) => (
                <article
                  key={pin.id}
                  onClick={() => navigate('memories')}
                  className={`cursor-pointer relative h-full rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors ${
                    idx === 0 ? 'bg-light-surface-container-lowest' : 'bg-light-surface-container-low'
                  }`}
                >
                  <div
                    className={`w-16 h-4 rounded-sm self-center -mt-9 border border-light-outline-variant ${
                      idx === 0 ? 'bg-blush-pink/80' : 'bg-lavender/80'
                    }`}
                  />
                  <div className="flex flex-col gap-gutter-sm">
                    <span
                      className={`font-label text-label-sm ${
                        idx === 0 ? 'text-light-primary' : 'text-light-secondary'
                      }`}
                    >
                      {pin.categoryLabel}
                    </span>
                    <p className="font-handwritten text-handwritten-lg text-light-on-surface">
                      &ldquo;{pin.fullNote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Pinned by {pin.pinnedBy}
                    </span>
                    <span
                      className={`material-symbols-outlined text-title-md ${
                        idx === 0 ? 'text-light-primary' : 'text-light-secondary'
                      }`}
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      {idx === 0 ? 'push_pin' : 'favorite'}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Addy's Quick Diary Interface */}
        <aside
          id="diary"
          className="lg:col-span-5 bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
        >
          <div className="flex items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">
                Addy&apos;s Diary · Private Page
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Write a feeling
              </h2>
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {formatShortDate(new Date())}
            </span>
          </div>

          {/* Mood Selector */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              How does tonight feel?
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {MOODS.map((option) => {
                const selected = mood === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMood(option)}
                    className={
                      selected
                        ? 'px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm border border-light-primary whitespace-nowrap'
                        : 'px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm border border-light-outline-variant hover:bg-light-surface-container-high whitespace-nowrap'
                    }
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Diary Entry Title */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">Page title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="A quiet night thought..."
              className="w-full rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm font-headline text-title-lg text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </label>

          {/* Handwritten Lined Paper Editor */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">Your words</span>
            <textarea
              rows={6}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="diary-lined-compact w-full rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm font-handwritten text-handwritten-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary resize-none"
            />
          </label>

          {/* Optional Reveal Time */}
          <div className="flex flex-col gap-gutter-sm p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-light-on-surface">
                  Schedule reveal for Dhruv
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  Private draft until {formatInputDateOnly(revealDate)} · {revealTime}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setEditingSchedule((v) => !v)}
                aria-label="Edit reveal schedule"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container text-light-primary transition-colors"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  schedule
                </span>
              </button>
            </div>
            {editingSchedule && (
              <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
                <input
                  type="date"
                  value={revealDate}
                  onChange={(e) => setRevealDate(e.target.value)}
                  className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface tabular-nums"
                />
                <input
                  type="time"
                  value={revealTime}
                  onChange={(e) => setRevealTime(e.target.value)}
                  className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface tabular-nums"
                />
              </div>
            )}
          </div>

          {/* Diary Actions */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSaveQuickDiary('draft')}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Save draft</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSaveQuickDiary('scheduled')}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary shadow-sm hover:opacity-90 transition-opacity duration-state-change disabled:opacity-60 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                lock_clock
              </span>
              <span className="font-label text-label-lg">Seal &amp; Schedule</span>
            </button>
          </div>
        </aside>
      </section>

      {/* Quick Letter Reading Modal */}
      {activeLetter && (
        <div
          className="fixed inset-0 z-50 bg-deep-midnight/75 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-letter-title"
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
                  id="home-letter-title"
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
              <button
                type="button"
                onClick={() => {
                  setActiveLetter(null);
                  navigate('letters');
                }}
                className="font-label text-label-sm text-light-primary hover:underline"
              >
                View all letters in Time Vault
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
      )}
    </div>
  );
};
