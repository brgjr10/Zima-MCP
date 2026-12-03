type LogLevel = "debug" | "info" | "warn" | "error";

class Logger {
  private level: LogLevel = "info";
  private levels: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
  };

  setLevel(level: LogLevel) {
    this.level = level;
  }

  private shouldLog(level: LogLevel): boolean {
    return this.levels[level] >= this.levels[this.level];
  }

  private formatMessage(level: LogLevel, ...args: unknown[]): string {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
    return [prefix, ...args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg)].join(' ');
  }

  debug(...args: unknown[]) {
    if (this.shouldLog("debug")) console.log(this.formatMessage("debug", ...args));
  }

  info(...args: unknown[]) {
    if (this.shouldLog("info")) console.log(this.formatMessage("info", ...args));
  }

  warn(...args: unknown[]) {
    if (this.shouldLog("warn")) console.warn(this.formatMessage("warn", ...args));
  }

  error(...args: unknown[]) {
    if (this.shouldLog("error")) console.error(this.formatMessage("error", ...args));
  }
}

export const logger = new Logger();

if (process.env.LOG_LEVEL) {
  logger.setLevel(process.env.LOG_LEVEL as LogLevel);
}
