import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase, type Member } from '../../lib/supabase';
import { Search, Edit, Trash2, Eye, Download } from 'lucide-react';

export const MembersPage: React.FC = () => {
  const { t } = useLanguage();
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMembers();
  }, []);

  useEffect(() => {
    const filtered = members.filter(
      (member) =>
        member.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.serial_number.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMembers(filtered);
  }, [searchTerm, members]);

  const loadMembers = async () => {
    const { data } = await supabase
      .from('members')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) {
      setMembers(data);
      setFilteredMembers(data);
    }
    setLoading(false);
  };

  const deleteMember = async (id: string) => {
    if (!confirm(t('Delete this member?', 'حذف هذا العضو؟'))) return;

    await supabase.from('members').delete().eq('id', id);
    loadMembers();
  };

  const exportToCSV = () => {
    const headers = ['Serial', 'Name', 'Email', 'Phone', 'Major', 'Status', 'Join Date'];
    const rows = filteredMembers.map((m) => [
      m.serial_number,
      m.full_name,
      m.email,
      m.phone,
      m.major,
      m.status,
      new Date(m.created_at).toLocaleDateString(),
    ]);

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `members-${Date.now()}.csv`;
    a.click();
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
            {t('Members Management', 'إدارة الأعضاء')}
          </h1>

          <button
            onClick={exportToCSV}
            className="px-6 py-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center gap-2 transition-colors"
          >
            <Download className="w-5 h-5" />
            {t('Export CSV', 'تصدير CSV')}
          </button>
        </div>

        <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('Search members...', 'البحث عن الأعضاء...')}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-4 px-4 text-gray-700 dark:text-gray-300 font-semibold">
                    {t('Serial', 'الرقم التسلسلي')}
                  </th>
                  <th className="text-left py-4 px-4 text-gray-700 dark:text-gray-300 font-semibold">
                    {t('Name', 'الاسم')}
                  </th>
                  <th className="text-left py-4 px-4 text-gray-700 dark:text-gray-300 font-semibold">
                    {t('Email', 'البريد')}
                  </th>
                  <th className="text-left py-4 px-4 text-gray-700 dark:text-gray-300 font-semibold">
                    {t('Major', 'التخصص')}
                  </th>
                  <th className="text-left py-4 px-4 text-gray-700 dark:text-gray-300 font-semibold">
                    {t('Status', 'الحالة')}
                  </th>
                  <th className="text-left py-4 px-4 text-gray-700 dark:text-gray-300 font-semibold">
                    {t('Actions', 'الإجراءات')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <motion.tr
                    key={member.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-b border-white/10 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                      {member.serial_number}
                    </td>
                    <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                      {member.full_name}
                    </td>
                    <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                      {member.email}
                    </td>
                    <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                      {member.major}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          member.status === 'active'
                            ? 'bg-green-500/20 text-green-600 dark:text-green-400'
                            : member.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400'
                            : 'bg-red-500/20 text-red-600 dark:text-red-400'
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-600 dark:text-blue-400 rounded-lg transition-colors"
                          title={t('View', 'عرض')}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          className="p-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-lg transition-colors"
                          title={t('Edit', 'تعديل')}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteMember(member.id)}
                          className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                          title={t('Delete', 'حذف')}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              {t('No members found', 'لم يتم العثور على أعضاء')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
