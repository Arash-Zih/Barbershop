import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PageLayout from './PageLayout';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X, ChevronLeft, ChevronRight, ThumbsUp, Star } from 'lucide-react';
import { Badge } from './ui/badge';

interface GalleryItem {
  id: number;
  imageUrl: string;
  title: string;
  barber: string;
  style: string;
  likes: number;
  rating: number;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1687422808328-11cf750a5051?w=800',
    title: 'Classic Fade',
    barber: 'John Martinez',
    style: 'Fade',
    likes: 234,
    rating: 5,
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1630827020718-3433092696e7?w=800',
    title: 'Modern Textured Cut',
    barber: 'Marcus Chen',
    style: 'Modern',
    likes: 189,
    rating: 5,
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800',
    title: 'Skin Fade & Beard',
    barber: 'David Williams',
    style: 'Combo',
    likes: 312,
    rating: 5,
  },
  {
    id: 4,
    imageUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800',
    title: 'Pompadour Style',
    barber: 'Alex Rodriguez',
    style: 'Classic',
    likes: 267,
    rating: 5,
  },
  {
    id: 5,
    imageUrl: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800',
    title: 'Low Fade Taper',
    barber: 'John Martinez',
    style: 'Fade',
    likes: 198,
    rating: 5,
  },
  {
    id: 6,
    imageUrl: 'https://images.unsplash.com/photo-1599351431613-ca36c909ed04?w=800',
    title: 'Beard Sculpting',
    barber: 'David Williams',
    style: 'Beard',
    likes: 421,
    rating: 5,
  },
  {
    id: 7,
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800',
    title: 'Textured Crop',
    barber: 'Marcus Chen',
    style: 'Modern',
    likes: 156,
    rating: 5,
  },
  {
    id: 8,
    imageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800',
    title: 'Executive Cut',
    barber: 'Alex Rodriguez',
    style: 'Classic',
    likes: 289,
    rating: 5,
  },
];

const categories = ['All', 'Fade', 'Modern', 'Classic', 'Beard', 'Combo'];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.style === selectedCategory);

  const handlePrevious = () => {
    if (!selectedImage) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    const previousIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    setSelectedImage(filteredItems[previousIndex]);
  };

  const handleNext = () => {
    if (!selectedImage) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id);
    const nextIndex = currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(filteredItems[nextIndex]);
  };

  return (
    <PageLayout title="Client Gallery" icon="🪞">
      {/* Category Filter */}
      <motion.div
        className="flex flex-wrap gap-3 mb-8 justify-center"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black'
                : 'bg-zinc-900/60 text-amber-500 border border-amber-500/30 hover:border-amber-500'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </motion.button>
        ))}
      </motion.div>

      {/* Gallery Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.05 }}
              className="group relative cursor-pointer rounded-xl overflow-hidden aspect-square"
              onClick={() => setSelectedImage(item)}
              whileHover={{ y: -8 }}
            >
              {/* Image */}
              <ImageWithFallback
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              {/* Info Overlay */}
              <motion.div
                className="absolute inset-0 p-4 flex flex-col justify-end"
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-amber-500 mb-1">{item.title}</h3>
                <p className="text-white text-sm mb-2">{item.barber}</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="w-4 h-4 text-amber-500" />
                    <span className="text-white text-sm">{item.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Glow Effect on Hover */}
              <motion.div
                className="absolute inset-0 border-2 border-amber-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  boxShadow: '0 0 30px rgba(218, 165, 32, 0.5)',
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-6 right-6 text-white hover:text-amber-500 transition-colors z-10"
              onClick={() => setSelectedImage(null)}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-8 h-8" />
            </motion.button>

            {/* Previous Button */}
            <motion.button
              className="absolute left-6 text-white hover:text-amber-500 transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-12 h-12" />
            </motion.button>

            {/* Next Button */}
            <motion.button
              className="absolute right-6 text-white hover:text-amber-500 transition-colors z-10"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-12 h-12" />
            </motion.button>

            {/* Image Container */}
            <motion.div
              className="relative max-w-5xl max-h-[85vh] w-full"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative rounded-xl overflow-hidden">
                <ImageWithFallback
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
                
                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-amber-500 mb-2">{selectedImage.title}</h2>
                      <p className="text-white mb-3">by {selectedImage.barber}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <ThumbsUp className="w-5 h-5 text-amber-500" />
                          <span className="text-white">{selectedImage.likes} likes</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(selectedImage.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-amber-500 text-black hover:bg-amber-600">
                      {selectedImage.style}
                    </Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
