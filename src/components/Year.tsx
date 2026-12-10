"use client";

import { Suspense, useSyncExternalStore } from "react";

/**
 * Current year, read on the client after mount.
 * (Next 16 Cache Components forbids `new Date()` during prerender,
 * so the server snapshot is null and the client snapshot reads the date.)
 */
function subscribe() {
  return () => {};
}

function getSnapshot() {
  return new Date().getFullYear();
}

function getServerSnapshot(): number | null {
  return null;
}

function YearValue() {
  const year = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <>{year ?? ""}</>;
}

export default function Year() {
  return (
    <Suspense fallback={null}>
      <YearValue />
    </Suspense>
  );
}
