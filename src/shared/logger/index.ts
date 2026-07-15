type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogTransport {
  log(level: LogLevel, message: string, context?: Record<string, unknown>): void;
}

const consoleTransport: LogTransport = {
  log(level, message, context) {
    const method = level === 'debug' ? console.debug : console[level];
    if (context !== undefined) {
      method(`[aion] ${message}`, context);
    } else {
      method(`[aion] ${message}`);
    }
  },
};

let transport: LogTransport = consoleTransport;

/**
 * Replaces the active transport (e.g. with a crash-reporting service in
 * production, or a silent transport in tests).
 */
export function setLogTransport(next: LogTransport): void {
  transport = next;
}

/**
 * App-wide logger. Use this instead of `console.*` so the destination can be
 * swapped without touching call sites. `debug` is a no-op outside dev.
 */
export const logger = {
  debug(message: string, context?: Record<string, unknown>): void {
    if (__DEV__) {
      transport.log('debug', message, context);
    }
  },
  info(message: string, context?: Record<string, unknown>): void {
    transport.log('info', message, context);
  },
  warn(message: string, context?: Record<string, unknown>): void {
    transport.log('warn', message, context);
  },
  error(message: string, context?: Record<string, unknown>): void {
    transport.log('error', message, context);
  },
};
