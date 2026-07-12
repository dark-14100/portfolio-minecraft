import type { useRouter } from "next/navigation";

/** Result of running a command — surfaced in the feedback toast. */
export interface CommandResult {
  message: string;
  isError?: boolean;
}

/** Ambient context handed to every command's `run` (things that can't be
 *  reached as a module singleton, like the App Router instance). Store
 *  setters are read via `useSettingsStore.getState()` directly. */
export interface CommandContext {
  router: ReturnType<typeof useRouter>;
}

export interface Command {
  /** Primary token, e.g. "time". Matched against args[0] (minus leading "/"). */
  name: string;
  /** Shown in autocomplete + /help, e.g. "/time set <day|night>". */
  usage: string;
  /** One-line description for autocomplete + /help. */
  description: string;
  /** Alternate names that also match. */
  aliases?: string[];
  /** Full mandatory literal path filled when this command is picked from the
   *  command-name dropdown, e.g. "time set" or "panorama speed". Defaults to
   *  `name`. The trailing space (and any argument hints) follow from there, so
   *  fixed keywords like "set"/"speed" never show up as argument rows. */
  complete?: string;
  /** Options for the *next* argument, given the already-typed preceding args.
   *  Powers the Minecraft-style argument autocomplete (e.g. `/tp ` lists
   *  home/about/…). Return [] when the next arg is free-form (e.g. a number). */
  argHints?: (precedingArgs: string[]) => string[];
  /** Executes the command with the remaining args (everything after name). */
  run: (args: string[], ctx: CommandContext) => CommandResult;
}
