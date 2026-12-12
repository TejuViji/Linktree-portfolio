import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';

// Cleans up mounted React trees after each test.
function cleanupAfterEach() {
  cleanup();
}

afterEach(cleanupAfterEach);
