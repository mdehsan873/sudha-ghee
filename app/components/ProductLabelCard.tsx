"use client";

import Image from "next/image";

export type Product = {
  id: string;
  name: string;
  netWt: string;
  price: number;
  image: string;
};

const products: Product[] = [
  { id: "250g", name: "Sudha Ghee", netWt: "250g", price: 350, image: "/250g.png" },
  { id: "500g", name: "Sudha Ghee", netWt: "500g", price: 650, image: "/500g.png" },
  { id: "1000g", name: "Sudha Ghee", netWt: "1kg", price: 1200, image: "/1000g.png" },
];

export { products };

export function ProductLabelCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart: () => void;
}) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Product image: real jar photo */}
      <div className="relative w-[140px] md:w-[160px] aspect-[3/4] flex items-center justify-center">
        <Image
          src={product.image}
          alt={`Sudha Ghee ${product.netWt} - Traditional Buffalo Milk Ghee`}
          width={160}
          height={213}
          className="object-contain w-full h-full"
          sizes="(max-width: 768px) 140px, 160px"
        />
      </div>
      {/* Price and CTA */}
      <p className="text-text font-semibold text-lg mt-4">₹{product.price.toLocaleString("en-IN")}</p>
      <button
        type="button"
        onClick={onAddToCart}
        className="mt-2 px-5 py-2.5 rounded-md bg-accent text-text font-medium text-sm hover:opacity-95 transition-opacity"
      >
        Add to cart
      </button>
    </div>
  );
}
