import { motion } from 'framer-motion';
import { Zap, Send, Twitter, Github, Youtube, Instagram } from 'lucide-react';

const footerLinks = {
  product: {
    title: 'Продукт',
    links: [
      { name: 'Возможности', href: '#features' },
      { name: 'Цены', href: '#pricing' },
      { name: 'Интеграции', href: '#' },
      { name: 'API', href: '#' },
    ],
  },
  resources: {
    title: 'Ресурсы',
    links: [
      { name: 'Документация', href: '#' },
      { name: 'Блог', href: '#' },
      { name: 'Гайды', href: '#' },
      { name: 'FAQ', href: '#' },
    ],
  },
  company: {
    title: 'Компания',
    links: [
      { name: 'О нас', href: '#' },
      { name: 'Карьера', href: '#' },
      { name: 'Контакты', href: '#' },
      { name: 'Партнёры', href: '#' },
    ],
  },
  legal: {
    title: 'Правовая информация',
    links: [
      { name: 'Политика конфиденциальности', href: '#' },
      { name: 'Условия использования', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Лицензии', href: '#' },
    ],
  },
};

const socialLinks = [
  { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
  { icon: <Github className="w-5 h-5" />, href: '#', label: 'GitHub' },
  { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'YouTube' },
  { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
];

const Footer = () => {
  return (
    <footer className="bg-[hsl(var(--surface))] border-t border-[hsl(var(--border))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              className="flex items-center gap-2 text-xl font-bold mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(139,92%,63%)] to-[hsl(270,95%,75%)] flex items-center justify-center">
                <Zap className="w-5 h-5 text-black" />
              </div>
              <span className="gradient-text">DigiStore</span>
            </motion.a>

            <p className="text-[hsl(var(--text-muted))] mb-6 max-w-xs">
              Маркетплейс цифровых продуктов нового поколения. 
              Продавай то, что создаёшь.
            </p>

            {/* Newsletter */}
            <div className="space-y-3">
              <p className="font-medium">Подписка на рассылку</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2 rounded-lg bg-[hsl(var(--background))] border border-[hsl(var(--border))] focus:border-[hsl(var(--primary))] focus:outline-none transition-colors text-sm"
                />
                <motion.button
                  className="btn-primary px-4 py-2 flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
              <p className="text-xs text-[hsl(var(--text-muted))]">
                Получай новости и обновления первым
              </p>
            </div>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-[hsl(var(--text-muted))] hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-[hsl(var(--border))] pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-[hsl(var(--text-muted))]">
              © 2024 DigiStore. Все права защищены.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-[hsl(var(--text-muted))] hover:text-white hover:bg-[hsl(var(--surface-hover))] transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
