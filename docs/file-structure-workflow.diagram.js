/**
 * Wishlist repository structure and workflow map.
 *
 * Render `fileStructureWorkflow` in a Mermaid-capable viewer.
 * Solid arrows show present imports or build/runtime flow. Dotted arrows show
 * support modules that exist but are not wired into src/App.tsx yet.
 */
export const fileStructureWorkflow = String.raw`
flowchart TB
  Root["wishlist/"]

  subgraph AppSource["src/ — browser application"]
    Main["main.tsx\nmounts React"] --> App["App.tsx\nowns prototype state and user flows"]
    Styles["styles.css\napplication styling"] --> App
    App --> Owner["owner workflow\nlist → add/edit item → share"]
    App --> Shared["gift-giver workflow\nview → reserve → purchase/release"]

    subgraph Data["data/ — persistence seam"]
      Seed["mockData.ts\nprototype seed"] --> Repo["wishlistRepository.ts\nin-memory async repository"]
    end

    subgraph Domain["domain/ — business rules"]
      Types["types.ts\nregistry/item/claim contracts"]
      ClaimRules["claims.ts\nclaim quantities"] --> Status["status.ts\nvisible availability"]
      ClaimRules --> Projections["projections.ts\nowner/shared safe views"]
      Status --> Projections
      Types --> Repo
    end
  end

  Root --> AppSource
  App -. "not yet connected" .-> Repo
  App -. "not yet connected" .-> Projections

  subgraph Quality["tests/ — verifies behavior"]
    ComponentTests["components/\ncard and modal interactions"]
    DomainTests["domain/\nclaims, status, projections"]
    DataTests["data/\nrepository CRUD"]
    WorkerTests["sites-worker.test.mjs\nasset and SPA fallback"]
  end
  ComponentTests --> App
  DomainTests --> ClaimRules
  DomainTests --> Status
  DomainTests --> Projections
  DataTests --> Repo

  subgraph Delivery["build and hosting"]
    Package["package.json\ncommands and dependencies"] --> Vite["vite.config.mjs\nVite → dist/client"]
    Vite --> BuildScript["scripts/prepare-sites-build.mjs\nadds server + hosting files"]
    BuildScript --> Worker["worker/index.js\nstatic assets + SPA fallback"]
    Worker --> Assets["Cloudflare ASSETS\nserves deployed app"]
  end
  Root --> Quality
  Root --> Delivery
  AppSource --> Vite
  WorkerTests --> Worker

  subgraph Reference["docs/ — product direction"]
    Readme["README.md\nsetup and scope"]
    Architecture["ARCHITECTURE.md\ntarget modular-monolith design"]
    Plan["IMPLEMENTATION_PLAN.md\nmilestone sequence"]
    Rules["AGENTS.md\npersistent product rules"]
  end
  Root --> Reference
  Architecture -. "guides future API, DB, and import worker" .-> Data
  Plan -. "guides next milestones" .-> AppSource

  classDef runtime fill:#dbeafe,stroke:#2563eb,color:#172554;
  classDef support fill:#f3f4f6,stroke:#6b7280,color:#111827;
  classDef delivery fill:#dcfce7,stroke:#16a34a,color:#14532d;
  classDef reference fill:#fef3c7,stroke:#d97706,color:#451a03;
  class Main,App,Styles,Owner,Shared runtime;
  class Seed,Repo,Types,ClaimRules,Status,Projections,ComponentTests,DomainTests,DataTests,WorkerTests support;
  class Package,Vite,BuildScript,Worker,Assets delivery;
  class Readme,Architecture,Plan,Rules reference;
`;

export default fileStructureWorkflow;
