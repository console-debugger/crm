import { CONSOLE_ENABLED } from "./constants";

export const log = (...args: unknown[]) => {
    if (CONSOLE_ENABLED) console.log(...args);
}