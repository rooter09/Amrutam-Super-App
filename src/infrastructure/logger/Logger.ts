import {Sentry} from './Sentry';

type LogLevel = 'debug' | 'info' | 'warn';

function log(level: LogLevel, tag: string, message: string, meta?: Record<string, unknown>): void {
  if (__DEV__) {
    // eslint-disable-next-line no-console -- Logger is the single sanctioned console entry point
    console[level](`[${tag}] ${message}`, meta ?? '');
  }
}

export const Logger = {
  debug: (tag: string, message: string, meta?: Record<string, unknown>): void =>
    log('debug', tag, message, meta),
  info: (tag: string, message: string, meta?: Record<string, unknown>): void =>
    log('info', tag, message, meta),
  warn: (tag: string, message: string, meta?: Record<string, unknown>): void =>
    log('warn', tag, message, meta),
  error: (tag: string, error: unknown, meta?: Record<string, unknown>): void => {
    if (__DEV__) {
      // eslint-disable-next-line no-console -- Logger is the single sanctioned console entry point
      console.error(`[${tag}]`, error, meta ?? '');
    }
    Sentry.captureException(error, {tag, ...meta});
  },
};
