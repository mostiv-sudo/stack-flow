"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, LucideIcon } from "lucide-react";

type InputFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  type?: string;
};

type ContactItemProps = {
  icon: LucideIcon;
  title: string;
  content: string;
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Свяжитесь с нами
            </span>
          </h1>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Готовы начать ваш проект? Напишите нам, и мы ответим в течение 24 часов
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6">Напишите нам</h2>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                <h3 className="text-2xl font-semibold mb-2">Спасибо!</h3>
                <p className="text-gray-400 text-center">
                  Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <InputField label="Ваше имя *" name="name" value={formData.name} onChange={handleChange} />
                <InputField label="Email *" name="email" type="email" value={formData.email} onChange={handleChange} />
                <InputField label="Телефон" name="phone" value={formData.phone} onChange={handleChange} />

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Интересующая услуга
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-lg text-white"
                  >
                    <option value="">Выберите услугу</option>
                    <option value="development">Разработка сайта</option>
                    <option value="design">Веб-дизайн</option>
                    <option value="seo">SEO продвижение</option>
                    <option value="all">Комплексное решение</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Сообщение *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-lg text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold flex items-center justify-center space-x-2"
                >
                  <span>Отправить сообщение</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <div className="space-y-6">
            <ContactItem icon={Mail} title="Email" content="info@stackflow.com" />
            <ContactItem icon={Phone} title="Телефон" content="+7 (999) 123-45-67" />
            <ContactItem icon={MapPin} title="Адрес" content="Москва, ул. Примерная, д. 1" />
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange, type = "text" }: InputFieldProps) {
  return (
    <input
      type={type}
      name={name}
      placeholder={label}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 bg-black/30 border border-purple-500/30 rounded-lg text-white"
    />
  );
}

function ContactItem({ icon: Icon, title, content }: ContactItemProps) {
  return (
    <div className="flex items-center space-x-4 p-4 bg-purple-900/20 rounded-xl">
      <Icon className="w-6 h-6 text-purple-400" />
      <div>
        <p className="text-purple-300">{title}</p>
        <p className="text-gray-300">{content}</p>
      </div>
    </div>
  );
}
