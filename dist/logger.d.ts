type LogLevel = "debug" | "info" | "warn" | "error";
declare class Logger {
    private level;
    private levels;
    setLevel(level: LogLevel): void;
    private shouldLog;
    private formatMessage;
    debug(...args: unknown[]): void;
    info(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    error(...args: unknown[]): void;
}
export declare const logger: Logger;
export {};
//# sourceMappingURL=logger.d.ts.map