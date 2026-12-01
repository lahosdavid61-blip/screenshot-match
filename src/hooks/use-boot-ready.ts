import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-dot-boot"],
  });
  return () => observer.disconnect();
}

function snapshot() {
  const state = document.documentElement.getAttribute("data-dot-boot");
  return state !== "loading" && state !== "waiting" && state !== "leaving";
}

// Keep the server/client initial render consistent; begin motion at release.
export function useBootReady() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
