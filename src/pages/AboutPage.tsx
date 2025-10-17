import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Target, Heart, Lightbulb } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Target,
      title: t('Our Mission', 'مهمتنا'),
      description: t(
        'To empower students with knowledge, skills, and opportunities to excel in their careers.',
        'تمكين الطلاب بالمعرفة والمهارات والفرص للتميز في حياتهم المهنية.'
      ),
    },
    {
      icon: Heart,
      title: t('Our Values', 'قيمنا'),
      description: t(
        'Excellence, innovation, collaboration, and continuous learning drive everything we do.',
        'التميز والابتكار والتعاون والتعلم المستمر يدفع كل ما نقوم به.'
      ),
    },
    {
      icon: Lightbulb,
      title: t('Our Vision', 'رؤيتنا'),
      description: t(
        'To be the leading university club that shapes future leaders and innovators.',
        'أن نكون النادي الجامعي الرائد الذي يشكل القادة والمبتكرين المستقبليين.'
      ),
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
            {t('About REX Club', 'عن نادي ريكس')}
          </h1>

          <p className="text-xl text-gray-700 dark:text-gray-300 mb-12 text-center max-w-2xl mx-auto">
            {t(
              'REX Club is a student-led organization dedicated to fostering innovation, collaboration, and professional development.',
              'نادي ريكس هو منظمة طلابية مكرسة لتعزيز الابتكار والتعاون والتطوير المهني.'
            )}
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
