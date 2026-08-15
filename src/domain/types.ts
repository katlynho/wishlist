export type RegistryVisibility = "private" | "public";
export type ItemLifecycleStatus = "available" | "unavailable" | "archived";
export type DisplayStatus = ItemLifecycleStatus | "reserved" | "purchased";
export type ClaimStatus = "reserved" | "purchased" | "released" | "expired";
export type ImportJobStatus = "pending" | "processing" | "succeeded" | "failed";
export type NeedType = "Want" | "Need";
export type Priority = "High" | "Medium" | "Low";

export type ItemStatus = "available" | "reserved" | "purchased" | "unavailable" | "archived";
export type Screen = "home" | "owner" | "shared";
export type AddStep = "source" | "details";
export type AddMode = "url" | "manual";

export type WishlistItem = {
  id: string;
  title: string;
  image: string;
  retailer: string;
  price: string;
  url: string;
  size: string;
  color: string;
  quantity: number;
  category: string;
  needType: string;
  priority: string;
  notes: string;
  status: ItemStatus;
};

export type WishlistRegistry = {
  id: string;
  name: string;
  description: string;
  visibility: RegistryVisibility;
  image: string;
  items: WishlistItem[];
};

export type DesiredVariant = {
  size?: string;
  color?: string;
  model?: string;
  sku?: string;
  attributes: Record<string, string>;
};

export type ProductSnapshot = {
  retailer?: string;
  canonicalUrl?: string;
  imageUrl?: string;
  priceAmount?: number;
  currency?: string;
  availability?: string;
  observedAt: string;
};

export type RegistryItem = {
  id: string;
  registryId: string;
  title: string;
  sourceUrl?: string;
  ownerImageUrl?: string;
  notes?: string;
  category?: string;
  needType: NeedType;
  priority: Priority;
  requestedQuantity: number;
  lifecycleStatus: ItemLifecycleStatus;
  desiredVariant: DesiredVariant;
  productSnapshot?: ProductSnapshot;
  createdAt: string;
  updatedAt: string;
};

export type Registry = {
  id: string;
  ownerId: string;
  name: string;
  description?: string;
  visibility: RegistryVisibility;
  giftActivityVisible: boolean;
  coverImageUrl?: string;
  itemIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type ShareLink = {
  id: string;
  registryId: string;
  tokenHash: string;
  permission: "view_and_claim";
  expiresAt?: string;
  revokedAt?: string;
  createdAt: string;
};

export type Claim = {
  id: string;
  itemId: string;
  quantity: number;
  status: ClaimStatus;
  managementTokenHash: string;
  createdAt: string;
  updatedAt: string;
};

export type ImportJob = {
  id: string;
  itemId: string;
  sourceUrl: string;
  status: ImportJobStatus;
  attempts: number;
  errorCode?: string;
  createdAt: string;
  updatedAt: string;
};

