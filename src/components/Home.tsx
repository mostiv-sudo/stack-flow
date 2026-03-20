"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code, Palette, TrendingUp, Zap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Веб-решения
              </span>
              <br />
              <span className="text-white">нового поколения</span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Создаем современные сайты, разрабатываем уникальные дизайны и продвигаем ваш бизнес в топ поисковых систем
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold hover:from-purple-500 hover:to-blue-500 transition-all flex items-center justify-center space-x-2"
              >
                <span>Начать проект</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-purple-400/50 rounded-full font-semibold hover:border-purple-400 hover:bg-purple-400/10 transition-all"
              >
                Наши работы
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 blur-3xl rounded-full" />

            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Code, label: "Разработка", count: "50+" },
                { icon: Palette, label: "Дизайнов", count: "100+" },
                { icon: TrendingUp, label: "В ТОП-10", count: "80%" },
                { icon: Zap, label: "Скорость", count: "99/100" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6"
                >
                  <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.count}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Почему StackFlow?
              </span>
            </h2>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Мы объединяем технологии, креативность и стратегию для достижения ваших целей
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Индивидуальный подход",
                description:
                  "Каждый проект уникален. Мы создаем решения, которые точно соответствуют вашим потребностям и целям бизнеса",
              },
              {
                title: "Современные технологии",
                description:
                  "Используем последние технологии и лучшие практики разработки для создания быстрых и безопасных веб-приложений",
              },
              {
                title: "Полный цикл работ",
                description:
                  "От концепции и дизайна до разработки и продвижения - обеспечиваем полное сопровождение на всех этапах",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 hover:border-purple-400/40 transition-colors"
              >
                <h3 className="text-xl font-semibold text-purple-300 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-r from-purple-600/30 to-blue-600/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-12 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10 animate-pulse" />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Готовы начать ваш проект?
              </h2>

              <p className="text-xl text-gray-300 mb-8">
                Свяжитесь с нами сегодня и получите бесплатную консультацию
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-purple-900 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                <span>Связаться с нами</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
