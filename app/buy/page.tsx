"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProductLabelCard, products } from "../components/ProductLabelCard";
import { OvalJarIcon } from "../components/OvalJarIcon";

type CartItem = { product: (typeof products)[0]; qty: number };

type Step = "browse" | "cart" | "delivery" | "review" | "done";

type DeliveryInfo = {
  name: string;
  phone: string;
  address: string;
  note: string;
};

const defaultDelivery: DeliveryInfo = {
  name: "",
  phone: "",
  address: "",
  note: "",
};

const WHATSAPP_NUMBER = "919140512495";

function buildWhatsAppOrderMessage(
  delivery: DeliveryInfo,
  cart: CartItem[],
  total: number
): string {
  const lines = [
    "🛒 *New order — Sudha Ghee*",
    "",
    "*Delivery details*",
    `Name: ${delivery.name}`,
    `Phone: ${delivery.phone}`,
    `Address: ${delivery.address}`,
    ...(delivery.note.trim() ? [`Note: ${delivery.note}`] : []),
    "",
    "*Order*",
    ...cart.map(
      ({ product, qty }) =>
        `• Sudha Ghee ${product.netWt} × ${qty} = ₹${(product.price * qty).toLocaleString("en-IN")}`
    ),
    "",
    `*Total: ₹${total.toLocaleString("en-IN")}* (COD)`,
  ];
  return lines.join("\n");
}

