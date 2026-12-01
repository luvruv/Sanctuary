import React from 'react';
import { AppFooter } from './components/AppFooter';
import { AppHeader } from './components/AppHeader';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SyncModal } from './components/SyncModal';
import { UniverseProvider, useUniverse } from './context/UniverseContext';
import { AddysDiaryView } from './views/AddysDiaryView';
import { DhruvsDiaryView } from './views/DhruvsDiaryView';
import { LettersForAddyView } from './views/LettersForAddyView';
import { LettersForDhruvView } from './views/LettersForDhruvView';
import { LittleThingsView } from './views/LittleThingsView';
import { LoginGateView } from './views/LoginGateView';
import { OurStoryView } from './views/OurStoryView';
import { OurUniverseView } from './views/OurUniverseView';

const AppShell: React.FC = () => {
  const { route, toastMessage, user, authReady } = useUniverse();

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-deep-midnight text-warm-cream font-label text-label-lg">
        Opening Between Us...
      </div>
    );
  }

  if (!user || !user.emailVerified) {
    return <LoginGateView />;
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col bg-light-surface text-light-on-surface">
      <AppHeader />

      {route === 'universe' && <OurUniverseView />}
      {route === 'story' && <OurStoryView />}
      {route === 'letters' && <LettersForDhruvView />}
      {route === 'letters-addy' && <LettersForAddyView />}
      {route === 'diary' && <AddysDiaryView />}
      {route === 'dhruv-diary' && <DhruvsDiaryView />}
      {route === 'memories' && <LittleThingsView />}

      <AppFooter />
      <SyncModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-deep-midnight text-warm-cream border border-soft-gold/40 shadow-lg font-label text-label-sm"
        >
          <span
            className="material-symbols-outlined text-title-md text-soft-gold"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            auto_awesome
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <UniverseProvider>
        <AppShell />
      </UniverseProvider>
    </ErrorBoundary>
  );
}
