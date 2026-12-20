"use client";

import { useEffect } from "react";

export function LinksChrome() {
  useEffect(() => {
    const html = document.documentElement;
    const previousLang = html.lang;
    html.lang = "en";
    document.body.classList.add("links-page");
    return () => {
      html.lang = previousLang || "da";
      document.body.classList.remove("links-page");
    };
  }, []);

  return null;
}
