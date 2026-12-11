"use client";

import { motion } from "motion/react";
import type { Product } from "@/types";
import { ProductCard } from "./product-card";
import { smoothEase } from "./motion-primitives";
import { cn } from "@/lib/utils/cn";

export interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  className?: string;
}

export function ProductGrid({ products, columns = 4, className }: ProductGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className
      )}
    >
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: Math.min(index * 0.04, 0.32),
            ease: smoothEase,
          }}
          className="h-full"
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );
}
