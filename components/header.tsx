"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, Menu, X, ChevronDown, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/components/cart-provider";
import { CartSidebar } from "@/components/cart-sidebar";
import { categories } from "@/lib/products";

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full glass-strong">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Мобильное меню */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Открыть меню</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-background">
              <nav className="flex flex-col gap-4 mt-8">
                <Link
                  href="/"
                  className="text-lg font-medium hover:text-primary transition-colors"
                >
                  Главная
                </Link>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground">
                    Категории
                  </p>
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/?category=${category.id}`}
                      className="block py-1 hover:text-primary transition-colors"
                    >
                      {category.icon}{" "}
                      {category.name === "Chocolates"
                        ? "Шоколад"
                        : category.name === "Cakes"
                          ? "Торты"
                          : category.name === "Donuts"
                            ? "Пончики"
                            : category.name}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/admin"
                  className="text-lg font-medium hover:text-primary transition-colors"
                >
                  Админ-панель
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Логотип */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative">
              <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <span className="text-xl">🍬</span>
              </div>
            </div>
            <span className="font-serif text-xl font-semibold tracking-tight hidden sm:block">
              СладкоеОблако
            </span>
          </Link>

          {/* Навигация для ПК */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium hover:text-primary transition-smooth"
            >
              Главная
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1">
                  Категории
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="center"
                className="w-48 glass-strong rounded-xl"
              >
                {categories.map((category) => (
                  <DropdownMenuItem key={category.id} asChild>
                    <Link
                      href={`/?category=${category.id}`}
                      className="cursor-pointer"
                    >
                      <span className="mr-2">{category.icon}</span>
                      {category.name === "Chocolates"
                        ? "Шоколад"
                        : category.name === "Cakes"
                          ? "Торты"
                          : category.name === "Donuts"
                            ? "Пончики"
                            : category.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link
              href="/admin"
              className="text-sm font-medium hover:text-primary transition-smooth"
            >
              Админ
            </Link>
          </nav>

          {/* Поиск и Действия */}
          <div className="flex items-center gap-2">
            {/* Поиск */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Найти сладости..."
                className="w-[200px] lg:w-[260px] pl-9 rounded-xl bg-secondary/50 border-0 focus-visible:ring-primary/30"
              />
            </div>

            {/* Мобильный поиск */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              {isSearchOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Search className="h-5 w-5" />
              )}
            </Button>

            {/* Профиль */}
            <Link href="/login">
              <Button variant="ghost" size="icon" className="rounded-xl">
                <User className="h-5 w-5" />
                <span className="sr-only">Аккаунт</span>
              </Button>
            </Link>

            {/* Корзина */}
            <Button
              variant="ghost"
              size="icon"
              className="relative rounded-xl"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-[10px] font-semibold flex items-center justify-center text-primary-foreground animate-in zoom-in duration-200">
                  {totalItems}
                </span>
              )}
              <span className="sr-only">Корзина</span>
            </Button>
          </div>
        </div>

        {/* Мобильная строка поиска */}
        {isSearchOpen && (
          <div className="pb-4 md:hidden animate-in slide-in-from-top duration-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Поиск десертов..."
                className="w-full pl-9 rounded-xl bg-secondary/50 border-0"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>

      <CartSidebar />
    </header>
  );
}
