import React from 'react';
// Import the original mapper
import MDXComponents from '@theme-original/MDXComponents';
import BomTable from '@site/src/components/BomTable';
import SafetyCheck from '@site/src/components/SafetyCheck';

export default {
  // Re-use the default mapping
  ...MDXComponents,
  // Map the "<BomTable>" tag to our BomTable component
  // `BomTable` will receive all props that were passed to `<BomTable>` in MDX
  BomTable,
  SafetyCheck,
};
