"use client";

import Link from "next/link";
import { Instagram, Twitter, Facebook, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Бренд */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <span className="text-xl">🍬</span>
              </div>
              <span className="font-serif text-xl font-semibold">
                СладкоеОблако
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Создаем кондитерские шедевры вручную с любовью и только из лучших
              ингредиентов с 2015 года.
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl h-9 w-9"
              >
                <Instagram className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl h-9 w-9"
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-xl h-9 w-9"
              >
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Быстрые ссылки */}
          <div className="space-y-4">
            <h4 className="font-semibold">Навигация</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Главная
              </Link>
              <Link
                href="/?category=chocolates"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Каталог
              </Link>
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                О нас
              </Link>
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Контакты
              </Link>
            </nav>
          </div>

          {/* Клиентский сервис */}
          <div className="space-y-4">
            <h4 className="font-semibold">Помощь</h4>
            <nav className="flex flex-col gap-2">
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Вопросы и ответы (FAQ)
              </Link>
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Доставка и возврат
              </Link>
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Политика конфиденциальности
              </Link>
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Условия обслуживания
              </Link>
            </nav>
          </div>

          {/* Рассылка */}
          <div className="space-y-4">
            <h4 className="font-semibold">Сладкие новости</h4>
            <p className="text-sm text-muted-foreground">
              Подпишитесь, чтобы получать эксклюзивные предложения и узнавать о
              новинках.
            </p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Ваш email"
                  className="pl-9 rounded-xl"
                />
              </div>
              <Button className="rounded-xl shrink-0">Подписаться</Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} СладкоеОблако. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
