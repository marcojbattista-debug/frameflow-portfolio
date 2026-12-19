import { useEffect, useState } from "react";

/** Markiert die gerade sichtbare Sektion in der Navigation. */
export function useScrollSpy(ids: readonly string[], offset = 140) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const handle = () => {
      const position = window.scrollY + offset;
      let current = "";

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= position) current = id;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) {
        current = ids[ids.length - 1] ?? "";
      }
      setActive(current);
    };

    handle();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);
    return () => {
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
    };
  }, [ids, offset]);

  return active;
}
