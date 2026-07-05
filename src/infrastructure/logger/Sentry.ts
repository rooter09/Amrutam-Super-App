let initialized = false;

function init(): void {
  initialized = true;
}

function isInitialized(): boolean {
  return initialized;
}

// This adapter is intentionally a no-op until the real Sentry SDK is wired in
// a later phase; it exists so Logger.ts has a stable interface to call now.
function captureException(_error: unknown, _context?: Record<string, unknown>): void {}

function captureMessage(_message: string, _context?: Record<string, unknown>): void {}

export const Sentry = {init, isInitialized, captureException, captureMessage};
