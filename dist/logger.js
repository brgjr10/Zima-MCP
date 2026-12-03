class Logger {
    level = "info";
    levels = {
        debug: 0,
        info: 1,
        warn: 2,
        error: 3,
    };
    setLevel(level) {
        this.level = level;
    }
    shouldLog(level) {
        return this.levels[level] >= this.levels[this.level];
    }
    formatMessage(level, ...args) {
        const timestamp = new Date().toISOString();
        const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
        return [prefix, ...args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg)].join(' ');
    }
    debug(...args) {
        if (this.shouldLog("debug"))
            console.log(this.formatMessage("debug", ...args));
    }
    info(...args) {
        if (this.shouldLog("info"))
            console.log(this.formatMessage("info", ...args));
    }
    warn(...args) {
        if (this.shouldLog("warn"))
            console.warn(this.formatMessage("warn", ...args));
    }
    error(...args) {
        if (this.shouldLog("error"))
            console.error(this.formatMessage("error", ...args));
    }
}
export const logger = new Logger();
if (process.env.LOG_LEVEL) {
    logger.setLevel(process.env.LOG_LEVEL);
}
//# sourceMappingURL=logger.js.map