"use client";

import Image from "next/image";
import { Eye, ShoppingCart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCart, Product } from "@/components/cart-provider";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} добавлено в корзину!`, {
      description: "Перейдите в корзину для оформления заказа",
    });
  };

  // Простая функция для перевода категорий "на лету"
  const translateCategory = (category: string) => {
    const cats: Record<string, string> = {
      chocolates: "Шоколад",
      cakes: "Торты",
      donuts: "Пончики",
      macarons: "Макаруны",
    };
    return cats[category.toLowerCase()] || category;
  };

  return (
    <Card className="group overflow-hidden rounded-2xl border-0 bg-card/50 glass transition-smooth hover:candy-shadow-lg">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Оверлей при наведении */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />

        {/* Кнопка быстрого просмотра */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-3 right-3 h-9 w-9 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
            >
              <Eye className="h-4 w-4" />
              <span className="sr-only">Быстрый просмотр</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-xl">
                {product.name}
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-3">
                <p className="text-muted-foreground">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {product.price.toLocaleString()} сом
                  </span>
                  <Button
                    onClick={handleAddToCart}
                    className="rounded-xl gap-2"
                  >
                    <ShoppingCart className="h-4 w-4" />В корзину
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-medium text-sm line-clamp-1">{product.name}</h3>
          <p className="text-xs text-muted-foreground capitalize mt-0.5">
            {translateCategory(product.category)}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-bold text-lg">
            {product.price.toLocaleString()} сом
          </span>
          <Button
            size="sm"
            onClick={handleAddToCart}
            className="rounded-xl h-9 gap-1.5 px-3"
          >
            <Plus className="h-4 w-4" />
            Добавить
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
