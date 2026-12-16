import storeDirectory from "@/data/storeDirectory.json";

/**
 * Every live oBizee shop that has products, A–Z (obizee-ops#505).
 *
 * The screenshot wall above is a curated set; this is the complete one, so every store
 * Google may index has a link from obizee.com. The list comes from
 * scripts/generate-store-directory.mjs at build time, from the same rules OM's storefront
 * sitemap index applies. Plain links, rendered into the static HTML.
 */
interface DirectoryStore {
  subDomain: string;
  name: string;
  city?: string;
  state?: string;
}

const stores: DirectoryStore[] = storeDirectory.stores;

function letterOf(name: string): string {
  const first = name.trim().charAt(0).toUpperCase();
  return first >= "A" && first <= "Z" ? first : "#";
}

function groupByLetter(list: DirectoryStore[]): Array<[string, DirectoryStore[]]> {
  const groups = new Map<string, DirectoryStore[]>();
  for (const store of list) {
    const letter = letterOf(store.name);
    groups.set(letter, [...(groups.get(letter) ?? []), store]);
  }
  return [...groups.entries()].sort(([a], [b]) => (a === "#" ? 1 : b === "#" ? -1 : a.localeCompare(b)));
}

export const STORE_DIRECTORY_COUNT = stores.length;

export default function StoreDirectory() {
  if (stores.length === 0) return null;
  const groups = groupByLetter(stores);

  return (
    <section className="border-t border-gray-100 bg-white py-12 sm:py-16" aria-labelledby="store-directory-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="store-directory-heading" className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">
          Every shop on oBizee, <span className="text-orange-600">A to Z</span>
        </h2>
        <p className="mb-8 max-w-2xl text-gray-600">
          {stores.length} shops with products listed and open for orders. Each link opens the seller&rsquo;s own
          storefront.
        </p>

        <nav aria-label="Jump to letter" className="mb-8 flex flex-wrap gap-1">
          {groups.map(([letter]) => (
            <a
              key={letter}
              href={`#shops-${letter === "#" ? "other" : letter}`}
              className="inline-flex h-11 min-w-11 items-center justify-center rounded-lg border border-gray-200 px-3 font-mono text-sm text-gray-700 transition-colors hover:border-orange-300 hover:text-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600"
            >
              {letter}
            </a>
          ))}
        </nav>

        <div className="space-y-8">
          {groups.map(([letter, list]) => (
            <div key={letter} id={`shops-${letter === "#" ? "other" : letter}`} className="scroll-mt-24">
              <h3 className="mb-2 font-mono text-sm font-semibold uppercase tracking-widest text-orange-600">
                {letter}
              </h3>
              <ul className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((store) => (
                  <li key={store.subDomain} className="min-w-0">
                    <a
                      href={`https://${store.subDomain}.obizee.com`}
                      className="flex min-h-11 flex-col justify-center rounded-lg px-2 py-2 transition-colors hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600"
                    >
                      <span className="break-words font-medium text-gray-900">{store.name}</span>
                      {(store.city || store.state) && (
                        <span className="text-xs text-gray-500">
                          {[store.city, store.state].filter(Boolean).join(", ")}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
