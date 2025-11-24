import { motion } from 'framer-motion';
import { 
  Zap, 
  Shield, 
  CreditCard, 
  Globe, 
  BarChart3, 
  Palette,
  Download,
  Headphones
} from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Мгновенные продажи',
    description: 'Загрузи продукт и начни продавать за минуты. Без сложных настроек и ожидания.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Защита контента',
    description: 'Водяные знаки, ограничение скачиваний и защита от несанкционированного распространения.',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: <CreditCard className="w-6 h-6" />,
    title: '95% прибыли — твои',
    description: 'Минимальная комиссия платформы. Получай максимум от каждой продажи.',
    color: 'from-purple-400 to-violet-500',
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Глобальные платежи',
    description: 'Принимай оплату из любой точки мира. Поддержка 100+ валют и методов оплаты.',
    color: 'from-orange-400 to-red-500',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'Подробная аналитика',
    description: 'Отслеживай продажи, источники трафика и поведение покупателей в реальном времени.',
    color: 'from-pink-400 to-rose-500',
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: 'Кастомизация витрины',
    description: 'Создай уникальный бренд с настраиваемыми страницами и собственным доменом.',
    color: 'from-yellow-400 to-amber-500',
  },
  {
    icon: <Download className="w-6 h-6" />,
    title: 'Автодоставка',
    description: 'Автоматическая доставка файлов покупателям сразу после оплаты.',
    color: 'from-teal-400 to-green-500',
  },
  {
    icon: <Headphones className="w-6 h-6" />,
    title: '24/7 Поддержка',
    description: 'Команда экспертов готова помочь в любое время суток.',
    color: 'from-indigo-400 to-blue-500',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Всё, что нужно для{' '}
            <span className="gradient-text">успешных продаж</span>
          </h2>
          <p className="text-lg text-[hsl(var(--text-muted))] max-w-2xl mx-auto">
            Мощные инструменты для креаторов любого уровня. От новичков до профессионалов.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="card h-full group">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-[hsl(var(--text-muted))] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
