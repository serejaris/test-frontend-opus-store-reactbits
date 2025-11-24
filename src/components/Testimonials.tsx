import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Анна Иванова',
    role: 'UI/UX Дизайнер',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    content: 'DigiStore изменил мой подход к продаже дизайнов. За первый месяц я заработала больше, чем на фрилансе за полгода. Интерфейс интуитивно понятный, а поддержка — на высшем уровне!',
    rating: 5,
    earnings: '$15,000+',
  },
  {
    id: 2,
    name: 'Михаил Петров',
    role: 'Разработчик',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    content: 'Лучшая платформа для продажи шаблонов кода. Комиссия минимальная, выплаты моментальные. Уже порекомендовал всем коллегам.',
    rating: 5,
    earnings: '$32,000+',
  },
  {
    id: 3,
    name: 'Елена Сидорова',
    role: 'Создатель курсов',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    content: 'Запустила свой первый курс на DigiStore и была поражена простотой процесса. Аналитика помогает понять аудиторию и улучшать контент.',
    rating: 5,
    earnings: '$47,000+',
  },
  {
    id: 4,
    name: 'Дмитрий Козлов',
    role: 'Музыкальный продюсер',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    content: 'Продаю биты и сэмплы уже год. Защита контента работает отлично, а глобальные платежи позволяют получать клиентов со всего мира.',
    rating: 5,
    earnings: '$23,000+',
  },
  {
    id: 5,
    name: 'Ольга Новикова',
    role: '3D Художник',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    content: 'Наконец-то нашла платформу, где можно продавать 3D модели без головной боли. Интеграция с моим портфолио идеальная.',
    rating: 5,
    earnings: '$19,000+',
  },
  {
    id: 6,
    name: 'Артём Волков',
    role: 'Фотограф',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    content: 'Продаю пресеты и фотографии. Водяные знаки и защита от копирования — именно то, что нужно для цифрового контента.',
    rating: 5,
    earnings: '$28,000+',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 relative">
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
            Истории{' '}
            <span className="gradient-text">успеха</span>
          </h2>
          <p className="text-lg text-[hsl(var(--text-muted))] max-w-2xl mx-auto">
            Узнай, как креаторы по всему миру зарабатывают с DigiStore.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="card h-full flex flex-col">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-[hsl(var(--primary))] opacity-50 mb-4" />

                {/* Content */}
                <p className="text-[hsl(var(--text-muted))] leading-relaxed flex-grow mb-6">
                  "{testimonial.content}"
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center justify-between pt-4 border-t border-[hsl(var(--border))]">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-[hsl(var(--text-muted))]">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[hsl(var(--text-muted))]">Заработок</p>
                    <p className="font-bold gradient-text">{testimonial.earnings}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
