import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  Check,
  CheckCircle,
  Copy,
  Eye,
  EyeSlash,
  Gift,
  Link,
  LockKey,
  Package,
  PencilSimple,
  Plus,
  Globe,
  ShareNetwork,
  ShoppingBag,
  Sparkle,
  Trash,
  UploadSimple,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import dressImage from "../images/samples/dress.jpeg";
import type { RegistryVisibility } from "./domain/types";

type ItemStatus = "available" | "reserved" | "purchased" | "unavailable" | "archived";
type Screen = "home" | "owner" | "shared";
type AddStep = "source" | "details";
type AddMode = "url" | "manual";

export type WishlistItem = {
  id: string;
  title: string;
  image: string;
  retailer: string;
  price: string;
  url: string;
  size: string;
  color: string;
  model: string;
  quantity: number;
  category: string;
  needType: string;
  priority: string;
  notes: string;
  availabilityNote: string;
  status: ItemStatus;
};

type WishlistRegistry = {
  id: string;
  name: string;
  description: string;
  visibility: RegistryVisibility;
  image: string;
  items: WishlistItem[];
};

const SAMPLE_URL = "https://www.freepeople.com/shop/in-this-groove-mini-slip/?color=237&countryCode=US&epik=dj0yJnU9MklaOWJlTHlyZDBXdmZLSzJFQTVEVmptbDEyMlRoMWsmcD0xJm49Y0s2RFJzaWRxdmttVEZhSmlpZEZhZyZ0PUFBQUFBR3AyaEJz&inventoryCountry=US&p_adgroup=2680088914411&p_adid=4260609633074&p_campaign=USCORE_26_PERFORMANCEPLUS_SHOPPING_LOW_FEED&p_campaignid=626757599107&p_keyword=&p_keywordid=0&p_prodgroupid=4672924418248&p_product=96464631&pp=0&utm_campaign=USCORE_26_PERFORMANCEPLUS_SHOPPING_LOW_FEED&utm_content=US_PROSPECTING-PERFORMANCEPLUS&utm_medium=paid_social&utm_source=Pinterest&utm_term=4260609633074&type=REGULAR&size=M&quantity=1";

const sampleItem: WishlistItem = {
  id: "groove-slip",
  title: "In This Groove Mini Slip",
  image: dressImage,
  retailer: "Free People",
  price: "$98.00",
  url: SAMPLE_URL,
  size: "M",
  color: "Mint Tea",
  model: "Style 96464631",
  quantity: 1,
  category: "Clothing",
  needType: "Want",
  priority: "High",
  notes: "The soft green color, please. This would be lovely for summer dinners.",
  availabilityNote: "In stock when saved",
  status: "available",
};

const initialRegistry: WishlistRegistry = {
  id: "fashion",
  name: "Fashion",
  description: "Pieces I’d love to wear and keep for years.",
  visibility: "private",
  image: dressImage,
  items: [sampleItem],
};

const emptyDraft = (): WishlistItem => ({
  ...sampleItem,
  id: `item-${Date.now()}`,
  image: "",
  title: "",
  retailer: "",
  price: "",
  url: "",
  size: "",
  color: "",
  model: "",
  quantity: 1,
  category: "",
  needType: "Want",
  priority: "Medium",
  notes: "",
  availabilityNote: "",
  status: "available",
});

const statusLabel: Record<ItemStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  purchased: "Purchased",
  unavailable: "Unavailable",
  archived: "Archived",
};

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button className="icon-button" type="button" onClick={onClick} aria-label={label} title={label}>
      {children}
    </button>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return (
    <button
      className="toggle"
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-thumb" />
    </button>
  );
}

function StatusBadge({ status }: { status: ItemStatus }) {
  const Icon = status === "purchased" ? CheckCircle : status === "reserved" ? Gift : status === "unavailable" ? WarningCircle : status === "archived" ? Archive : Sparkle;
  return (
    <span className={`status-badge status-${status}`}>
      <Icon size={15} weight="bold" aria-hidden="true" />
      {statusLabel[status]}
    </span>
  );
}

