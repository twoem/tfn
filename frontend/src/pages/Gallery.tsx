import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';

interface GalleryItem {
  _id: string;
  imageUrl: string;
  description: string;
}

const Gallery = () => {
  const { data: items, isLoading } = useQuery<GalleryItem[]>({
    queryKey: ['gallery'],
    queryFn: async () => {
      const response = await axios.get('/api/gallery');
      return response.data;
    },
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="section-tight pt-16 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-100 pb-12 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-sm font-black text-primary uppercase tracking-[0.3em] mb-4">Portfolio</h2>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none">
              Precision <br />
              <span className="text-gray-400 font-medium">Installation.</span>
            </h1>
          </div>
          <p className="text-gray-500 font-medium max-w-sm">
            Showcasing our commitment to clean, high-performance fibre architecture across South Africa.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="aspect-square bg-gray-100 animate-pulse rounded-2xl"></div>
             ))}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {items?.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index % 3 * 0.1 }}
                className="relative group overflow-hidden rounded-[2rem] border border-gray-100 break-inside-avoid shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <img
                  src={item.imageUrl}
                  alt={item.description}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white text-lg font-bold leading-tight mb-2">{item.description}</p>
                    <div className="flex items-center gap-2 text-blue-300 text-xs font-black uppercase tracking-widest">
                       <Maximize2 size={14} /> Full View
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            {(!items || items.length === 0) && (
               <div className="text-center py-20 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200 w-full col-span-full">
                  <p className="text-gray-400 font-bold uppercase tracking-widest">The gallery is being curated.</p>
               </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
