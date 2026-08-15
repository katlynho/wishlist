import type { Claim, ImportJob, Registry, RegistryItem, ShareLink } from "../domain/types";

export type WishlistDataSnapshot = {
  registries: Registry[];
  items: RegistryItem[];
  claims: Claim[];
  shareLinks: ShareLink[];
  importJobs: ImportJob[];
};

export interface WishlistRepository {
  readSnapshot(): Promise<WishlistDataSnapshot>;
  saveRegistry(registry: Registry): Promise<Registry>;
  saveItem(item: RegistryItem): Promise<RegistryItem>;
  saveClaim(claim: Claim): Promise<Claim>;
}

const clone = <T,>(value: T): T => structuredClone(value);

export class MockWishlistRepository implements WishlistRepository {
  private data: WishlistDataSnapshot;

  constructor(seed: WishlistDataSnapshot) {
    this.data = clone(seed);
  }

  async readSnapshot(): Promise<WishlistDataSnapshot> {
    return clone(this.data);
  }

  async saveRegistry(registry: Registry): Promise<Registry> {
    const index = this.data.registries.findIndex((candidate) => candidate.id === registry.id);
    if (index === -1) this.data.registries.push(clone(registry));
    else this.data.registries[index] = clone(registry);
    return clone(registry);
  }

  async saveItem(item: RegistryItem): Promise<RegistryItem> {
    const index = this.data.items.findIndex((candidate) => candidate.id === item.id);
    if (index === -1) this.data.items.push(clone(item));
    else this.data.items[index] = clone(item);
    return clone(item);
  }

  async saveClaim(claim: Claim): Promise<Claim> {
    const index = this.data.claims.findIndex((candidate) => candidate.id === claim.id);
    if (index === -1) this.data.claims.push(clone(claim));
    else this.data.claims[index] = clone(claim);
    return clone(claim);
  }
}

