import React, { useEffect, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { STORY_CHAPTERS } from '../data/seedData';
import { StoryChapter } from '../types/universe';

export const OurStoryView: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<StoryChapter | null>(null);
  const [storyModePlaying, setStoryModePlaying] = useState(false);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  useEffect(() => {
    if (!storyModePlaying) return;
    const timer = window.setInterval(() => {
      setCurrentChapterIndex((prev) => {
        const next = prev + 1;
        if (next >= STORY_CHAPTERS.length) {
          setStoryModePlaying(false);
          return STORY_CHAPTERS.length - 1;
        }
        return next;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [storyModePlaying]);

  const activeChapterInBar = STORY_CHAPTERS[currentChapterIndex];

  const handleTogglePlayStory = () => {
    if (!storyModePlaying) {
      setActiveChapter(STORY_CHAPTERS[currentChapterIndex]);
      setStoryModePlaying(true);
    } else {
      setStoryModePlaying(false);
    }
  };

  const openChapter = (chapter: StoryChapter) => {
    setCurrentChapterIndex(chapter.number - 1);
    setActiveChapter(chapter);
  };

  const goPrev = () => {
    const prevIdx = Math.max(0, currentChapterIndex - 1);
    setCurrentChapterIndex(prevIdx);
    setActiveChapter(STORY_CHAPTERS[prevIdx]);
  };

  const goNext = () => {
    const nextIdx = Math.min(STORY_CHAPTERS.length - 1, currentChapterIndex + 1);
    setCurrentChapterIndex(nextIdx);
    setActiveChapter(STORY_CHAPTERS[nextIdx]);
  };

  const ch1 = STORY_CHAPTERS[0];
  const ch2 = STORY_CHAPTERS[1];
  const midChaptersA = STORY_CHAPTERS.slice(2, 6);
  const ch7 = STORY_CHAPTERS[6];
  const midChaptersB = STORY_CHAPTERS.slice(7, 9);
  const ch10 = STORY_CHAPTERS[9];

  const badgeToneClasses = (tone: StoryChapter['badgeTone']) => {
    if (tone === 'secondary') {
      return 'bg-light-secondary-container text-light-on-secondary-container';
    }
    if (tone === 'tertiary') {
      return 'bg-light-tertiary-container text-light-on-tertiary-container';
    }
    return 'bg-light-primary-container text-light-on-primary-container';
  };

  return (
    <div className="flex-1">
      {/* Story Mode Header & Controls */}
      <section className="relative overflow-hidden bg-deep-midnight text-warm-cream py-section">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <span className="anim-twinkle absolute top-10 left-[14%] w-1.5 h-1.5 rounded-full bg-soft-gold" />
          <span
            className="anim-twinkle absolute top-20 right-[18%] w-2 h-2 rounded-full bg-blush-pink"
            style={{ animationDelay: '1.4s' }}
          />
          <span
            className="anim-twinkle absolute bottom-12 left-[32%] w-1.5 h-1.5 rounded-full bg-warm-cream"
            style={{ animationDelay: '0.7s' }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-gutter-lg flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm text-soft-gold uppercase tracking-wider">
              Interactive Storybook · 10 Chapters
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-warm-cream text-balance">
              Our Story — From a Profile Picture to Us
            </h1>
            <p className="font-body text-body-lg text-blush-pink text-pretty">
              Every chapter is a small lantern along the way. Click any scene to open the full
              memory.
            </p>
          </div>

          {/* Story Mode Playback Bar */}
          <div className="flex flex-wrap items-center gap-gutter-sm bg-deep-midnight/80 border border-soft-gold/30 rounded-full px-gutter-md py-gutter-sm self-start lg:self-auto">
            <button
              type="button"
              onClick={handleTogglePlayStory}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {storyModePlaying ? 'pause' : 'play_arrow'}
              </span>
              <span>{storyModePlaying ? 'Pause Story Mode' : 'Play Story Mode'}</span>
            </button>
            <span className="font-label text-label-sm text-warm-cream tabular-nums px-gutter-sm whitespace-nowrap">
              Ch {String(activeChapterInBar.number).padStart(2, '0')} / 10
            </span>
          </div>
        </div>
      </section>

      {/* Illustrated 10-Chapter Timeline */}
      <section className="max-w-[1200px] mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
        {/* Chapter 1 */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-lg shadow-sm">
          <div className="lg:col-span-5">
            <ResilientImage
              src={ch1.imageUrl || ''}
              alt={ch1.imageAlt || ch1.title}
              className="w-full h-64 object-cover rounded-md"
              fallbackIcon="auto_stories"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${badgeToneClasses(
                  ch1.badgeTone
                )}`}
              >
                {ch1.badge}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {ch1.kicker}
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">{ch1.title}</h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">{ch1.summary}</p>
            <div>
              <button
                type="button"
                onClick={() => openChapter(ch1)}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_stories
                </span>
                <span>Open this memory</span>
              </button>
            </div>
          </div>
        </article>

        {/* Chapter 2 */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg shadow-sm">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md order-2 lg:order-1">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${badgeToneClasses(
                  ch2.badgeTone
                )}`}
              >
                {ch2.badge}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {ch2.kicker}
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">{ch2.title}</h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">{ch2.summary}</p>
            <div>
              <button
                type="button"
                onClick={() => openChapter(ch2)}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_stories
                </span>
                <span>Open this memory</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <ResilientImage
              src={ch2.imageUrl || ''}
              alt={ch2.imageAlt || ch2.title}
              className="w-full h-64 object-cover rounded-md"
              fallbackIcon="movie_filter"
            />
          </div>
        </article>

        {/* Chapters 3, 4, 5, 6 in 2-column Storybook Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {midChaptersA.map((ch) => (
            <article
              key={ch.number}
              className="h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${badgeToneClasses(
                      ch.badgeTone
                    )}`}
                  >
                    {ch.badge}
                  </span>
                  <span
                    className={`material-symbols-outlined text-title-lg ${
                      ch.badgeTone === 'secondary'
                        ? 'text-light-secondary'
                        : ch.badgeTone === 'tertiary'
                        ? 'text-light-tertiary'
                        : 'text-light-primary'
                    }`}
                    style={ch.icon === 'favorite' ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    aria-hidden="true"
                  >
                    {ch.icon}
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface">{ch.title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{ch.summary}</p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => openChapter(ch)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90"
                >
                  <span>Open this memory</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Chapter 7 */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg shadow-sm">
          <div className="lg:col-span-5">
            <ResilientImage
              src={ch7.imageUrl || ''}
              alt={ch7.imageAlt || ch7.title}
              className="w-full h-64 object-cover rounded-md"
              fallbackIcon="rainy"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${badgeToneClasses(
                  ch7.badgeTone
                )}`}
              >
                {ch7.badge}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {ch7.kicker}
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">{ch7.title}</h2>
            <p className="font-body text-body-lg text-light-on-surface-variant">{ch7.summary}</p>
            <div>
              <button
                type="button"
                onClick={() => openChapter(ch7)}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_stories
                </span>
                <span>Open this memory</span>
              </button>
            </div>
          </div>
        </article>

        {/* Chapters 8 & 9 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {midChaptersB.map((ch) => (
            <article
              key={ch.number}
              className="h-full bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${badgeToneClasses(
                      ch.badgeTone
                    )}`}
                  >
                    {ch.badge}
                  </span>
                  <span
                    className={`material-symbols-outlined text-title-lg ${
                      ch.badgeTone === 'secondary' ? 'text-light-secondary' : 'text-light-primary'
                    }`}
                    aria-hidden="true"
                  >
                    {ch.icon}
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface">{ch.title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{ch.summary}</p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => openChapter(ch)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:opacity-90"
                >
                  <span>Open this memory</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Chapter 10 & Cinematic Finale */}
        <article className="relative overflow-hidden rounded-xl bg-deep-midnight text-warm-cream border border-soft-gold/30 shadow-lg">
          <ResilientImage
            src={ch10.imageUrl || ''}
            alt={ch10.imageAlt || ch10.title}
            className="absolute inset-0 w-full h-full object-cover opacity-75"
            fallbackIcon="favorite"
          />
          <div className="absolute inset-0 bg-deep-midnight/65" />

          <div className="relative z-10 p-gutter-xl lg:p-section flex flex-col items-center text-center gap-gutter-lg max-w-3xl mx-auto">
            <span className="px-gutter-md py-gutter-xs rounded-full bg-deep-midnight/80 border border-soft-gold/50 text-soft-gold font-label text-label-sm">
              {ch10.badge}
            </span>

            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-warm-cream text-balance">
              {ch10.title}
            </h2>

            <p className="font-body text-body-lg text-blush-pink text-pretty">
              This was never just a conversation. It became our favourite story.
            </p>

            <p className="font-body text-body-md text-warm-cream/90 max-w-prose">{ch10.summary}</p>

            <button
              type="button"
              onClick={() => openChapter(ch10)}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary shadow-sm hover:opacity-90 transition-opacity duration-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                favorite
              </span>
              <span className="font-label text-label-lg">Open this memory</span>
            </button>
          </div>
        </article>
      </section>

      {/* Memory Modal Overlay */}
      {activeChapter && (
        <div
          className="fixed inset-0 z-50 bg-deep-midnight/70 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveChapter(null);
              setStoryModePlaying(false);
            }
          }}
        >
          <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-lg w-full p-gutter-xl shadow-xl flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary">
                  {activeChapter.kicker} · Chapter {activeChapter.number} of 10
                </span>
                <h3
                  id="story-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  CHAPTER {activeChapter.number} — {activeChapter.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveChapter(null);
                  setStoryModePlaying(false);
                }}
                aria-label="Close memory"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high shrink-0"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {activeChapter.imageUrl && (
              <ResilientImage
                src={activeChapter.imageUrl}
                alt={activeChapter.imageAlt || activeChapter.title}
                className="w-full h-48 object-cover rounded-md"
              />
            )}

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {activeChapter.fullMemory}
            </p>

            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  disabled={activeChapter.number <= 1}
                  onClick={goPrev}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40"
                  aria-label="Previous chapter"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  disabled={activeChapter.number >= STORY_CHAPTERS.length}
                  onClick={goNext}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high disabled:opacity-40"
                  aria-label="Next chapter"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveChapter(null);
                  setStoryModePlaying(false);
                }}
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Keep in heart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
