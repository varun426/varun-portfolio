import React from "react";
import { getStoredTheme, applyTheme, onSystemThemeChange, resolveTheme } from "../lib/theme";

const options = [
  { key: "light",  label: "Light"  },
  { key: "dark",   label: "Dark"   },
  { key: "system", label: "System" },
];

export default function ThemeToggle() {
  const [open, setOpen] = React.useState(false);
  const [selection, setSelection] = React.useState(() => getStoredTheme() || "system");
  const [effective, setEffective] = React.useState(() => resolveTheme(selection));

  React.useEffect(() => {
    applyTheme(selection);
    setEffective(resolveTheme(selection));
  }, [selection]);

  // If user selected "system", follow OS changes live
  React.useEffect(() => {
    if (selection !== "system") return;
    const off = onSystemThemeChange((t) => setEffective(t));
    return off;
  }, [selection]);

  // Close on outside click
  React.useEffect(() => {
    function onDoc(e) {
      if (!open) return;
      const menu = document.getElementById("theme-menu");
      const btn  = document.getElementById("theme-button");
      if (menu && btn && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    }
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [open]);

  const currentLabel =
    options.find(o => o.key === selection)?.label + (selection === "system" ? ` (${effective})` : "");

  return (
    <div className="relative">
      <button
        id="theme-button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 text-sm px-3 py-1 rounded-full border border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
        aria-expanded={open}
        aria-haspopup="menu"
        title="Theme"
      >
        <span aria-hidden="true">{effective === "dark" ? "🌙" : "🌞"}</span>
        <span className="hidden sm:inline">{currentLabel}</span>
      </button>

      {open && (
        <div
          id="theme-menu"
          role="menu"
          className="absolute right-0 mt-2 w-36 card p-1"
        >
          {options.map(opt => (
            <button
              key={opt.key}
              role="menuitem"
              onClick={() => { setSelection(opt.key); setOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 text-sm ${
                selection === opt.key ? "font-semibold" : ""
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
