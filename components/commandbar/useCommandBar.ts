"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MAX_HISTORY = 50;

/** True if `el` is somewhere the user is meant to type freely, so a bare "/"
 *  should be left to type normally rather than opening the command bar. */
function isEditableElement(el: Element | null): boolean {
  if (!el) return false;
  const node = el as HTMLElement;
  const tag = node.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (node.isContentEditable) return true;
  const role = node.getAttribute?.("role");
  if (role === "textbox" || role === "searchbox" || role === "combobox") return true;
  return false;
}

/**
 * Owns the command bar's open/close lifecycle: the global "/" trigger (with a
 * focus guard so it never steals keystrokes from real inputs), focus
 * save/restore, and command history. UI lives in CommandBar.
 */
export function useCommandBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [initialValue, setInitialValue] = useState("/");
  const [history, setHistory] = useState<string[]>([]);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const open = useCallback((prefill = "/") => {
    prevFocusRef.current = (document.activeElement as HTMLElement) ?? null;
    setInitialValue(prefill);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    // Return focus to whatever had it before (or the body) once the bar is gone.
    const target = prevFocusRef.current;
    requestAnimationFrame(() => {
      if (target && document.contains(target)) target.focus();
      else document.body?.focus?.();
      prevFocusRef.current = null;
    });
  }, []);

  const pushHistory = useCallback((entry: string) => {
    const value = entry.trim();
    if (!value) return;
    setHistory((prev) => {
      // De-dupe consecutive identical entries.
      if (prev[0] === value) return prev;
      return [value, ...prev].slice(0, MAX_HISTORY);
    });
  }, []);

  // Global "/" trigger. Guarded against editable focus + modifier combos.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || isOpen) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (isEditableElement(e.target as Element) || isEditableElement(document.activeElement)) {
        return;
      }
      e.preventDefault();
      open("/");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, open]);

  return { isOpen, open, close, initialValue, history, pushHistory };
}
