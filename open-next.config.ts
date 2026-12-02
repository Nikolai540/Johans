import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";

// R2 hält die Seiten, die Warteschlange erzeugt sie nach Ablauf von revalidate neu (Google-Bewertungen, einmal am Tag).
// Ein Tag-Cache ist nicht nötig, die Seite nutzt kein revalidateTag oder revalidatePath.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: doQueue,
});
