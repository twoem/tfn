import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { motion } from 'framer-motion';
import DOMPurify from 'dompurify';
import { Calendar, ArrowRight, PlayCircle, Share2 } from 'lucide-react';

interface NewsItem {
  _id: string;
  title: string;
  richTextContent: string;
  mediaType: 'image' | 'video' | 'none';
  mediaUrl: string;
  createdAt: string;
}

const News = () => {
  const { data: newsItems, isLoading } = useQuery<NewsItem[]>({
    queryKey: ['news'],
    queryFn: async () => {
      const response = await axios.get('/api/news');
      return response.data;
    },
  });

  const renderMedia = (item: NewsItem) => {
    if (item.mediaType === 'image' && item.mediaUrl) {
      return (
        <div className="relative h-64 overflow-hidden">
          <img src={item.mediaUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
        </div>
      );
    }
    if (item.mediaType === 'video' && item.mediaUrl) {
      return (
        <div className="aspect-video bg-black relative group/vid">
           <iframe
            src={item.mediaUrl}
            title={item.title}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gray-900 text-white py-20">
         <div className="section-tight text-center">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-4"
            >
              The Signal
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black tracking-tight"
            >
              Latest News <span className="text-gray-500">&</span> Updates.
            </motion.h1>
         </div>
      </div>

      <div className="section-tight -mt-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3].map(i => <div key={i} className="h-96 bg-white rounded-3xl animate-pulse shadow-sm"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems?.map((item, index) => (
              <motion.article
                key={item._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500"
              >
                {renderMedia(item)}
                <div className="p-8 flex-grow space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary bg-primary/5 px-3 py-1 rounded-full">
                      <Calendar size={12} />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </div>
                    <button className="text-gray-400 hover:text-primary transition-colors">
                      <Share2 size={16} />
                    </button>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 leading-tight group-hover:text-primary transition-colors">{item.title}</h3>
                  <div
                    className="text-gray-500 line-clamp-3 text-sm font-medium leading-relaxed prose prose-sm max-w-none prose-p:my-0"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.richTextContent) }}
                  />
                </div>
                <div className="p-8 pt-0 mt-auto">
                  <button className="flex items-center gap-2 text-sm font-black text-gray-900 group-hover:gap-4 transition-all">
                    Full Article <ArrowRight size={18} className="text-primary" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
        {newsItems?.length === 0 && !isLoading && (
          <div className="text-center py-32 bg-white rounded-[3rem] shadow-inner border border-gray-100">
             <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <PlayCircle className="text-gray-200" size={40} />
             </div>
             <p className="text-gray-400 font-black uppercase tracking-widest">No articles published yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default News;