function ProductImage({ item }: { item: WishlistItem }) {
  return (
    <div className="product-image-wrap">
      {item.image ? (
        <img src={item.image} alt={`${item.title} in ${item.color}`} className="product-image" />
      ) : (
        <div className="product-image-empty" aria-label="Product image not added">
          <Package size={34} aria-hidden="true" />
          <span>Image pending</span>
        </div>
      )}
      <span className={`priority-badge priority-${item.priority.toLowerCase()}`}>{item.priority} priority</span>
      <StatusBadge status={item.status} />
    </div>
  );
}

export function OwnerCard({
  item,
  giftActivityVisible,
  onEdit,
  onQuickEdit,
}: {
  item: WishlistItem;
  giftActivityVisible: boolean;
  onEdit: () => void;
  onQuickEdit: (field: "color" | "size" | "quantity") => void;
}) {
  const surpriseHidden = !giftActivityVisible && (item.status === "reserved" || item.status === "purchased");
  const visibleItem = surpriseHidden ? { ...item, status: "available" as ItemStatus } : item;

  return (
    <article className={`product-card ${item.status === "archived" ? "is-archived" : ""}`}>
      <ProductImage item={visibleItem} />
      <div className="product-card-body">
        <div className="card-heading-row">
          <div>
            <p className="eyebrow">{item.retailer}</p>
            <h2>{item.title}</h2>
          </div>
          <strong className="price">{item.price}</strong>
        </div>
        <div className="variant-list" aria-label="Requested variant. Select a detail to edit it.">
          <button type="button" onClick={() => onQuickEdit("color")} aria-label={`Edit color, currently ${item.color}`}>Color · {item.color}</button>
          <button type="button" onClick={() => onQuickEdit("size")} aria-label={`Edit size, currently ${item.size}`}>Size · {item.size}</button>
          <button type="button" onClick={() => onQuickEdit("quantity")} aria-label={`Edit quantity, currently ${item.quantity}`}>Qty · {item.quantity}</button>
        </div>
        <p className="item-notes">“{item.notes}”</p>
        <div className="card-meta">
          <span>{item.needType}</span>
          <span>{item.availabilityNote}</span>
        </div>
        {surpriseHidden && (
          <p className="surprise-note"><EyeSlash size={17} aria-hidden="true" /> Gift activity is hidden to keep the surprise.</p>
        )}
        <div className="card-actions">
          <a className="button button-secondary" href={item.url} target="_blank" rel="noreferrer">
            Go to store <ArrowSquareOut size={18} aria-hidden="true" />
          </a>
          <button className="card-edit-button" type="button" onClick={onEdit} aria-label="Edit item details" title="Edit item details">
            <PencilSimple size={21} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function SharedCard({ item, onReserve, onPurchase, onRelease }: { item: WishlistItem; onReserve: () => void; onPurchase: () => void; onRelease: () => void }) {
  const isAvailable = item.status === "available";
  return (
    <article className="shared-card">
      <ProductImage item={item} />
      <div className="shared-card-body">
        <p className="eyebrow">{item.retailer}</p>
        <div className="card-heading-row">
          <h2>{item.title}</h2>
          <strong className="price">{item.price}</strong>
        </div>
        <p className="availability-copy">
          {isAvailable ? `${item.quantity} available to claim` : item.status === "reserved" ? "Reserved — no more available" : item.status === "purchased" ? "This gift has been purchased" : "This item is not currently available"}
        </p>
        <dl className="detail-grid">
          <div><dt>Color</dt><dd>{item.color}</dd></div>
          <div><dt>Size</dt><dd>{item.size}</dd></div>
          <div><dt>Model</dt><dd>{item.model}</dd></div>
          <div><dt>Quantity</dt><dd>{item.quantity}</dd></div>
        </dl>
        <p className="item-notes">“{item.notes}”</p>
        <div className="shared-actions">
          {item.status === "available" && (
            <button className="button button-primary" type="button" onClick={onReserve}>
              <Gift size={19} weight="bold" aria-hidden="true" /> Reserve this gift
            </button>
          )}
          {item.status === "reserved" && (
            <>
              <button className="button button-primary" type="button" onClick={onPurchase}>
                <ShoppingBag size={19} weight="bold" aria-hidden="true" /> Mark as purchased
              </button>
              <button className="button button-quiet" type="button" onClick={onRelease}>Release reservation</button>
            </>
          )}
          {item.status === "purchased" && (
            <div className="purchase-confirmed"><CheckCircle size={21} weight="fill" aria-hidden="true" /> Purchased — thank you!</div>
          )}
          <a className="button button-secondary" href={item.url} target="_blank" rel="noreferrer">
            Go to store <ArrowSquareOut size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function Field({ label, name, value, onChange, type = "text", required = false, placeholder, className = "", autoFocus = false }: { label: string; name: keyof WishlistItem; value: string | number; onChange: (name: keyof WishlistItem, value: string | number) => void; type?: string; required?: boolean; placeholder?: string; className?: string; autoFocus?: boolean }) {
  return (
    <label className={`field ${className}`}>
      <span>{label}{required && <b aria-hidden="true"> *</b>}</span>
      <input
        name={name}
        type={type}
        value={value}
        autoFocus={autoFocus}
        min={type === "number" ? 1 : undefined}
        required={required}
        placeholder={placeholder}
        onChange={(event) => onChange(name, type === "number" ? Number(event.target.value) : event.target.value)}
      />
    </label>
  );
}

export function ItemModal({
  open,
  initialItem,
  editing,
  focusField,
  onClose,
  onSave,
  onDelete,
}: {
  open: boolean;
  initialItem: WishlistItem | null;
  editing: boolean;
  focusField: "color" | "size" | "quantity" | null;
  onClose: () => void;
  onSave: (item: WishlistItem) => void;
  onDelete: (id: string) => void;
}) {
  const [step, setStep] = useState<AddStep>(editing ? "details" : "source");
  const [mode, setMode] = useState<AddMode>("url");
  const [url, setUrl] = useState(SAMPLE_URL);
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState<WishlistItem>(initialItem ?? sampleItem);

  useEffect(() => {
    if (!open) return;
    setStep(editing ? "details" : "source");
    setMode("url");
    setUrl(editing ? initialItem?.url ?? SAMPLE_URL : SAMPLE_URL);
    setDraft(initialItem ?? sampleItem);
  }, [open, editing, initialItem]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const continueToDetails = () => {
    if (mode === "manual") {
      setDraft(emptyDraft());
      setStep("details");
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setDraft({ ...sampleItem, id: `item-${Date.now()}`, url });
      setLoading(false);
      setStep("details");
    }, 650);
  };

  const update = (name: keyof WishlistItem, value: string | number) => {
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const uploadImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result === "string") {
        setDraft((current) => ({ ...current, image: reader.result as string }));
      }
    });
    reader.readAsDataURL(file);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSave(draft);
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className={`modal ${step === "details" ? "modal-wide" : ""}`} role="dialog" aria-modal="true" aria-labelledby="item-modal-title">
        <IconButton label="Close" onClick={onClose}><X size={21} aria-hidden="true" /></IconButton>
        {step === "source" ? (
          <div className="modal-content source-step">
            <p className="eyebrow">Add to Fashion</p>
            <h2 id="item-modal-title">New item</h2>
            <p className="modal-intro">Paste a product link or start with a blank item. You can adjust every detail before saving.</p>
            <div className="source-tabs" role="tablist" aria-label="Item source">
              <button className={mode === "url" ? "active" : ""} type="button" role="tab" aria-selected={mode === "url"} onClick={() => setMode("url")}><Link size={18} aria-hidden="true" /> From a link</button>
              <button className={mode === "manual" ? "active" : ""} type="button" role="tab" aria-selected={mode === "manual"} onClick={() => setMode("manual")}><PencilSimple size={18} aria-hidden="true" /> Enter manually</button>
            </div>
            {mode === "url" ? (
              <label className="field url-field">
                <span>Product URL</span>
                <textarea value={url} onChange={(event) => setUrl(event.target.value)} autoFocus rows={3} />
                <small>We’ll create an editable draft from this link. The original URL is always kept.</small>
              </label>
            ) : (
              <div className="manual-callout"><Package size={26} aria-hidden="true" /><div><strong>Start from scratch</strong><span>Add the title, variant, notes, and store details yourself.</span></div></div>
            )}
            <div className="modal-actions">
              <button className="button button-quiet" type="button" onClick={onClose}>Cancel</button>
              <button className="button button-primary" type="button" onClick={continueToDetails} disabled={loading || (mode === "url" && !url.trim())}>
                {loading ? "Preparing draft…" : "Continue"}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="details-form">
            <div className="details-heading">
              <div>
                <p className="eyebrow">{editing ? "Edit saved item" : "Review before saving"}</p>
                <h2 id="item-modal-title">Item details</h2>
              </div>
              <p>These are your details. They won’t be replaced by store information.</p>
            </div>
            <div className="details-layout">
              <aside className="details-preview">
                <div className="details-preview-visual">
                  {draft.image ? (
                    <img src={draft.image} alt="Preview of the requested product" />
                  ) : (
                    <div className="details-preview-empty"><Package size={30} aria-hidden="true" /><span>No image parsed</span></div>
                  )}
                  <label className="image-upload-button">
                    <UploadSimple size={17} aria-hidden="true" />
                    {draft.image ? "Replace image" : "Upload image"}
                    <input type="file" accept="image/*" onChange={uploadImage} />
                  </label>
                </div>
              </aside>
              <div className="form-grid">
                <Field className="field-title" label="Title" name="title" value={draft.title} onChange={update} required />
                <Field className="field-price" label="Price" name="price" value={draft.price} onChange={update} placeholder="$0.00" />
                <Field className="field-retailer" label="Retailer" name="retailer" value={draft.retailer} onChange={update} />
                <label className="field field-url"><span>Product URL</span><textarea name="url" value={draft.url} onChange={(event) => update("url", event.target.value)} rows={2} /></label>
                <Field className="field-color" label="Color" name="color" value={draft.color} onChange={update} autoFocus={focusField === "color"} />
                <Field className="field-size" label="Size" name="size" value={draft.size} onChange={update} autoFocus={focusField === "size"} />
                <Field className="field-quantity" label="Quantity" name="quantity" value={draft.quantity} onChange={update} type="number" required autoFocus={focusField === "quantity"} />
                <Field className="field-category" label="Category" name="category" value={draft.category} onChange={update} />
                <label className="field field-need"><span>Need type</span><select value={draft.needType} onChange={(event) => update("needType", event.target.value)}><option>Want</option><option>Need</option></select></label>
                <label className="field field-priority"><span>Priority</span><select value={draft.priority} onChange={(event) => update("priority", event.target.value)}><option>High</option><option>Medium</option><option>Low</option></select></label>
                <label className="field field-availability"><span>Availability</span><select name="status" value={draft.status} onChange={(event) => update("status", event.target.value)}><option value="available">Available</option><option value="unavailable">Unavailable</option><option value="archived">Archived</option><option value="reserved">Reserved preview</option><option value="purchased">Purchased preview</option></select></label>
                <label className="field field-notes"><span>Notes</span><textarea value={draft.notes} onChange={(event) => update("notes", event.target.value)} rows={3} /></label>
              </div>
            </div>
            <div className="modal-actions">
              {!editing && <button className="button button-quiet" type="button" onClick={() => setStep("source")}><ArrowLeft size={18} aria-hidden="true" /> Back</button>}
              <button className="button button-primary" type="submit"><Check size={18} weight="bold" aria-hidden="true" /> {editing ? "Save changes" : "Add item"}</button>
              {editing && <button className="button button-danger" type="button" onClick={() => onDelete(draft.id)}><Trash size={18} aria-hidden="true" /> Delete item</button>}
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

function RegistryModal({
  open,
  registry,
  onClose,
  onSave,
  onDelete,
}: {
  open: boolean;
  registry: WishlistRegistry | null;
  onClose: () => void;
  onSave: (registry: WishlistRegistry) => void;
  onDelete: (id: string) => void;
}) {
  const editing = Boolean(registry);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState<RegistryVisibility>("private");
  const [image, setImage] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(registry?.name ?? "");
    setDescription(registry?.description ?? "");
    setVisibility(registry?.visibility ?? "private");
    setImage(registry?.image ?? "");
    setConfirmDelete(false);
  }, [open, registry]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const uploadImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => typeof reader.result === "string" && setImage(reader.result));
    reader.readAsDataURL(file);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    onSave({
      id: registry?.id ?? `list-${Date.now()}`,
      name: trimmedName,
      description: description.trim(),
      visibility,
      image,
      items: registry?.items ?? [],
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal registry-modal" role="dialog" aria-modal="true" aria-labelledby="registry-modal-title">
        <IconButton label="Close" onClick={onClose}><X size={21} aria-hidden="true" /></IconButton>
        <form className="modal-content" onSubmit={submit}>
          <p className="eyebrow">{editing ? "Wishlist settings" : "A fresh collection"}</p>
          <h2 id="registry-modal-title">{editing ? "Edit wishlist" : "New wishlist"}</h2>
          <p className="modal-intro">{editing ? "Update how this list looks and who can see it." : "Give your list a name, then choose who can see it."}</p>

          {editing && (
            <div className="registry-image-editor">
              <div className="registry-image-preview">
                {image ? <img src={image} alt="Wishlist cover preview" /> : <Package size={32} aria-hidden="true" />}
              </div>
              <div>
                <strong>Home image</strong>
                <span>Shown on your My Wishlists page.</span>
                <label className="button button-secondary registry-upload">
                  <UploadSimple size={17} aria-hidden="true" /> {image ? "Replace image" : "Upload image"}
                  <input type="file" accept="image/*" onChange={uploadImage} />
                </label>
              </div>
            </div>
          )}

          <div className="registry-form-fields">
            <label className="field">
              <span>Name <b aria-hidden="true">*</b></span>
              <input value={name} onChange={(event) => setName(event.target.value)} required autoFocus maxLength={60} placeholder="Birthday wishes" />
            </label>
            <label className="field">
              <span>Description <small>Optional</small></span>
              <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={3} maxLength={180} placeholder="A few things I’ve had my eye on…" />
            </label>
          </div>

          <fieldset className="privacy-choice">
            <legend>Who can see this list?</legend>
            <label className={visibility === "private" ? "selected" : ""}>
              <input type="radio" name="visibility" value="private" checked={visibility === "private"} onChange={() => setVisibility("private")} />
              <LockKey size={20} weight="fill" aria-hidden="true" />
              <span><strong>Private</strong><small>Only people with your link can view it.</small></span>
            </label>
            <label className={visibility === "public" ? "selected" : ""}>
              <input type="radio" name="visibility" value="public" checked={visibility === "public"} onChange={() => setVisibility("public")} />
              <Globe size={20} weight="fill" aria-hidden="true" />
              <span><strong>Public</strong><small>Anyone with access to your profile can view it.</small></span>
            </label>
          </fieldset>

          {confirmDelete ? (
            <div className="delete-confirmation" role="alert">
              <div><strong>Delete this wishlist?</strong><span>This removes the list and all of its saved items from this prototype.</span></div>
              <div><button className="button button-quiet" type="button" onClick={() => setConfirmDelete(false)}>Keep list</button><button className="button button-danger-solid" type="button" onClick={() => registry && onDelete(registry.id)}>Delete</button></div>
            </div>
          ) : (
            <div className="modal-actions registry-modal-actions">
              <button className="button button-quiet" type="button" onClick={onClose}>Cancel</button>
              <button className="button button-primary" type="submit"><Check size={18} weight="bold" aria-hidden="true" /> {editing ? "Save changes" : "Create list"}</button>
              {editing && <button className="button button-danger" type="button" onClick={() => setConfirmDelete(true)}><Trash size={18} aria-hidden="true" /> Delete wishlist</button>}
            </div>
          )}
        </form>
      </section>
    </div>
  );
}

function ShareModal({ open, registry, giftActivityVisible, onVisibilityChange, onClose, onPreview }: { open: boolean; registry: WishlistRegistry; giftActivityVisible: boolean; onVisibilityChange: (value: boolean) => void; onClose: () => void; onPreview: () => void }) {
  const [copied, setCopied] = useState(false);
  if (!open) return null;
  const shareUrl = `wishlist.local/share/${registry.id}-a7m9`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(`https://${shareUrl}`); } catch { /* Visual prototype fallback. */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal share-modal" role="dialog" aria-modal="true" aria-labelledby="share-title">
        <IconButton label="Close" onClick={onClose}><X size={21} aria-hidden="true" /></IconButton>
        <div className="modal-content">
          <span className="modal-icon"><LockKey size={25} weight="fill" aria-hidden="true" /></span>
          <p className="eyebrow">{registry.visibility === "private" ? "Private link" : "Public wishlist"}</p>
          <h2 id="share-title">Share your wishlist</h2>
          <p className="modal-intro">{registry.visibility === "private" ? `Only people with this private link can see your ${registry.name} wishlist.` : `Anyone with this link can see your ${registry.name} wishlist.`}</p>
          <div className="share-link-row"><span>{shareUrl}</span><button type="button" onClick={copy}>{copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Copied" : "Copy"}</button></div>
          <div className="visibility-setting">
            <div><strong>Show gift activity to me</strong><span>{giftActivityVisible ? "You’ll see reservations and purchases." : "Reservations and purchases stay a surprise."}</span></div>
            <Toggle checked={giftActivityVisible} onChange={onVisibilityChange} label="Show gift activity to owner" />
          </div>
          <div className="modal-actions">
            <button className="button button-quiet" type="button" onClick={onClose}>Done</button>
            <button className="button button-primary" type="button" onClick={onPreview}><Eye size={18} aria-hidden="true" /> Preview shared view</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function WishlistHome({ registries, onOpenRegistry, onNewList }: { registries: WishlistRegistry[]; onOpenRegistry: (id: string) => void; onNewList: () => void }) {
  return (
    <main className="wishlist-home" id="home-top">
      <header className="site-header page-frame">
        <a className="wordmark" href="#home-top" aria-label="Wishlist home">Wishlist<span>.</span></a>
        <p>A place for the exact things you love.</p>
      </header>
      <section className="home-hero page-frame">
        <div>
          <p className="eyebrow">Your personal collection</p>
          <h1>My wishlists</h1>
          <p>Keep every thoughtful find organized, easy to revisit, and ready to share when the time feels right.</p>
        </div>
        <button className="button button-primary home-new-list" type="button" onClick={onNewList}>
          <Plus size={19} weight="bold" aria-hidden="true" /> New list
        </button>
      </section>
      <section className="wishlist-library page-frame" aria-label="Saved wishlists">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Saved with care</p>
            <div className="section-title-line"><h2>Your wishlists</h2><span>{registries.length} {registries.length === 1 ? "list" : "lists"}</span></div>
          </div>
        </div>
        <div className="wishlist-collection">
          {registries.length ? registries.map((registry) => (
            <button key={registry.id} className="wishlist-tile" type="button" onClick={() => onOpenRegistry(registry.id)} aria-label={`Open ${registry.name} wishlist with ${registry.items.length} ${registry.items.length === 1 ? "item" : "items"}`}>
              <span className="wishlist-cover">{registry.image ? <img src={registry.image} alt="" /> : <span className="wishlist-cover-empty"><Gift size={34} aria-hidden="true" /><span>Add a home image in list settings</span></span>}</span>
              <span className="wishlist-tile-body">
                <span className="wishlist-tile-meta"><span>{registry.visibility === "private" ? <LockKey size={14} weight="fill" aria-hidden="true" /> : <Globe size={14} weight="fill" aria-hidden="true" />} {registry.visibility === "private" ? "Private" : "Public"}</span><ArrowRight size={20} aria-hidden="true" /></span>
                <strong>{registry.name}</strong>
                {registry.description && <span className="wishlist-tile-description">{registry.description}</span>}
                <small>{registry.items.length} {registry.items.length === 1 ? "item" : "items"} · Updated today</small>
              </span>
            </button>
          )) : (
            <div className="empty-state home-empty-state"><span><Gift size={28} aria-hidden="true" /></span><h2>Your first list starts here</h2><p>Create a wishlist for anything you’re collecting or planning.</p><button className="button button-primary" type="button" onClick={onNewList}><Plus size={18} aria-hidden="true" /> New list</button></div>
          )}
        </div>
      </section>
    </main>
  );
}

export function App() {
  const [screen, setScreen] = useState<Screen>("owner");
  const [registries, setRegistries] = useState<WishlistRegistry[]>([initialRegistry]);
  const [selectedRegistryId, setSelectedRegistryId] = useState(initialRegistry.id);
  const [giftActivityVisible, setGiftActivityVisible] = useState(false);
  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [registryModalOpen, setRegistryModalOpen] = useState(false);
  const [editingRegistry, setEditingRegistry] = useState<WishlistRegistry | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WishlistItem | null>(null);
  const [editFocus, setEditFocus] = useState<"color" | "size" | "quantity" | null>(null);
  const [toast, setToast] = useState("");

  const currentRegistry = useMemo(() => registries.find((registry) => registry.id === selectedRegistryId) ?? registries[0] ?? initialRegistry, [registries, selectedRegistryId]);
  const items = currentRegistry.items;
  const activeItems = useMemo(() => items.filter((item) => item.status !== "archived"), [items]);
  const sharedItems = useMemo(() => items.filter((item) => item.status !== "archived"), [items]);

  const flash = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };
  const updateStatus = (id: string, status: ItemStatus) => {
    setRegistries((current) => current.map((registry) => registry.id === selectedRegistryId ? { ...registry, items: registry.items.map((item) => item.id === id ? { ...item, status } : item) } : registry));
    flash(`${statusLabel[status]} state is now shown.`);
  };
  const saveItem = (next: WishlistItem) => {
    setRegistries((current) => current.map((registry) => registry.id === selectedRegistryId ? { ...registry, items: registry.items.some((item) => item.id === next.id) ? registry.items.map((item) => item.id === next.id ? next : item) : [next, ...registry.items] } : registry));
    setItemModalOpen(false);
    setEditingItem(null);
    flash(editingItem ? "Item details updated." : "Item added to your wishlist.");
  };
  const openAdd = () => { setEditingItem(null); setEditFocus(null); setItemModalOpen(true); };
  const openEdit = (item: WishlistItem, focusField: "color" | "size" | "quantity" | null = null) => { setEditingItem(item); setEditFocus(focusField); setItemModalOpen(true); };
  const deleteItem = (id: string) => {
    setRegistries((current) => current.map((registry) => registry.id === selectedRegistryId ? { ...registry, items: registry.items.filter((item) => item.id !== id) } : registry));
    setItemModalOpen(false);
    setEditingItem(null);
    setEditFocus(null);
    flash("Item removed from your wishlist.");
  };
  const showHome = () => { setScreen("home"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const showOwner = (id: string = selectedRegistryId) => { setSelectedRegistryId(id); setScreen("owner"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const showShared = () => { setShareOpen(false); setScreen("shared"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const openCreateRegistry = () => { setEditingRegistry(null); setRegistryModalOpen(true); };
  const openEditRegistry = () => { setEditingRegistry(currentRegistry); setRegistryModalOpen(true); };
  const saveRegistry = (next: WishlistRegistry) => {
    const isEditing = registries.some((registry) => registry.id === next.id);
    setRegistries((current) => isEditing ? current.map((registry) => registry.id === next.id ? next : registry) : [...current, next]);
    if (isEditing) setSelectedRegistryId(next.id);
    setRegistryModalOpen(false);
    setEditingRegistry(null);
    setScreen(isEditing ? "owner" : "home");
    flash(isEditing ? "Wishlist settings updated." : `${next.name} wishlist created.`);
  };
  const deleteRegistry = (id: string) => {
    const deletedName = registries.find((registry) => registry.id === id)?.name ?? "Wishlist";
    setRegistries((current) => current.filter((registry) => registry.id !== id));
    setRegistryModalOpen(false);
    setEditingRegistry(null);
    setScreen("home");
    flash(`${deletedName} wishlist deleted.`);
  };

  return (
    <div className="app-shell">
      {screen === "home" ? (
        <WishlistHome
          registries={registries}
          onOpenRegistry={showOwner}
          onNewList={openCreateRegistry}
        />
      ) : screen === "owner" ? (
        <main>
          <header className="site-header owner-site-header page-frame">
            <a className="wordmark" href="#top" aria-label="Wishlist home">Wishlist<span>.</span></a>
            <p>A place for the exact things you love.</p>
          </header>
          <section className="registry-hero page-frame" id="top">
            <div className="registry-title">
              <button className="registry-back-button" type="button" onClick={showHome} aria-label="Back to My wishlists" title="Back to My wishlists">
                <ArrowLeft size={22} aria-hidden="true" />
              </button>
              <h1>{currentRegistry.name}</h1>
            </div>
            <button className="button button-quiet registry-edit-action" type="button" onClick={openEditRegistry}><PencilSimple size={17} aria-hidden="true" /> Edit list</button>
          </section>
          <section className="owner-toolbar page-frame" aria-label="Registry settings">
            <div className="privacy-note">{currentRegistry.visibility === "private" ? <LockKey size={19} weight="fill" aria-hidden="true" /> : <Globe size={19} weight="fill" aria-hidden="true" />}<div><strong>{currentRegistry.visibility === "private" ? "Private" : "Public"} wishlist</strong><span>{currentRegistry.description || (currentRegistry.visibility === "private" ? "Only people with your link can view it." : "Anyone with access to your profile can view it.")}</span></div></div>
            <div className="gift-toggle-copy"><div><strong>{giftActivityVisible ? "Gift activity visible" : "Keep gifts a surprise"}</strong><span>{giftActivityVisible ? "You can see claim status." : "Claim status stays hidden from you."}</span></div><Toggle checked={giftActivityVisible} onChange={setGiftActivityVisible} label="Show gift activity" /></div>
          </section>
          <section className="registry-content page-frame" aria-live="polite">
            <div className="section-heading section-heading-with-actions">
              <div>
                <p className="eyebrow">Saved with care</p>
                <div className="section-title-line"><h2>Your items</h2><span>{activeItems.length} {activeItems.length === 1 ? "item" : "items"}</span></div>
              </div>
              <div className="registry-actions">
                <button className="button button-secondary" type="button" onClick={() => setShareOpen(true)}><ShareNetwork size={16} aria-hidden="true" /> Share</button>
                <button className="button button-primary" type="button" onClick={openAdd}><Plus size={16} weight="bold" aria-hidden="true" /> New item</button>
              </div>
            </div>
            {items.length ? (
              <div className="item-grid">
                {items.map((item) => <OwnerCard key={item.id} item={item} giftActivityVisible={giftActivityVisible} onEdit={() => openEdit(item)} onQuickEdit={(field) => openEdit(item, field)} />)}
              </div>
            ) : (
              <div className="empty-state"><span><Gift size={28} aria-hidden="true" /></span><h2>Nothing saved yet</h2><p>Add the first item you’ve been thinking about.</p><button className="button button-primary" type="button" onClick={openAdd}><Plus size={18} /> Add an item</button></div>
            )}
          </section>
        </main>
      ) : (
        <main className="shared-view">
          <header className="shared-header page-frame"><button className="button button-quiet" type="button" onClick={() => setScreen("owner")}><ArrowLeft size={18} aria-hidden="true" /> Back to owner view</button><span><LockKey size={16} weight="fill" aria-hidden="true" /> Private shared link</span></header>
          <section className="shared-hero page-frame"><span className="gift-mark"><Gift size={29} weight="fill" aria-hidden="true" /></span><p className="eyebrow">Katlyn’s {currentRegistry.name} wishlist</p><h1>{currentRegistry.name}</h1><p>{currentRegistry.description || "Thanks for thinking of me. Please reserve an item before purchasing so no one else picks the same gift."}</p></section>
          <section className="shared-content page-frame">
            <div className="section-heading"><div><p className="eyebrow">Choose something special</p><h2>{sharedItems.length} {sharedItems.length === 1 ? "wish" : "wishes"}</h2></div><span>Variant details included</span></div>
            {sharedItems.length ? <div className="shared-grid">{sharedItems.map((item) => <SharedCard key={item.id} item={item} onReserve={() => { updateStatus(item.id, "reserved"); flash("Reserved for you. No one else can claim it."); }} onPurchase={() => { updateStatus(item.id, "purchased"); flash("Marked as purchased. Thank you!"); }} onRelease={() => updateStatus(item.id, "available")} />)}</div> : <div className="empty-state"><h2>No items available</h2><p>This wishlist doesn’t have any active items right now.</p></div>}
          </section>
          <footer className="shared-footer page-frame"><LockKey size={16} weight="fill" aria-hidden="true" /> This wishlist is private. Please don’t forward the link without asking.</footer>
        </main>
      )}
      <ItemModal open={itemModalOpen} initialItem={editingItem} editing={Boolean(editingItem)} focusField={editFocus} onClose={() => { setItemModalOpen(false); setEditingItem(null); setEditFocus(null); }} onSave={saveItem} onDelete={deleteItem} />
      <RegistryModal open={registryModalOpen} registry={editingRegistry} onClose={() => { setRegistryModalOpen(false); setEditingRegistry(null); }} onSave={saveRegistry} onDelete={deleteRegistry} />
      <ShareModal open={shareOpen} registry={currentRegistry} giftActivityVisible={giftActivityVisible} onVisibilityChange={setGiftActivityVisible} onClose={() => setShareOpen(false)} onPreview={showShared} />
      {toast && <div className="toast" role="status"><CheckCircle size={20} weight="fill" aria-hidden="true" />{toast}</div>}
    </div>
  );
}
