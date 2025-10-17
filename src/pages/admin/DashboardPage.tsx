import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { Users, Layers, UserPlus, TrendingUp, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const { t } = useLanguage();
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalMembers: 0,
    activeBranches: 0,
    newThisMonth: 0,
    pendingMembers: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const { data: members } = await supabase.from('members').select('*');
    const { data: branches } = await supabase.from('branches').select('*');

    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const newThisMonth =
      members?.filter((m) => new Date(m.created_at) >= firstDayOfMonth).length || 0;
    const pendingMembers = members?.filter((m) => m.status === 'pending').length || 0;

    setStats({
      totalMembers: members?.length || 0,
      activeBranches: branches?.length || 0,
      newThisMonth,
      pendingMembers,
    });
  };

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const statCards = [
    {
      icon: Users,
      label: t('Total Members', 'إجمالي الأعضاء'),
      value: stats.totalMembers,
      color: 'from-blue-500 to-cyan-500',
      link: '/admin/members',
    },
    {
      icon: Layers,
      label: t('Active Branches', 'الفروع النشطة'),
      value: stats.activeBranches,
      color: 'from-emerald-500 to-teal-500',
      link: '/admin/branches',
    },
    {
      icon: UserPlus,
      label: t('New This Month', 'جدد هذا الشهر'),
      value: stats.newThisMonth,
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: TrendingUp,
      label: t('Pending', 'قيد الانتظار'),
      value: stats.pendingMembers,
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              {t('Dashboard', 'لوحة التحكم')}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {t('Welcome back', 'مرحباً بعودتك')}, {admin?.full_name}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {t('Logout', 'تسجيل الخروج')}
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link
                to={card.link || '#'}
                className={`block ${!card.link && 'pointer-events-none'}`}
              >
                <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <card.icon className="w-7 h-7 text-white" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                    {card.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-800 dark:text-white">
                    {card.value}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
              {t('Quick Actions', 'إجراءات سريعة')}
            </h2>
            <div className="space-y-3">
              <Link
                to="/admin/members"
                className="block px-6 py-4 bg-blue-500/20 hover:bg-blue-500/30 text-blue-600 dark:text-blue-400 rounded-xl transition-colors"
              >
                {t('Manage Members', 'إدارة الأعضاء')}
              </Link>
              <Link
                to="/admin/branches"
                className="block px-6 py-4 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-xl transition-colors"
              >
                {t('Manage Branches', 'إدارة الفروع')}
              </Link>
              <Link
                to="/admin/notifications"
                className="block px-6 py-4 bg-purple-500/20 hover:bg-purple-500/30 text-purple-600 dark:text-purple-400 rounded-xl transition-colors"
              >
                {t('Notifications', 'الإشعارات')}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
              {t('System Info', 'معلومات النظام')}
            </h2>
            <div className="space-y-3 text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>{t('Role', 'الدور')}:</span>
                <span className="font-semibold text-gray-800 dark:text-white">
                  {admin?.role}
                </span>
              </div>
              <div className="flex justify-between">
                <span>{t('Status', 'الحالة')}:</span>
                <span className="font-semibold text-green-600 dark:text-green-400">
                  {t('Active', 'نشط')}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