export default function BuyPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [step, setStep] = useState<Step>("browse");
  const [delivery, setDelivery] = useState<DeliveryInfo>(defaultDelivery);

  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const total = cart.reduce((n, i) => n + i.product.price * i.qty, 0);

  const addToCart = (product: (typeof products)[0]) => {
    setCart((prev) => {
      const i = prev.findIndex((x) => x.product.id === product.id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + 1 };
        return next;
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, qty: Math.max(0, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const goToCart = () => setStep("cart");
  const goToDelivery = () => setStep("delivery");
  const goToReview = () => setStep("review");
  const goToDone = () => setStep("done");
  const backToBrowse = () => setStep("browse");
  const backToCart = () => setStep("cart");
  const backToDelivery = () => setStep("delivery");

  const setDeliveryField = (k: keyof DeliveryInfo, v: string) => {
    setDelivery((d) => ({ ...d, [k]: v }));
  };

  const canPlaceOrder =
    delivery.name.trim() && delivery.phone.trim() && delivery.address.trim() && cart.length > 0;

  return (
    <div className="min-h-screen bg-background text-text">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-text/10 bg-background/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="font-serif font-semibold text-text hover:opacity-80 transition-opacity"
          >
            ← Sudha Ghee
          </Link>
          {step !== "browse" && step !== "done" && (
            <button
              type="button"
              onClick={step === "cart" ? backToBrowse : step === "delivery" ? backToCart : backToDelivery}
              className="text-text/80 text-sm hover:text-text"
            >
              Back
            </button>
          )}
          {step === "browse" && cartCount > 0 && (
            <button
              type="button"
              onClick={goToCart}
              className="flex items-center gap-2 px-4 py-2 rounded-md border-2 border-accent text-accent font-medium"
            >
              Cart ({cartCount})
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        {/* Step: Browse products */}
        {step === "browse" && (
          <>
            {/* CTA on top */}
            <div className="text-center mb-12 md:mb-14">
              <h1 className="font-serif text-2xl md:text-4xl font-semibold text-text mb-3">
                Pure Ghee in Glass Jars
              </h1>
              <p className="text-text/80 text-lg mb-6 max-w-xl mx-auto">
                Traditional buffalo milk ghee with our oval label. Delivered to your door — pay when you receive (COD).
              </p>
              <a
                href="#products"
                className="inline-block px-8 py-4 rounded-md bg-accent text-text font-medium text-lg hover:opacity-95 transition-opacity"
              >
                Order now — COD
              </a>
            </div>
            <h2 className="font-serif text-xl md:text-2xl font-semibold text-center mb-2 text-text">
              Choose your size
            </h2>
            <p className="text-text/80 text-center mb-10">
              Traditional Buffalo Milk Ghee • Cash on Delivery
            </p>
            <div id="products" className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-12 justify-items-center">
              {products.map((p) => (
                <ProductLabelCard key={p.id} product={p} onAddToCart={() => addToCart(p)} />
              ))}
            </div>
          </>
        )}

        {/* Step: Cart */}
        {step === "cart" && (
          <div className="max-w-xl mx-auto">
            <h1 className="font-serif text-2xl font-semibold mb-6">Your cart</h1>
            {cart.length === 0 ? (
              <p className="text-text/80 mb-6">Your cart is empty.</p>
            ) : (
              <ul className="space-y-4 mb-8">
                {cart.map(({ product, qty }) => (
                  <li
                    key={product.id}
                    className="flex items-center gap-4 p-4 rounded-lg bg-cream/50 border border-text/10"
                  >
                    <div className="relative w-12 h-16 shrink-0 overflow-hidden rounded">
                      <Image src={product.image} alt="" width={48} height={64} className="object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text">Sudha Ghee — {product.netWt}</p>
                      <p className="text-text/80 text-sm">₹{product.price} each</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        className="w-8 h-8 rounded border border-text/30 flex items-center justify-center hover:bg-text/5"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-medium">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        className="w-8 h-8 rounded border border-text/30 flex items-center justify-center hover:bg-text/5"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="text-text/60 hover:text-text text-sm"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {cart.length > 0 && (
              <div className="flex flex-col items-stretch sm:items-end gap-4">
                <p className="text-lg font-semibold text-text">
                  Total: ₹{total.toLocaleString("en-IN")}
                </p>
                <p className="text-sm text-text/70">Payment: Cash on Delivery (COD)</p>
                <button
                  type="button"
                  onClick={goToDelivery}
                  className="px-6 py-3 rounded-md bg-accent text-text font-medium"
                >
                  Proceed to delivery details
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={backToBrowse}
              className="mt-6 text-text/80 hover:text-text text-sm"
            >
              ← Continue shopping
            </button>
          </div>
        )}

        {/* Step: Delivery details */}
        {step === "delivery" && (
          <div className="max-w-xl mx-auto">
            <h1 className="font-serif text-2xl font-semibold mb-2">Delivery details</h1>
            <p className="text-text/80 mb-6">No login required. We&apos;ll deliver and collect payment (COD).</p>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (canPlaceOrder) goToReview();
              }}
            >
              <label className="block">
                <span className="block text-sm font-medium text-text mb-1">Full name *</span>
                <input
                  type="text"
                  value={delivery.name}
                  onChange={(e) => setDeliveryField("name", e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-md border border-text/20 bg-background text-text placeholder:text-text/50"
                  required
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-text mb-1">Phone (WhatsApp) *</span>
                <input
                  type="tel"
                  value={delivery.phone}
                  onChange={(e) => setDeliveryField("phone", e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-3 rounded-md border border-text/20 bg-background text-text placeholder:text-text/50"
                  required
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-text mb-1">Full address *</span>
                <textarea
                  value={delivery.address}
                  onChange={(e) => setDeliveryField("address", e.target.value)}
                  placeholder="House no., area, city, state, PIN"
                  rows={3}
                  className="w-full px-4 py-3 rounded-md border border-text/20 bg-background text-text placeholder:text-text/50 resize-y"
                  required
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-text mb-1">Note (optional)</span>
                <input
                  type="text"
                  value={delivery.note}
                  onChange={(e) => setDeliveryField("note", e.target.value)}
                  placeholder="Delivery instructions"
                  className="w-full px-4 py-3 rounded-md border border-text/20 bg-background text-text placeholder:text-text/50"
                />
              </label>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={backToCart}
                  className="px-4 py-3 rounded-md border border-text/30 text-text"
                >
                  Back to cart
                </button>
                <button
                  type="submit"
                  disabled={!canPlaceOrder}
                  className="px-6 py-3 rounded-md bg-accent text-text font-medium disabled:opacity-50"
                >
                  Review order
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step: Review order */}
        {step === "review" && (
          <div className="max-w-xl mx-auto">
            <h1 className="font-serif text-2xl font-semibold mb-6">Review your order</h1>
            <div className="rounded-lg border border-text/15 bg-cream/30 p-6 mb-6">
              <p className="font-medium text-text mb-1">{delivery.name}</p>
              <p className="text-text/80 text-sm">{delivery.phone}</p>
              <p className="text-text/80 text-sm mt-1 whitespace-pre-line">{delivery.address}</p>
              {delivery.note && (
                <p className="text-text/70 text-sm mt-2">Note: {delivery.note}</p>
              )}
            </div>
            <ul className="space-y-2 mb-4">
              {cart.map(({ product, qty }) => (
                <li key={product.id} className="flex justify-between text-text/90">
                  <span>Sudha Ghee {product.netWt} × {qty}</span>
                  <span>₹{(product.price * qty).toLocaleString("en-IN")}</span>
                </li>
              ))}
            </ul>
            <p className="text-lg font-semibold text-text flex justify-between">
              <span>Total (COD)</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </p>
            <div className="flex gap-3 mt-8">
              <button
                type="button"
                onClick={backToDelivery}
                className="px-4 py-3 rounded-md border border-text/30 text-text"
              >
                Edit details
              </button>
              <button
                type="button"
                onClick={() => {
                  const message = buildWhatsAppOrderMessage(delivery, cart, total);
                  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
                  window.open(url, "_blank", "noopener,noreferrer");
                  goToDone();
                }}
                className="px-6 py-3 rounded-md bg-accent text-text font-medium"
              >
                Place order (COD)
              </button>
            </div>
          </div>
        )}

        {/* Step: Done */}
        {step === "done" && (
          <div className="max-w-xl mx-auto text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-6">
              <OvalJarIcon size={40} />
            </div>
            <h1 className="font-serif text-2xl font-semibold text-text mb-2">
              Order received
            </h1>
            <p className="text-text/80 mb-8">
              Thank you for your order. We will process it and contact you on{" "}
              <strong>{delivery.phone}</strong> for delivery. Payment will be collected in cash when we deliver.
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 rounded-md bg-accent text-text font-medium"
            >
              Back to home
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
