import React from 'react';

export const AppFooter: React.FC = () => {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low py-gutter-lg">
      <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-light-on-surface-variant">
        <span className="font-headline text-title-lg text-light-on-surface">
          Between Us — A Little Universe of Two
        </span>
        <span className="font-label text-label-sm">
          Belongs exclusively to Dhruv &amp; Addy
        </span>
      </div>
    </footer>
  );
};
