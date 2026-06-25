"use client";

import { useEffect, useState } from "react";

export function useSidebarState() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      const isToggleSidebar = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b";
      if (isToggleSidebar) {
        event.preventDefault();
        setIsCollapsed((current) => !current);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  return {
    isOpen,
    isCollapsed,
    setIsOpen,
    setIsCollapsed,
  };
}
