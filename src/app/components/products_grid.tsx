"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Info, Star, Eye, Heart } from "lucide-react";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating?: { rate: number; count: number };
};

interface ProductGridProps {
  products: Product[];
  handleAddCart: (product: Product) => void;
}

export default function ProductGrid({ products, handleAddCart }: ProductGridProps) {
  const truncateTitle = (title: string) => {
    if (title.length <= 10) return title;
    return title.substring(0, 10) + "...";
  };

  return (
    <div className="product-grid">
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <div className="product-img">
            <Image
              src={p.image}
              alt={p.title}
              width={300}
              height={300}
              className="product-image"
              priority={p.id <= 4}
              loading={p.id <= 4 ? "eager" : "lazy"}
            />
            <span className="badge">Up to 20% off</span>
            <div className="icons">
              <Eye className="icon" />
              <Heart className="icon" />
            </div>
          </div>

          <div className="product-info">
            <div className="title">
              <h3>{truncateTitle(p.title)}</h3>
            </div>

            <p className="category">{p.category}</p>
            <p className="price">${p.price}</p>
          </div>

          <div className="actions">
            <button className="add-btn" onClick={() => handleAddCart(p)}>
              <ShoppingCart className="btn-icon" />
              Add
            </button>
            <Link href={`/product/${p.id}`} className="details-btn">
              <Info className="btn-icon" />
              View
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
