"use client";

import { motion } from "framer-motion";
import {
  Code,
  Palette,
  TrendingUp,
  Smartphone,
  ShoppingCart,
  Search,
  Rocket,
  Award,
} from "lucide-react";
import Image from "next/image";
import { LucideIcon } from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  image: string;
};

type AdditionalService = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function Services() {
  const services: Service[] = [
    {
      icon: Code,
      title: "Разработка сайтов",
      description: "Создаем функциональные и современные веб-сайты",
      features: ["Корпоративные сайты", "Интернет-магазины", "Лендинги", "Веб-приложения"],
      image: "/images/dev.jpg",
    },
    {
      icon: Palette,
      title: "Веб-дизайн",
      description: "Уникальные дизайны, которые конвертируют",
      features: ["UI/UX", "Прототипы", "Редизайн", "Фирменный стиль"],
      image: "/images/design.jpg",
    },
    {
      icon: TrendingUp,
      title: "SEO продвижение",
      description: "Выводим сайты в ТОП",
      features: ["Аудит", "Контент", "Линкбилдинг", "Аналитика"],
      image: "/images/seo.jpg",
    },
  ];

  const additionalServices: AdditionalService[] = [
    { icon: Smartphone, title: "Адаптивность", description: "Под все устройства" },
    { icon: ShoppingCart, title: "E-commerce", description: "Платежи и каталоги" },
    { icon: Search, title: "Реклама", description: "Контекстная реклама" },
    { icon: Rocket, title: "Скорость", description: "Оптимизация загрузки" },
    { icon: Award, title: "Поддержка", description: "Техподдержка" },
  ];

  return (
    <div className="pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Наши услуги
          </h1>
        </motion.div>

        {/* Services */}
        <div className="space-y-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <service.icon className="w-8 h-8 text-purple-400" />
                  <h2 className="text-3xl font-bold">{service.title}</h2>
                </div>

                <p className="text-gray-400 mb-4">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="text-gray-300">
                      • {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Image
                src={service.image}
                alt={service.title}
                width={600}
                height={400}
                
                className="rounded-xl"
              />
            </motion.div>
          ))}
        </div>

        {/* Additional */}
        <div className="mt-32 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {additionalServices.map((s) => (
            <div key={s.title} className="p-6 bg-purple-900/20 rounded-xl">
              <s.icon className="w-8 h-8 text-purple-400 mb-3" />
              <h3 className="text-xl">{s.title}</h3>
              <p className="text-gray-400">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
