"use client";

import { FeatureChip } from "@/components/ui/feature-chip";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Watch } from "@/lib/types";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useCart } from "./cart-provider";

import { formatPrice } from "@/lib/format";

export function ProductCard({ watch }: { watch: Watch }) {
  const { addItem } = useCart();

  return (
    <Card className="group flex flex-col overflow-hidden p-0 transition-shadow hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <Image
          src={watch.imageUrl}
          alt={watch.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <CardContent className="flex flex-1 flex-col gap-1 p-5">
        <h3 className="font-semibold tracking-tight text-foreground">{watch.name}</h3>
        <p className="line-clamp-2 flex-1 text-sm text-muted-foreground">{watch.description}</p>
        {watch.features && watch.features.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {watch.features.slice(0, 3).map((f) => (
              <FeatureChip key={f} label={f} />
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-2 px-5 pb-5 pt-0">
        <span className="text-lg font-bold" style={{ color: "hsl(43 74% 45%)" }}>
          {formatPrice(watch.price)}
        </span>
        <Button size="sm" onClick={() => addItem(watch.id)}>
          <ShoppingCart className="h-3.5 w-3.5" />
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}
