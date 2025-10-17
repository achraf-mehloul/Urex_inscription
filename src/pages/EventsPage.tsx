import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Calendar } from 'lucide-react';

export const EventsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
            <Calendar className="w-12 h-12 text-white" />
          </div>

          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
            {t('Upcoming Events', 'الفعاليات القادمة')}
          </h1>

          <p className="text-xl text-gray-700 dark:text-gray-300">
            {t('Events coming soon! Stay tuned.', 'الفعاليات قادمة قريباً! ترقبوا.')}
          </p>
        </motion.div>
      </div>
    </div>
  );
};
