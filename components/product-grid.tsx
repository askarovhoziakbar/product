"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard } from "@/components/product-card";
import { products, categories } from "@/lib/products";

interface ProductGridProps {
  initialCategory?: string;
}

export function ProductGrid({ initialCategory }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory || "all",
  );
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  // Функция для перевода названий категорий в кнопках
  const translateCatName = (name: string) => {
    const names: Record<string, string> = {
      Chocolates: "Шоколад",
      Cakes: "Торты",
      Donuts: "Пончики",
      Macarons: "Макаруны",
    };
    return names[name] || name;
  };

  return (
    <section id="products" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Заголовок секции */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Наша сладкая коллекция
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ознакомьтесь с нашим ассортиментом премиальных десертов, созданных
            из лучших ингредиентов с исключительной заботой.
          </p>
        </div>

        {/* Фильтры */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Категории (переключатели) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              className="rounded-full shrink-0"
              onClick={() => setSelectedCategory("all")}
            >
              Все
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                size="sm"
                className="rounded-full shrink-0"
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="mr-1">{category.icon}</span>
                {translateCatName(category.name)}
              </Button>
            ))}
          </div>

          {/* Сортировка */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] rounded-xl">
                <SelectValue placeholder="Сортировка" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="featured">По умолчанию</SelectItem>
                <SelectItem value="price-low">Сначала дешевые</SelectItem>
                <SelectItem value="price-high">Сначала дорогие</SelectItem>
                <SelectItem value="name">По названию</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Сетка товаров */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              В этой категории товаров пока нет.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
