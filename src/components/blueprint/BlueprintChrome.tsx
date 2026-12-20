"use client";

import { useEffect } from "react";

export function BlueprintChrome() {
  useEffect(() => {
    const html = document.documentElement;
    const previousLang = html.lang;
    html.lang = "en";
    document.body.classList.add("blueprint-page");
    return () => {
      html.lang = previousLang || "da";
      document.body.classList.remove("blueprint-page");
    };
  }, []);

  return null;
}
