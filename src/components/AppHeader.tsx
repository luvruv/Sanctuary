import React, { useState } from 'react';
import { useUniverse } from '../context/UniverseContext';
import { RouteId } from '../types/universe';

const NAV_ITEMS: { id: RouteId; label: string; hasBadge?: boolean }[] = [
  { id: 'universe', label: 'Our Universe' },
  { id: 'story', label: 'Our Story' },
  { id: 'letters', label: 'Letters for Dhruv', hasBadge: true },
  { id: 'letters-addy', label: 'Letters for Addy', hasBadge: true },
  { id: 'diary', label: "Addy's Diary" },
  { id: 'dhruv-diary', label: "Dhruv's Diary" },
  { id: 'memories', label: 'Little Things' },
];

export const AppHeader: React.FC = () => {
  const {
    route,
    navigate,
    unlockedLettersCount,
    unlockedLettersForAddyCount,
    isPlayingMusic,
    toggleMusic,
    user,
    signOutUser,
    setSyncModalOpen,
  } = useUniverse();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: RouteId) => {
    setMobileMenuOpen(false);
    navigate(id);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-gutter-sm flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => handleNav('universe')}
          className="flex items-center gap-gutter-sm group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container shrink-0">
            <span
              className="material-symbols-outlined text-title-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              auto_awesome
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-none whitespace-nowrap">
              Between Us
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              A Little Universe of Two
            </span>
          </div>
        </button>

        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change'
                    : 'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change'
                }
              >
                <span>{item.label}</span>
                {item.hasBadge && (
                  <span
                    role="status"
                    className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full tabular-nums ${
                      active
                        ? 'bg-light-primary-container text-light-on-primary-container'
                        : 'bg-light-primary-container text-light-on-primary-container'
                    }`}
                  >
                    <span className="font-label text-label-sm">
                      {item.id === 'letters-addy' ? unlockedLettersForAddyCount : unlockedLettersCount}
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => setSyncModalOpen(true)}
            title={user ? `Synced as ${user.email || 'Cloud Account'}` : 'Open cloud sync & couple vault'}
            className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container hover:bg-light-surface-container-high border border-light-outline-variant font-label text-label-sm text-light-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span
              className="material-symbols-outlined text-title-md text-light-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              favorite
            </span>
            <span>{user ? 'Dhruv & Addy · Synced' : 'Dhruv & Addy'}</span>
          </button>

          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlayingMusic ? 'Pause ambient music' : 'Play ambient music'}
            aria-pressed={isPlayingMusic}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-state-change shrink-0 ${
              isPlayingMusic
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {isPlayingMusic ? 'graphic_eq' : 'music_note'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => void signOutUser()}
            aria-label="Sign out"
            title="Sign out"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              logout
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={
                  active
                    ? 'flex items-center justify-between px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg text-left'
                    : 'flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-lg text-left'
                }
              >
                <span>{item.label}</span>
                {item.hasBadge && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums">
                    {unlockedLettersCount}
                  </span>
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setSyncModalOpen(true);
            }}
            className="mt-gutter-xs flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface"
          >
            <span
              className="material-symbols-outlined text-title-md text-light-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              favorite
            </span>
            <span>{user ? 'Cloud Sync Connected' : 'Dhruv & Addy · Cloud Sync'}</span>
          </button>
        </div>
      )}
    </header>
  );
};
