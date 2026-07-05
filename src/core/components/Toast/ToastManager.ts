export type ToastType = 'success' | 'error' | 'info' | 'warn';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  duration: number;
}

type Listener = (item: ToastItem | null) => void;

const DEFAULT_DURATION_MS = 3000;
const ERROR_DURATION_MS = 5000;

let queue: ToastItem[] = [];
let current: ToastItem | null = null;
let dismissTimer: ReturnType<typeof setTimeout> | null = null;
let listeners: Listener[] = [];
let idCounter = 0;

function notify(): void {
  listeners.forEach(listener => listener(current));
}

function clearDismissTimer(): void {
  if (dismissTimer) {
    clearTimeout(dismissTimer);
    dismissTimer = null;
  }
}

function processQueue(): void {
  if (current || queue.length === 0) return;

  const [next, ...rest] = queue;
  queue = rest;
  current = next ?? null;
  notify();

  if (current) {
    dismissTimer = setTimeout(dismissCurrent, current.duration);
  }
}

function dismissCurrent(): void {
  clearDismissTimer();
  current = null;
  notify();
  processQueue();
}

function nextId(): string {
  idCounter += 1;
  return `toast-${idCounter}`;
}

function enqueue(type: ToastType, message: string, duration?: number): void {
  queue = [
    ...queue,
    {
      id: nextId(),
      type,
      message,
      duration: duration ?? (type === 'error' ? ERROR_DURATION_MS : DEFAULT_DURATION_MS),
    },
  ];
  processQueue();
}

function subscribe(listener: Listener): () => void {
  listeners = [...listeners, listener];
  listener(current);
  return () => {
    listeners = listeners.filter(existing => existing !== listener);
  };
}

export const toast = {
  success: (message: string, duration?: number): void => enqueue('success', message, duration),
  error: (message: string, duration?: number): void => enqueue('error', message, duration),
  info: (message: string, duration?: number): void => enqueue('info', message, duration),
  warn: (message: string, duration?: number): void => enqueue('warn', message, duration),
};

export const ToastManager = {
  subscribe,
  dismissCurrent,
};
