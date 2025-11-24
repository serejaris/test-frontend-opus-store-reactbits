import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import LaserFlow from './LaserFlow';

const benefits = [
  'Бесплатная регистрация',
  'Без скрытых комиссий',
  'Мгновенные выплаты',
  'Круглосуточная поддержка',
];

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary))] via-[hsl(var(--secondary))] to-[hsl(var(--accent))] opacity-20" />
          <div className="absolute inset-0 bg-[hsl(var(--surface))]" />
          
          {/* Laser Flow in CTA */}
          <LaserFlow 
            lineColor="rgba(74, 222, 128, 0.3)"
            lineCount={12}
            speed={0.3}
          />

          {/* Content */}
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side */}
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
                >
                  Готов начать{' '}
                  <span className="gradient-text">зарабатывать?</span>
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-lg text-[hsl(var(--text-muted))] mb-8"
                >
                  Присоединяйся к тысячам креаторов, которые уже продают свои 
                  цифровые продукты на DigiStore. Создай аккаунт за 2 минуты.
                </motion.p>

                {/* Benefits */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="grid grid-cols-2 gap-4"
                >
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-[hsl(var(--primary))]" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Right Side - Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-xl font-semibold mb-6">Создать аккаунт</h3>
                
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm text-[hsl(var(--text-muted))] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--background))] border border-[hsl(var(--border))] focus:border-[hsl(var(--primary))] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-[hsl(var(--text-muted))] mb-2">
                      Пароль
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--background))] border border-[hsl(var(--border))] focus:border-[hsl(var(--primary))] focus:outline-none transition-colors"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2 py-4"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Начать бесплатно
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>

                  <p className="text-xs text-center text-[hsl(var(--text-muted))]">
                    Регистрируясь, вы соглашаетесь с{' '}
                    <a href="#" className="text-[hsl(var(--primary))] hover:underline">
                      условиями использования
                    </a>{' '}
                    и{' '}
                    <a href="#" className="text-[hsl(var(--primary))] hover:underline">
                      политикой конфиденциальности
                    </a>
                  </p>
                </form>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
