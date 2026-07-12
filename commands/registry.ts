import { useSettingsStore } from "@/store/settingsStore";
import { useUIStore } from "@/store/uiStore";
import type { Command, CommandContext, CommandResult } from "./types";

/** Parse + clamp an integer arg; returns null if not a finite number. */
function parseRange(raw: string | undefined, min: number, max: number): number | null {
  if (raw === undefined || raw.trim() === "") return null;
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  return Math.max(min, Math.min(max, Math.round(n)));
}

/**
 * The single source of truth for every command. Autocomplete and /help are
 * both generated from this array, so adding a command is one entry here and
 * nothing else.
 *
 * Tier 3 / easter-egg commands go here later (e.g. /kill, /seed, /gamemode)
 * — just add Command entries, no other wiring needed.
 */
export const commands: Command[] = [
  // ---- Tier 1: real settings (wrap existing store setters) ----------------
  {
    name: "time",
    usage: "/time set <day|night>",
    description: "Set the world to day or night.",
    complete: "time set",
    argHints: (pre) => {
      const last = pre[pre.length - 1]?.toLowerCase();
      // "set" is a fixed keyword (auto-filled), so only ever offer day/night —
      // both right after "set" and for the manual "/time " shorthand.
      if (pre.length === 0 || last === "set") return ["day", "night"];
      return [];
    },
    run: (args): CommandResult => {
      // Accept both "/time set day" and the shorthand "/time day".
      const tokens = args.map((a) => a.toLowerCase());
      const value = tokens[0] === "set" ? tokens[1] : tokens[0];
      if (value === "day" || value === "noon") {
        useSettingsStore.getState().setTimeOfDay("day");
        return { message: "Set the time to day" };
      }
      if (value === "night" || value === "midnight") {
        useSettingsStore.getState().setTimeOfDay("night");
        return { message: "Set the time to night" };
      }
      return { message: "Usage: /time set <day|night>", isError: true };
    },
  },
  {
    name: "music",
    usage: "/music <0-100>",
    description: "Set the music volume.",
    run: (args): CommandResult => {
      const value = parseRange(args[0], 0, 100);
      if (value === null) return { message: "Usage: /music <0-100>", isError: true };
      useSettingsStore.getState().setMusicVolume(value);
      return { message: `Music volume set to ${value}` };
    },
  },
  {
    name: "sound",
    usage: "/sound <0-100>",
    description: "Set the sound-effects volume.",
    aliases: ["sfx"],
    run: (args): CommandResult => {
      const value = parseRange(args[0], 0, 100);
      if (value === null) return { message: "Usage: /sound <0-100>", isError: true };
      useSettingsStore.getState().setSfxVolume(value);
      return { message: `Sound volume set to ${value}` };
    },
  },
  {
    name: "panorama",
    usage: "/panorama speed <0-200>",
    description: "Set the title panorama spin speed.",
    // "speed" is a fixed keyword filled on completion; the value after it is a
    // free-form number, so there are no argument options to enumerate.
    complete: "panorama speed",
    run: (args): CommandResult => {
      if (args[0]?.toLowerCase() !== "speed") {
        return { message: "Usage: /panorama speed <0-200>", isError: true };
      }
      const value = parseRange(args[1], 0, 200);
      if (value === null) return { message: "Usage: /panorama speed <0-200>", isError: true };
      useSettingsStore.getState().setPanoramaSpeed(value);
      return { message: `Panorama speed set to ${value}` };
    },
  },

  // ---- Tier 2: navigation -------------------------------------------------
  {
    name: "tp",
    usage: "/tp <home|about|projects|skills|contact>",
    description: "Teleport to a page.",
    aliases: ["go", "goto"],
    argHints: (pre) =>
      pre.length === 0 ? ["home", "about", "projects", "skills", "contact"] : [],
    run: (args, ctx): CommandResult => {
      const dest = args[0]?.toLowerCase();
      // Routes that exist today.
      const routes: Record<string, string> = { home: "/", about: "/about" };
      // Known destinations that aren't built yet — registered so they give a
      // friendly message instead of navigating to a 404.
      const notBuilt = ["projects", "skills", "contact"];

      if (dest && routes[dest]) {
        ctx.router.push(routes[dest]);
        return { message: `Teleporting to ${dest}…` };
      }
      if (dest && notBuilt.includes(dest)) {
        return { message: `"${dest}" isn't built yet — hang tight.` };
      }
      return {
        message: "Usage: /tp <home|about|projects|skills|contact>",
        isError: true,
      };
    },
  },

  {
    name: "mail",
    usage: "/mail",
    description: "Open the contact letter.",
    aliases: ["tell"],
    // Opens the same globally-mounted <ContactModal> the title-screen
    // envelope button does, via the shared uiStore — one source of truth.
    run: (): CommandResult => {
      useUIStore.getState().openContact();
      return { message: "Opening your letter…" };
    },
  },

  // ---- /help (generated from this very registry) --------------------------
  {
    name: "help",
    usage: "/help",
    description: "List every command.",
    aliases: ["?", "commands"],
    run: (): CommandResult => ({
      message: [
        "Commands:",
        ...commands.map((c) => `${c.usage} — ${c.description}`),
      ].join("\n"),
    }),
  },
];

/**
 * Parse a raw input string and execute the matching command. Empty input
 * returns an empty (no-op) message; unknown commands return an error.
 */
export function executeCommand(input: string, ctx: CommandContext): CommandResult {
  const trimmed = input.trim().replace(/^\/+/, "");
  if (trimmed === "") return { message: "" };

  const parts = trimmed.split(/\s+/);
  const name = parts[0].toLowerCase();
  const rest = parts.slice(1);

  const command = commands.find(
    (c) => c.name === name || (c.aliases ?? []).includes(name)
  );
  if (!command) return { message: "Unknown command. Try /help", isError: true };

  return command.run(rest, ctx);
}
