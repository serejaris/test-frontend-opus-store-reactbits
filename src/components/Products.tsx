import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Download, Eye } from 'lucide-react';

const products = [
  {
    id: 1,
    title: 'UI Kit Premium',
    category: 'Дизайн',
    price: '$49',
    rating: 4.9,
    reviews: 234,
    downloads: '12K+',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
    author: 'Alex Design',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    id: 2,
    title: 'React Components Library',
    category: 'Разработка',
    price: '$79',
    rating: 4.8,
    reviews: 156,
    downloads: '8K+',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop',
    author: 'DevMaster',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    title: 'Полный курс Python',
    category: 'Образование',
    price: '$129',
    rating: 4.9,
    reviews: 892,
    downloads: '25K+',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop',
    author: 'CodeAcademy',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    title: 'Lo-Fi Beats Pack',
    category: 'Музыка',
    price: '$29',
    rating: 4.7,
    reviews: 423,
    downloads: '15K+',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    author: 'SoundWave',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    title: 'Notion Templates Bundle',
    category: 'Продуктивность',
    price: '$19',
    rating: 4.8,
    reviews: 567,
    downloads: '20K+',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop',
    author: 'ProductivityPro',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 6,
    title: '3D Icons Collection',
    category: 'Дизайн',
    price: '$39',
    rating: 4.9,
    reviews: 312,
    downloads: '10K+',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop',
    author: '3DArtist',
    gradient: 'from-yellow-500 to-amber-500',
  },
];

const Products = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + visibleCount >= products.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? products.length - visibleCount : prev - 1
    );
  };

  return (
    <section id="products" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background))] via-[hsl(var(--surface))] to-[hsl(var(--background))] opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Популярные{' '}
              <span className="gradient-text">продукты</span>
            </h2>
            <p className="text-lg text-[hsl(var(--text-muted))] max-w-xl">
              Лучшие цифровые продукты от талантливых создателей со всего мира.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <motion.button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[hsl(var(--surface-hover))] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[hsl(var(--surface-hover))] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        {/* Products Slider */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: `-${currentIndex * (100 / visibleCount + 2)}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className="min-w-[calc(33.333%-1rem)] max-w-[calc(33.333%-1rem)] flex-shrink-0 md:min-w-[calc(33.333%-1rem)] sm:min-w-[calc(50%-0.75rem)] max-sm:min-w-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="card group cursor-pointer h-full">
                  {/* Image */}
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-4">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${product.gradient} opacity-0 group-hover:opacity-20 transition-opacity`} />
                    
                    {/* Overlay Actions */}
                    <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.button
                        className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Eye className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Download className="w-5 h-5" />
                      </motion.button>
                    </div>

                    {/* Category Badge */}
                    <span className="absolute top-3 left-3 px-3 py-1 text-xs font-medium rounded-full bg-black/50 backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[hsl(var(--text-muted))]">
                        {product.author}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-sm text-[hsl(var(--text-muted))]">
                          ({product.reviews})
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold line-clamp-1 group-hover:text-[hsl(var(--primary))] transition-colors">
                      {product.title}
                    </h3>

                    <div className="flex items-center justify-between pt-2 border-t border-[hsl(var(--border))]">
                      <span className="text-xl font-bold gradient-text">
                        {product.price}
                      </span>
                      <span className="text-sm text-[hsl(var(--text-muted))] flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        {product.downloads}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.button
            className="btn-secondary px-8 py-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Смотреть все продукты
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
