"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden">
      {/* Фоновые декорации */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Контент */}
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-sm font-medium">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>Сделано вручную с любовью</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Сладкие моменты в{" "}
              <span className="text-primary">каждом кусочке</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 text-pretty">
              Откройте для себя нашу коллекцию авторских десертов: от нежных
              бельгийских трюфелей до изысканных французских макарон. Мы создаем
              радость для ваших чувств.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="rounded-xl h-12 px-8 gap-2 candy-shadow hover:candy-shadow-lg transition-smooth"
                onClick={scrollToProducts}
              >
                В каталог
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-xl h-12 px-8"
              >
                Наша история
              </Button>
            </div>

            {/* Статистика */}
            <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
              <div>
                <p className="text-2xl font-bold">50+</p>
                <p className="text-sm text-muted-foreground">
                  Уникальных вкусов
                </p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-bold">10K+</p>
                <p className="text-sm text-muted-foreground">
                  Счастливых клиентов
                </p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-bold">4.9</p>
                <p className="text-sm text-muted-foreground">Рейтинг звезд</p>
              </div>
            </div>
          </div>

          {/* Изображение */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
              <div className="absolute inset-4 rounded-3xl bg-primary/20 transform rotate-3" />
              <div className="relative rounded-3xl overflow-hidden candy-shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&h=600&fit=crop"
                  alt="Ассорти вкусных шоколадных конфет"
                  width={600}
                  height={600}
                  className="object-cover"
                  priority
                />
              </div>

              {/* Плавающие плашки */}
              <div className="absolute -top-4 -right-4 glass rounded-2xl p-4 candy-shadow animate-in fade-in slide-in-from-top-4 duration-700">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-lg">
                    🍫
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Высшее качество</p>
                    <p className="text-xs text-muted-foreground">
                      100% Натурально
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 candy-shadow animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-lg">
                    🎁
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Бесплатная доставка</p>
                    <p className="text-xs text-muted-foreground">
                      При заказе от 2000 сом
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
