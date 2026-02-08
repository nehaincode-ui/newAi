import React, { ReactNode } from 'react';
import Admonition from '@theme/Admonition';

export default function SafetyCheck({ children }: { children: ReactNode }): JSX.Element {
  return (
    <Admonition type="danger" icon="⚡" title="Safety Check">
      {children}
    </Admonition>
  );
}
