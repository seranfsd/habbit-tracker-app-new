// Palette used to give each habit its own colour
export const PALETTE = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#0ea5e9', '#8b5cf6'];
export const habitColor = (i) => PALETTE[i % PALETTE.length];
