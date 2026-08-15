/**
 * Wishlist service-interaction graph
 *
 * Render `currentPrototype` in any Mermaid-capable viewer. The graph reflects
 * runtime imports and calls in the current repository, not the proposed
 * production architecture described in docs/ARCHITECTURE.md.
 */
export const currentPrototype = String.raw`
flowchart LR
  Browser["Browser"] --> Entry["src/main.tsx\nReact entry point"]
  Entry --> App["src/App.tsx\nApp state + screens"]

  subgraph UI["Interactive UI components (App.tsx)"]
    Owner["Owner view\nOwnerCard + ItemModal + RegistryModal"]
    Sharing["Share flow\nShareModal"]
    Viewer["Shared view\nSharedCard"]
  end

  App --> Owner
  App --> Sharing
  App --> Viewer

  Owner -->|"add / edit / delete item\ncreate / edit / delete registry"| State["React local state\nregistries, items, status"]
  Sharing -->|"toggle gift visibility\ncopy local share URL"| State
  Viewer -->|"reserve / purchase / release\nupdateStatus"| State
  State -->|"re-render"| App

  Owner -->|"external product link"| Retailer["Retailer page\nnew browser tab"]
  Viewer -->|"external product link"| Retailer
  Sharing --> Clipboard["Browser Clipboard API"]

  subgraph Support["Implemented support modules — currently not imported by App.tsx"]
    MockData["src/data/mockData.ts\nseed snapshot"] --> Repository["MockWishlistRepository\nin-memory async CRUD"]
    Repository --> Types["domain/types.ts\nRegistry, Item, Claim, ShareLink, ImportJob"]
    Claims["domain/claims.ts\nquantity invariant helpers"] --> Status["domain/status.ts\ndisplay status derivation"]
    Claims --> Projections["domain/projections.ts\nowner / shared safe views"]
    Status --> Projections
    Types --> Repository
  end

  Tests["Vitest suites"] -->|"exercise"| Owner
  Tests -->|"exercise"| Viewer
  Tests -->|"exercise"| Claims
  Tests -->|"exercise"| Status
  Tests -->|"exercise"| Projections

  Build["Vite build output"] --> Worker["worker/index.js\nstatic assets + SPA fallback"]
  Worker --> Assets["Cloudflare ASSETS binding"]

  classDef live fill:#dbeafe,stroke:#2563eb,color:#172554;
  classDef support fill:#f3f4f6,stroke:#6b7280,color:#111827;
  classDef external fill:#fef3c7,stroke:#d97706,color:#451a03;
  class App,Owner,Sharing,Viewer,State live;
  class MockData,Repository,Types,Claims,Status,Projections,Tests,Build,Worker support;
  class Browser,Retailer,Clipboard,Assets external;
`;

export default currentPrototype;
