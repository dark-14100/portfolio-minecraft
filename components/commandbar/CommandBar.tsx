"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCommandBar } from "./useCommandBar";
import CommandBarOverlay from "./CommandBarOverlay";
import { useAudio } from "@/hooks/useAudio";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { commands, executeCommand } from "@/commands/registry";
import type { CommandResult } from "@/commands/types";

const TOAST_MS = 3000;

interface ToastState {
  id: number;
  message: string;
  isError?: boolean;
}

/** A row in the autocomplete dropdown. `value` is the full input string to
 *  set when the row is chosen (Tab / → / click). */
interface Suggestion {
  label: string;
  description?: string;
  value: string;
}

/**
 * Site-wide Minecraft-chat-style command console. Mounted once at the root;
 * pressing "/" anywhere opens it (see useCommandBar for the focus-guarded
 * trigger). Runs commands against the shared settings store + router, then
 * closes and surfaces feedback in a short-lived toast.
 */
export default function CommandBar() {
  const { isOpen, close, initialValue, history, pushHistory } = useCommandBar();
  const router = useRouter();
  const { playClick } = useAudio();
  const reducedMotion = useReducedMotion();

  const [value, setValue] = useState("/");
  const [historyIndex, setHistoryIndex] = useState(-1);
  const draftRef = useRef("/");
  const inputRef = useRef<HTMLInputElement>(null);

  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // On open: seed the input, reset history browsing, play SFX, focus + place
  // the caret after the prefilled "/".
  useEffect(() => {
    if (!isOpen) return;
    setValue(initialValue);
    setHistoryIndex(-1);
    draftRef.current = initialValue;
    playClick();
    const id = requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  // Autocomplete suggestions. Two phases, mirroring Minecraft's command UI:
  //  1. typing the command name  -> matching commands (with descriptions)
  //  2. after the name + a space -> options for the next argument, from the
  //     matched command's argHints (e.g. /tp -> home/about/…)
  const suggestions = useMemo<Suggestion[]>(() => {
    if (!isOpen) return [];
    const raw = value.replace(/^\/+/, "");
    const trimmed = raw.replace(/\s+$/, "");
    const tokens = trimmed.length ? trimmed.split(/\s+/) : [];
    const endsWithSpace = /\s$/.test(value);

    // Phase 1 — choosing the command name.
    if (tokens.length <= 1 && !endsWithSpace) {
      const q = (tokens[0] ?? "").toLowerCase();
      return commands
        .filter((c) => c.name.startsWith(q) || (c.aliases ?? []).some((a) => a.startsWith(q)))
        .slice(0, 6)
        .map((c) => ({
          label: c.usage,
          description: c.description,
          value: `/${c.complete ?? c.name} `,
        }));
    }

    // Phase 2 — choosing an argument for the matched command.
    const name = tokens[0].toLowerCase();
    const command = commands.find(
      (c) => c.name === name || (c.aliases ?? []).includes(name)
    );
    if (!command?.argHints) return [];

    const argTokens = tokens.slice(1);
    const partial = endsWithSpace ? "" : argTokens[argTokens.length - 1] ?? "";
    const preceding = endsWithSpace ? argTokens : argTokens.slice(0, -1);
    // Preserve exactly what the user typed (incl. any alias) up to the partial.
    const prefix = `/${[tokens[0], ...preceding].join(" ")} `;

    return command
      .argHints(preceding)
      .filter((h) => h.toLowerCase().startsWith(partial.toLowerCase()))
      .slice(0, 10)
      .map((h) => ({ label: h, value: prefix + h + " " }));
  }, [value, isOpen]);

  const showToast = (result: CommandResult) => {
    if (!result.message) return;
    if (toastTimer.current) clearTimeout(toastTimer.current);
    const id = Date.now();
    setToast({ id, message: result.message, isError: result.isError });
    toastTimer.current = setTimeout(
      () => setToast((t) => (t && t.id === id ? null : t)),
      TOAST_MS
    );
  };

  // Apply a suggestion: set the input to its full value and put the caret at
  // the end. Choosing a command leaves a trailing space, which then surfaces
  // that command's argument options (Minecraft-style).
  const completeWith = (suggestion: Suggestion) => {
    setValue(suggestion.value);
    setHistoryIndex(-1);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(suggestion.value.length, suggestion.value.length);
      }
    });
  };

  const completeTop = () => {
    if (suggestions[0]) completeWith(suggestions[0]);
  };

  const execute = () => {
    const trimmed = value.trim();
    // Empty Enter (or a lone "/") does nothing but close.
    if (trimmed === "" || trimmed === "/") {
      close();
      return;
    }
    playClick();
    const result = executeCommand(value, { router });
    pushHistory(value);
    close();
    showToast(result);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      execute();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      if (historyIndex === -1) draftRef.current = value;
      const next = Math.min(history.length - 1, historyIndex + 1);
      setHistoryIndex(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setValue(next === -1 ? draftRef.current : history[next]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      completeTop();
    } else if (e.key === "ArrowRight") {
      // Complete only when the caret is at the very end, so → otherwise
      // moves the cursor normally.
      const el = inputRef.current;
      if (el && el.selectionStart === value.length && suggestions.length > 0) {
        e.preventDefault();
        completeTop();
      }
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <CommandBarOverlay
            key="cb-overlay"
            reducedMotion={reducedMotion}
            onMouseDown={close}
          />
        )}

        {isOpen && (
          <motion.div
            key="cb-bar"
            // pointer-events-none on the wrapper so clicks beside the bar fall
            // through to the overlay (click-outside to close); the inner
            // dialog re-enables them.
            className="pointer-events-none fixed inset-x-0 bottom-0 z-[71] flex justify-center px-3 pb-5"
            initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 14 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
          >
            <div
              role="dialog"
              aria-label="Command bar"
              aria-modal="false"
              className="pointer-events-auto w-full"
              style={{ maxWidth: 540 }}
            >
              {suggestions.length > 0 && (
                <ul className="command-suggestions" role="listbox" aria-label="Command suggestions">
                  {suggestions.map((s, i) => (
                    <li
                      key={s.value}
                      role="option"
                      aria-selected={i === 0}
                      className={`command-suggestion${i === 0 ? " is-top" : ""}`}
                      // preventDefault on mousedown keeps focus in the input
                      // (no blur flash); the click then fills it.
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => completeWith(s)}
                    >
                      <span className="command-suggestion-usage">{s.label}</span>
                      {s.description && (
                        <span className="command-suggestion-desc">{s.description}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              <input
                ref={inputRef}
                className="command-input"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setHistoryIndex(-1);
                }}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                aria-label="Command input"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feedback toast — lives outside the bar's AnimatePresence so it
          survives the bar closing and stays readable for a beat. Horizontal
          centering is done by the flex wrapper so the motion transform (y)
          can't clobber it. */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="command-toast-wrap"
            role="status"
            aria-live="polite"
            initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          >
            <div className={`command-toast${toast.isError ? " is-error" : ""}`}>
              <span className="command-toast-prefix">›</span>
              <span>{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
