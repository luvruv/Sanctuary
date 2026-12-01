import React, { useEffect, useMemo, useState } from 'react';
import { useUniverse } from '../context/UniverseContext';
import { formatFullDateLabel } from '../lib/dateUtils';
import { DiaryEntryItem, MoodOption } from '../types/universe';

const MOODS: MoodOption[] = ['Dreamy', 'Missing you', 'Grateful', 'Soft'];

export const AddysDiaryView: React.FC<{ author?: 'Addy' | 'Dhruv' }> = ({
  author = 'Addy',
}) => {
  const partner = author === 'Addy' ? 'Dhruv' : 'Addy';
  const { diaryEntries: allDiaryEntries, saveDiaryEntry, requestMutualDelete, currentPerson } = useUniverse();
  const isOwner = currentPerson === author;
  const diaryEntries = useMemo(
    () =>
      allDiaryEntries.filter(
        (e) => (e.author || 'Addy') === author && (isOwner || e.status === 'shared')
      ),
    [allDiaryEntries, author, isOwner]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'draft' | 'scheduled'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(() => diaryEntries[0]?.id ?? null);

  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftMood, setDraftMood] = useState<MoodOption>('Dreamy');
  const [draftRevealDate, setDraftRevealDate] = useState('2026-12-25');
  const [draftRevealTime, setDraftRevealTime] = useState('21:00');
  const [draftFullDate, setDraftFullDate] = useState(() => formatFullDateLabel(new Date()));
  const [isNewPage, setIsNewPage] = useState(false);
  const [saving, setSaving] = useState(false);

  const selectedEntry: DiaryEntryItem | null = useMemo(() => {
    if (isNewPage) return null;
    return diaryEntries.find((e) => e.id === selectedId) || diaryEntries[0] || null;
  }, [isNewPage, diaryEntries, selectedId]);

  useEffect(() => {
    if (selectedEntry) {
      setDraftTitle(selectedEntry.title);
      setDraftBody(selectedEntry.body);
      setDraftMood(selectedEntry.mood);
      setDraftRevealDate(selectedEntry.revealDate || '2026-12-25');
      setDraftRevealTime(selectedEntry.revealTime || '21:00');
      setDraftFullDate(selectedEntry.fullDateLabel);
    }
  }, [selectedEntry]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return diaryEntries.filter((entry) => {
      if (filterMode === 'draft' && entry.status !== 'draft') return false;
      if (filterMode === 'scheduled' && entry.status !== 'scheduled' && entry.status !== 'shared') {
        return false;
      }
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.body.toLowerCase().includes(q) ||
        entry.mood.toLowerCase().includes(q) ||
        entry.dateLabel.toLowerCase().includes(q)
      );
    });
  }, [diaryEntries, filterMode, searchQuery]);

  const handleNewPage = () => {
    setIsNewPage(true);
    setSelectedId(null);
    setDraftTitle('Tonight on my mind');
    setDraftBody(`Dear ${partner},\n\n`);
    setDraftMood('Dreamy');
    setDraftRevealDate('2026-12-25');
    setDraftRevealTime('21:00');
    setDraftFullDate(formatFullDateLabel(new Date()));
  };

  const handleSelectEntry = (entry: DiaryEntryItem) => {
    setIsNewPage(false);
    setSelectedId(entry.id);
  };

  const handleSave = async (status: 'draft' | 'scheduled') => {
    if (!draftTitle.trim() && !draftBody.trim()) return;
    setSaving(true);
    try {
      const saved = await saveDiaryEntry({
        id: isNewPage ? undefined : selectedEntry?.id,
        title: draftTitle.trim() || 'Untitled page',
        body: draftBody,
        mood: draftMood,
        status,
        revealDate: draftRevealDate,
        revealTime: draftRevealTime,
        author,
      });
      setIsNewPage(false);
      setSelectedId(saved.id);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedEntry) {
      handleNewPage();
      return;
    }
    const remaining = diaryEntries.filter((d) => d.id !== selectedEntry.id);
    await requestMutualDelete('diaryEntries', selectedEntry.id);
    if (remaining.length > 0) {
      setIsNewPage(false);
      setSelectedId(remaining[0].id);
    } else {
      handleNewPage();
    }
  };

  const moodBadgeTone = (mood: MoodOption) => {
    if (mood === 'Soft' || mood === 'Missing you') {
      return 'bg-light-secondary-container text-light-on-secondary-container';
    }
    if (mood === 'Grateful') {
      return 'bg-light-tertiary-container text-light-on-tertiary-container';
    }
    return 'bg-light-primary-container text-light-on-primary-container';
  };

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
      {/* Diary Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
            Personal Journal · Written by {author}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            {author}&apos;s Diary
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            A quiet place for unspoken feelings, midnight thoughts, and pages saved for {partner} when
            the time is right.
          </p>
        </div>
        <button
          type="button"
          onClick={handleNewPage}
          className="self-start shrink-0 whitespace-nowrap inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary shadow-sm hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            edit_note
          </span>
          <span className="font-label text-label-lg">New diary page</span>
        </button>
      </div>

      {/* Open Physical Diary Book Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest shadow-md overflow-hidden">
        {/* Left Book Page: Entries & Filters */}
        <section className="lg:col-span-5 bg-light-surface-container-low p-gutter-xl border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col gap-gutter-lg">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">
              Search diary pages
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-gutter-md text-light-on-surface-variant text-title-md pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search feelings, dates, or moods..."
                className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </label>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-gutter-xs">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={
                filterMode === 'all'
                  ? 'px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap'
                  : 'px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm whitespace-nowrap hover:border-light-primary'
              }
            >
              All pages
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('draft')}
              className={
                filterMode === 'draft'
                  ? 'px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap'
                  : 'px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm whitespace-nowrap hover:border-light-primary'
              }
            >
              Private drafts
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('scheduled')}
              className={
                filterMode === 'scheduled'
                  ? 'px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap'
                  : 'px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm whitespace-nowrap hover:border-light-primary'
              }
            >
              Scheduled for {partner}
            </button>
          </div>

          {/* Diary Entry List */}
          <div className="flex flex-col gap-gutter-md max-h-[540px] overflow-y-auto pr-1">
            {filteredEntries.length === 0 ? (
              <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-center flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-lg text-light-on-surface">
                  No matching pages
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Try another keyword or start a new diary page.
                </span>
              </div>
            ) : (
              filteredEntries.map((entry) => {
                const isSelected = !isNewPage && selectedEntry?.id === entry.id;
                const snippet = entry.body.replace(/\s+/g, ' ').trim().slice(0, 90);
                return (
                  <article
                    key={entry.id}
                    onClick={() => handleSelectEntry(entry)}
                    className={`cursor-pointer p-gutter-md rounded-md bg-light-surface-container-lowest transition-colors duration-state-change flex flex-col gap-gutter-xs ${
                      isSelected
                        ? 'border-2 border-light-primary shadow-sm'
                        : 'border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`font-label text-label-sm tabular-nums ${
                          isSelected ? 'text-light-primary' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {entry.dateLabel}
                      </span>
                      <span
                        className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${moodBadgeTone(
                          entry.mood
                        )}`}
                      >
                        {entry.mood}
                      </span>
                    </div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {entry.title}
                    </h2>
                    <p className="font-handwritten text-handwritten-md text-light-on-surface-variant line-clamp-2">
                      {snippet}
                      {entry.body.length > 90 ? '...' : ''}
                    </p>
                    <span
                      className={`font-label text-label-sm ${
                        entry.status === 'scheduled'
                          ? 'text-light-secondary'
                          : entry.status === 'shared'
                          ? 'text-light-primary'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {entry.statusLabel}
                    </span>
                  </article>
                );
              })
            )}
          </div>
        </section>

        {/* Right Book Page: Lined Paper Editor */}
        <section className="lg:col-span-7 p-gutter-xl flex flex-col gap-gutter-lg bg-light-surface-container-lowest">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
              <span className="font-label text-label-sm text-light-primary tabular-nums">
                {draftFullDate}
              </span>
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                aria-label="Diary page title"
                placeholder="Page title..."
                className="w-full font-headline text-headline-md text-light-on-surface bg-transparent border-0 p-0 focus:outline-none focus:ring-0"
              />
            </div>
            <div className="flex items-center gap-gutter-xs">
              <button
                type="button"
                onClick={() => void handleDelete()}
                aria-label="Delete page"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface-variant hover:text-light-error transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  delete
                </span>
              </button>
            </div>
          </div>

          {/* Mood Selector */}
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant mr-gutter-xs">
              Mood:
            </span>
            {MOODS.map((m) => {
              const active = draftMood === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setDraftMood(m)}
                  className={
                    active
                      ? 'px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm border border-light-primary whitespace-nowrap'
                      : 'px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm hover:bg-light-surface-container-high whitespace-nowrap'
                  }
                >
                  {m}
                </button>
              );
            })}
          </div>

          {/* Lined Diary Paper */}
          <textarea
            rows={10}
            value={draftBody}
            onChange={(e) => setDraftBody(e.target.value)}
            aria-label="Diary entry body"
            className="diary-lined w-full rounded-md bg-light-surface border border-light-outline-variant p-gutter-lg font-handwritten text-handwritten-lg text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary resize-none"
          />

          {/* Schedule Reveal Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">
                Reveal date for {partner}
              </span>
              <input
                type="date"
                value={draftRevealDate}
                onChange={(e) => setDraftRevealDate(e.target.value)}
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">Reveal time</span>
              <input
                type="time"
                value={draftRevealTime}
                onChange={(e) => setDraftRevealTime(e.target.value)}
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm py-gutter-xs font-body text-body-md text-light-on-surface tabular-nums"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Saved privately in {author}&apos;s journal
            </span>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('draft')}
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant font-label text-label-lg hover:opacity-90 disabled:opacity-60 whitespace-nowrap"
              >
                Save private draft
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('scheduled')}
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary shadow-sm font-label text-label-lg hover:opacity-90 disabled:opacity-60 whitespace-nowrap"
              >
                Schedule for {partner}
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
