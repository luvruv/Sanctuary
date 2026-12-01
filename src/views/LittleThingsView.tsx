import React, { useMemo, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useUniverse } from '../context/UniverseContext';
import { STITCH_IMAGES } from '../data/seedData';
import { MemoryCategory, MemoryPinItem } from '../types/universe';

const CATEGORIES: { id: 'all' | MemoryCategory; label: string }[] = [
  { id: 'all', label: 'All memories' },
  { id: 'know', label: 'Things I want you to know' },
  { id: 'memories', label: 'Little memories' },
  { id: 'remind', label: 'Things that remind me of you' },
  { id: 'jokes', label: 'Inside jokes' },
  { id: 'thoughts', label: 'Random thoughts' },
];

const PHOTO_PRESETS = [
  { label: 'Rainy café window', url: STITCH_IMAGES.polaroidRain },
  { label: 'Midnight moon & stars', url: STITCH_IMAGES.polaroidStars },
  { label: 'Sealed cream envelopes', url: STITCH_IMAGES.polaroidNotes },
];

export const LittleThingsView: React.FC = () => {
  const { memories, createMemoryPin, requestMutualDelete } = useUniverse();

  const [activeCategory, setActiveCategory] = useState<'all' | MemoryCategory>('all');
  const [selectedPin, setSelectedPin] = useState<MemoryPinItem | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);

  const [newCategory, setNewCategory] = useState<MemoryCategory>('memories');
  const [newKind, setNewKind] = useState<'note' | 'polaroid'>('note');
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newImageUrl, setNewImageUrl] = useState(STITCH_IMAGES.polaroidRain);
  const [newTapeColor, setNewTapeColor] = useState<'blush' | 'lavender' | 'gold'>('blush');
  const [newPinnedBy, setNewPinnedBy] = useState<'Addy' | 'Dhruv'>('Addy');
  const [saving, setSaving] = useState(false);

  const visibleMemories = useMemo(() => {
    if (activeCategory === 'all') return memories;
    return memories.filter((m) => m.category === activeCategory);
  }, [memories, activeCategory]);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newNote.trim()) return;
    setSaving(true);
    try {
      await createMemoryPin({
        category: newCategory,
        title: newTitle,
        summary: newNote.length > 110 ? `${newNote.slice(0, 107)}...` : newNote,
        fullNote: newNote,
        kind: newKind,
        imageUrl: newKind === 'polaroid' ? newImageUrl : '',
        tapeColor: newTapeColor,
        pinnedBy: newPinnedBy,
      });
      setComposeOpen(false);
      setNewTitle('');
      setNewNote('');
    } finally {
      setSaving(false);
    }
  };

  const tapeBg = (color: MemoryPinItem['tapeColor']) => {
    if (color === 'lavender') return 'bg-lavender/90';
    if (color === 'gold') return 'bg-soft-gold/90';
    return 'bg-blush-pink/90';
  };

  const noteSurface = (color: MemoryPinItem['tapeColor']) => {
    if (color === 'lavender') return 'bg-light-secondary-container/50';
    if (color === 'gold') return 'bg-light-tertiary-container/45';
    return 'bg-light-primary-container/50';
  };

  const categoryColor = (cat: MemoryCategory) => {
    if (cat === 'remind' || cat === 'jokes') return 'text-light-secondary';
    if (cat === 'thoughts') return 'text-light-tertiary';
    return 'text-light-primary';
  };

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
      {/* Header & Add Pin Action */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
            Memory Wall · Polaroids &amp; Pinned Notes
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Little Things We Love
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            Our corkboard of polaroids, K-drama references, inside jokes, and tiny love notes pinned
            just for us.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setComposeOpen(true)}
          className="self-start inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary shadow-sm hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            push_pin
          </span>
          <span className="font-label text-label-lg">Pin a memory</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="w-full overflow-x-auto">
        <div
          role="tablist"
          aria-label="Memory wall categories"
          className="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant"
        >
          {CATEGORIES.map((cat) => {
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat.id)}
                className={
                  selected
                    ? 'px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap transition-colors'
                    : 'px-gutter-md py-gutter-xs rounded-full text-light-on-surface-variant hover:text-light-on-surface font-label text-label-sm whitespace-nowrap transition-colors'
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Corkboard Scrapbook Canvas */}
      <section className="corkboard-bg bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-xl">
        {visibleMemories.length === 0 ? (
          <div className="py-section text-center flex flex-col items-center gap-gutter-md">
            <span className="material-symbols-outlined text-[40px] text-light-primary" aria-hidden="true">
              push_pin
            </span>
            <p className="font-headline text-headline-md text-light-on-surface">
              No pins in this corner yet
            </p>
            <button
              type="button"
              onClick={() => setComposeOpen(true)}
              className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              Pin the first memory
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
            {visibleMemories.map((pin) => {
              const tiltClass = pin.tilt === 'left' ? '-rotate-1' : 'rotate-1';
              if (pin.kind === 'polaroid') {
                return (
                  <article
                    key={pin.id}
                    className={`relative h-full bg-light-surface-container-lowest rounded-sm border border-light-outline-variant p-gutter-md pb-gutter-lg shadow-md flex flex-col justify-between gap-gutter-md ${tiltClass} hover:rotate-0 transition-transform duration-state-change`}
                  >
                    <div
                      className={`w-20 h-5 rounded-sm self-center -mt-6 border border-light-outline-variant ${tapeBg(
                        pin.tapeColor
                      )}`}
                    />
                    <ResilientImage
                      src={pin.imageUrl}
                      alt={pin.imageAlt || pin.title}
                      className="w-full h-56 object-cover rounded-sm"
                      fallbackIcon="photo_camera"
                    />
                    <div className="flex flex-col gap-gutter-xs">
                      <span className={`font-label text-label-sm ${categoryColor(pin.category)}`}>
                        {pin.categoryLabel}
                      </span>
                      <h2 className="font-handwritten text-handwritten-lg text-light-on-surface">
                        {pin.title}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {pin.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPin(pin)}
                      className="self-start font-label text-label-sm text-light-primary hover:underline"
                    >
                      Read full note
                    </button>
                  </article>
                );
              }

              return (
                <article
                  key={pin.id}
                  className={`relative h-full ${noteSurface(
                    pin.tapeColor
                  )} rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md ${tiltClass} hover:rotate-0 transition-transform duration-state-change`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-label text-label-sm ${
                        pin.tapeColor === 'lavender'
                          ? 'text-light-on-secondary-container'
                          : pin.tapeColor === 'gold'
                          ? 'text-light-on-tertiary-container'
                          : 'text-light-on-primary-container'
                      }`}
                    >
                      {pin.categoryLabel}
                    </span>
                    <span
                      className={`material-symbols-outlined text-title-lg ${
                        pin.tapeColor === 'lavender'
                          ? 'text-light-secondary'
                          : pin.tapeColor === 'gold'
                          ? 'text-light-tertiary'
                          : 'text-light-primary'
                      }`}
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      {pin.category === 'know'
                        ? 'favorite'
                        : pin.category === 'jokes'
                        ? 'auto_awesome'
                        : 'push_pin'}
                    </span>
                  </div>
                  <p className="font-handwritten text-handwritten-lg text-light-on-surface">
                    {pin.summary.startsWith('"') ? pin.summary : `"${pin.summary}"`}
                  </p>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant leading-none">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Pinned by {pin.pinnedBy}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPin(pin)}
                      className="font-label text-label-sm text-light-primary hover:underline"
                    >
                      Read full note
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Pin Detail Modal */}
      {selectedPin && (
        <div
          className="fixed inset-0 z-50 bg-deep-midnight/70 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pin-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPin(null);
          }}
        >
          <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-md w-full p-gutter-xl shadow-xl flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary">
                  {selectedPin.categoryLabel} · {selectedPin.dateLabel}
                </span>
                <h3
                  id="pin-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {selectedPin.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPin(null)}
                aria-label="Close pin"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            {selectedPin.kind === 'polaroid' && selectedPin.imageUrl && (
              <ResilientImage
                src={selectedPin.imageUrl}
                alt={selectedPin.imageAlt || selectedPin.title}
                className="w-full h-48 object-cover rounded-sm"
              />
            )}
            <p className="font-handwritten text-handwritten-lg text-light-on-surface leading-relaxed">
              {selectedPin.fullNote}
            </p>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  const id = selectedPin.id;
                  setSelectedPin(null);
                  void requestMutualDelete('memories', id);
                }}
                className="font-label text-label-sm text-light-on-surface-variant hover:text-light-error"
              >
                Unpin
              </button>
              <button
                type="button"
                onClick={() => setSelectedPin(null)}
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Pin back to wall
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pin a New Memory Modal */}
      {composeOpen && (
        <div
          className="fixed inset-0 z-50 bg-deep-midnight/70 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compose-pin-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setComposeOpen(false);
          }}
        >
          <form
            onSubmit={(e) => void handlePinSubmit(e)}
            className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-lg w-full p-gutter-xl shadow-xl flex flex-col gap-gutter-md"
          >
            <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm">
              <div>
                <span className="font-label text-label-sm text-light-primary">
                  Add to Corkboard
                </span>
                <h3
                  id="compose-pin-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Pin a new memory
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                aria-label="Close modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => setNewKind('note')}
                className={`py-gutter-sm rounded-full font-label text-label-sm border ${
                  newKind === 'note'
                    ? 'bg-light-primary-container text-light-on-primary-container border-light-primary'
                    : 'bg-light-surface-container text-light-on-surface-variant border-light-outline-variant'
                }`}
              >
                Sticky Note
              </button>
              <button
                type="button"
                onClick={() => setNewKind('polaroid')}
                className={`py-gutter-sm rounded-full font-label text-label-sm border ${
                  newKind === 'polaroid'
                    ? 'bg-light-primary-container text-light-on-primary-container border-light-primary'
                    : 'bg-light-surface-container text-light-on-surface-variant border-light-outline-variant'
                }`}
              >
                Polaroid Card
              </button>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">Category</span>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as MemoryCategory)}
                className="rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface"
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">Title</span>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Late night voice notes..."
                className="rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm font-headline text-title-lg text-light-on-surface"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">Memory note</span>
              <textarea
                rows={4}
                required
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Write a tiny note or favourite moment..."
                className="rounded bg-light-surface border border-light-outline-variant px-gutter-md py-gutter-sm font-handwritten text-handwritten-md text-light-on-surface"
              />
            </label>

            {newKind === 'polaroid' && (
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface">
                  Polaroid photo
                </span>
                <div className="flex flex-wrap gap-gutter-xs">
                  {PHOTO_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setNewImageUrl(p.url)}
                      className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm border ${
                        newImageUrl === p.url
                          ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary'
                          : 'bg-light-surface-container text-light-on-surface-variant border-light-outline-variant'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Pinned by:
              </span>
              <div className="flex items-center gap-gutter-xs">
                {(['Addy', 'Dhruv'] as const).map((person) => (
                  <button
                    key={person}
                    type="button"
                    onClick={() => setNewPinnedBy(person)}
                    className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm border ${
                      newPinnedBy === person
                        ? 'border-light-primary bg-light-surface-container-high text-light-on-surface'
                        : 'border-light-outline-variant text-light-on-surface-variant'
                    }`}
                  >
                    {person}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Washi tape color:
              </span>
              <div className="flex items-center gap-gutter-xs">
                {(['blush', 'lavender', 'gold'] as const).map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setNewTapeColor(color)}
                    className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm capitalize border ${
                      newTapeColor === color
                        ? 'border-light-primary bg-light-surface-container-high text-light-on-surface'
                        : 'border-light-outline-variant text-light-on-surface-variant'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-gutter-sm border-t border-light-outline-variant flex justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                className="px-gutter-md py-gutter-sm rounded-full bg-light-surface-container text-light-on-surface font-label text-label-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg disabled:opacity-60"
              >
                {saving ? 'Pinning...' : 'Pin to wall'}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
};
