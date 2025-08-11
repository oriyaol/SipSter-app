type Level = "debug" | "info" | "warn" | "error";
const order: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };
const CURRENT = (import.meta.env.VITE_LOG_LEVEL as Level) || "info";

export function log(level: Level, msg: string, ctx: Record<string, unknown> = {}) {
    if (order[level] < order[CURRENT]) return;
    const payload = { level, msg, ...ctx, ts: new Date().toISOString() };
    if (level === "error") console.error(payload);
    else if (level === "warn") console.warn(payload);
    else console.log(payload);
}
