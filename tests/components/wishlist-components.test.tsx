import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ItemModal, OwnerCard, SharedCard, type WishlistItem } from "../../src/App";

const uiItem: WishlistItem = {
  id: "item-1",
  title: "In This Groove Mini Slip",
  image: "",
  retailer: "Free People",
  price: "$98.00",
  url: "https://example.com/dress",
  size: "M",
  color: "Mint Tea",
  model: "Style 1",
  quantity: 1,
  category: "Clothing",
  needType: "Want",
  priority: "High",
  notes: "The soft green one, please.",
  availabilityNote: "In stock when saved",
  status: "available",
};

describe("wishlist components", () => {
  it("renders the owner item card and routes quick edits", () => {
    const onQuickEdit = vi.fn();
    render(<OwnerCard item={uiItem} giftActivityVisible={false} onEdit={vi.fn()} onQuickEdit={onQuickEdit} />);
    expect(screen.getByRole("heading", { name: uiItem.title })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Edit color/ }));
    expect(onQuickEdit).toHaveBeenCalledWith("color");
  });

  it("renders the editable item form with owner-authored fields", () => {
    render(<ItemModal open initialItem={uiItem} editing focusField={null} onClose={vi.fn()} onSave={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByRole("dialog", { name: "Item details" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /Title/ })).toHaveValue(uiItem.title);
    expect(screen.getByRole("textbox", { name: "Notes" })).toHaveValue(uiItem.notes);
  });

  it("exposes reserve and purchase claim actions for the shared card", () => {
    const onReserve = vi.fn();
    const onPurchase = vi.fn();
    const view = render(<SharedCard item={uiItem} onReserve={onReserve} onPurchase={onPurchase} onRelease={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /Reserve this gift/ }));
    expect(onReserve).toHaveBeenCalledOnce();
    view.rerender(<SharedCard item={{ ...uiItem, status: "reserved" }} onReserve={onReserve} onPurchase={onPurchase} onRelease={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /Mark as purchased/ }));
    expect(onPurchase).toHaveBeenCalledOnce();
  });
});

