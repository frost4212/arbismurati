import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: readonly string[]) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
      .reverse();

    if (sections.length === 0) return;

    let previous: string | undefined;
    const update = () => {
      const { innerHeight, scrollY } = window;
      const atPageEnd =
        scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      const section = atPageEnd
        ? sections[0]
        : sections.find((item) => item.getBoundingClientRect().top <= innerHeight * 0.35);

      const label = section?.dataset.sectionLabel ?? "";
      if (label === previous) return;
      previous = label;
      setActive(label);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sectionIds]);

  return active;
}
