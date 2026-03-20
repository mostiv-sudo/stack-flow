"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  ExternalLink,
  Code,
  Palette,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import { LucideIcon } from "lucide-react";

type Category = "all" | "development" | "design" | "seo";

type Project = {
  id: number;
  title: string;
  category: Category;
  description: string;
  tags: string[];
  image: string;
  results: string;
};

type CategoryItem = {
  id: Category;
  label: string;
  icon?: LucideIcon | null;
};

export default function Portfolio() {
  const [filter, setFilter] = useState<Category>("all");

  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce платформа",
      category: "development",
      description: "Интернет-магазин с платежами",
      tags: ["React", "Node.js"],
      image: "/images/project1.jpg",
      results: "+250% конверсии",
    },
    {
      id: 2,
      title: "Корпоративный сайт",
      category: "design",
      description: "Дизайн для IT-компании",
      tags: ["UI/UX", "Figma"],
      image: "/images/project2.jpg",
      results: "99/100 Lighthouse",
    },
    {
      id: 3,
      title: "SEO кампания",
      category: "seo",
      description: "Продвижение в ТОП",
      tags: ["SEO"],
      image: "/images/project3.jpg",
      results: "+400% трафика",
    },
  ];

  const categories: CategoryItem[] = [
    { id: "all", label: "Все" },
    { id: "development", label: "Разработка", icon: Code },
    { id: "design", label: "Дизайн", icon: Palette },
    { id: "seo", label: "SEO", icon: TrendingUp },
  ];

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-16">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Наши работы
          </h1>
        </motion.div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-3 rounded-full ${
                filter === cat.id
                  ? "bg-purple-600 text-white"
                  : "bg-purple-900/20 text-gray-300"
              }`}
            >
              {cat.icon && <cat.icon className="inline w-4 h-4 mr-2" />}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-purple-900/20 rounded-xl overflow-hidden"
            >
              <div className="relative">
                <Image
                  src={p.image}
                  alt={p.title}
                  width={500}
                  height={300}
                  className="w-full h-60 object-cover"
                />
              </div>

              <div className="p-4">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="text-gray-400">{p.description}</p>

                <div className="flex gap-2 mt-3 flex-wrap">
                  {p.tags.map((tag) => (
                    <span key={tag} className="text-sm text-purple-300">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="text-green-400 mt-2">{p.results}</div>

                <button className="mt-4 flex items-center gap-2 text-white">
                  <ExternalLink className="w-4 h-4" />
                  Подробнее
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
