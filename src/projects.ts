export const projects = [
  { id: "zapzap", name: "ZapZap", repo: "rafatosta/zapzap",
    website: "https://rtosta.com/zapzap/", flathub: "com.rtosta.zapzap",
    stack: "Python · PyQt6 · QtWebEngine" },
  { id: "drivesync", name: "DriveSync", repo: "drivesync-org/drivesync",
    website: "https://drivesync-org.github.io/", flathub: null,
    stack: "Rust · GTK4 · Libadwaita" },
  { id: "gtasks", name: "GTasks", repo: "rafatosta/gtasks",
    website: null, flathub: "io.github.rafatosta.gtasks",
    stack: "Python · GTK4 · Kirigami" },
] as const;

export type Project = typeof projects[number];
export type Stats = { stars?: number; installs?: number; version?: string; downloads?: number };
