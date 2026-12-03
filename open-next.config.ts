import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Alle Seiten entstehen beim Build und liegen als statische Dateien im Worker, ein R2-Speicher ist nicht nötig.
// Dafür darf keine Seite per revalidate neu erzeugt werden (dieser Cache ist schreibgeschützt).
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
