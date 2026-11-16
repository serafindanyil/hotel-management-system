'use client';

import type { ResultPanelProps } from '../types/auth-ui-props';

import { useEffect, useRef } from 'react';

import { ResultPanelIcon } from './result-panel-icon';

export const ResultPanel = ({ icon, title, children }: ResultPanelProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <ResultPanelIcon icon={icon} />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-headline-sm font-semibold text-neutral-400 focus-visible:outline-none"
      >
        {title}
      </h2>
      {children}
    </div>
  );
};
