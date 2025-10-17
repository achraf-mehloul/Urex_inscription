import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Upload, Loader, Check, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import QRCode from 'qrcode';
import Tesseract from 'tesseract.js';

export const JoinPage: React.FC = () => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [branches, setBranches] = useState<any[]>([]);
  const [skillInput, setSkillInput] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    birthDate: '',
    birthPlace: '',
    universityId: '',
    email: '',
    phone: '',
    major: '',
    branchId: '',
    skills: [] as string[],
    joinReason: '',
    cardImage: null as File | null,
  });

  React.useEffect(() => {
    loadBranches();
  }, []);

  const loadBranches = async () => {
    const { data } = await supabase.from('branches').select('*').order('name_en');
    if (data) setBranches(data);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormData({ ...formData, cardImage: file });
    setOcrLoading(true);
    setError('');

    try {
      const result = await Tesseract.recognize(file, 'eng+ara', {
        logger: (m) => console.log(m),
      });

      const text = result.data.text;
      console.log('OCR Result:', text);

      const nameMatch = text.match(/(?:name|الاسم)[:\s]+([^\n]+)/i);
      const dateMatch = text.match(/\d{2}[-/]\d{2}[-/]\d{4}/);
      const idMatch = text.match(/(?:id|الرقم)[:\s]+(\d+)/i);

      if (nameMatch) {
        setFormData((prev) => ({ ...prev, fullName: nameMatch[1].trim() }));
      }
      if (dateMatch) {
        const [day, month, year] = dateMatch[0].split(/[-/]/);
        setFormData((prev) => ({ ...prev, birthDate: `${year}-${month}-${day}` }));
      }
      if (idMatch) {
        setFormData((prev) => ({ ...prev, universityId: idMatch[1].trim() }));
      }
    } catch (err) {
      console.error('OCR Error:', err);
      setError(t('Failed to read card. Please fill manually.', 'فشل قراءة البطاقة. يرجى التعبئة يدوياً.'));
    } finally {
      setOcrLoading(false);
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()],
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skill),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const qrData = `${window.location.origin}/member/${Date.now()}`;
      const qrCodeDataUrl = await QRCode.toDataURL(qrData);

      const { data, error: insertError } = await supabase
        .from('members')
        .insert({
          full_name: formData.fullName,
          birth_date: formData.birthDate,
          birth_place: formData.birthPlace,
          university_id: formData.universityId || null,
          email: formData.email,
          phone: formData.phone,
          major: formData.major,
          branch_id: formData.branchId,
          skills: formData.skills,
          join_reason: formData.joinReason,
          qr_code: qrCodeDataUrl,
          serial_number: '',
          status: 'active',
        })
        .select()
        .single();

      if (insertError) throw insertError;

      await supabase.from('notifications').insert({
        title_en: 'New Member Registration',
        title_ar: 'تسجيل عضو جديد',
        message_en: `${formData.fullName} has registered to join the club.`,
        message_ar: `قام ${formData.fullName} بالتسجيل للانضمام إلى النادي.`,
        type: 'success',
      });

      setSuccess(true);
    } catch (err: any) {
      setError(err.message || t('Registration failed', 'فشل التسجيل'));
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.6 }}
            className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center"
          >
            <Check className="w-16 h-16 text-white" />
          </motion.div>

          <h2 className="text-4xl font-bold mb-4 text-gray-800 dark:text-white">
            {t('Welcome to REX Club!', 'مرحباً بك في نادي ريكس!')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            {t(
              'Your registration was successful. Check your email for your membership card.',
              'تم التسجيل بنجاح. تحقق من بريدك الإلكتروني للحصول على بطاقة العضوية.'
            )}
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
            <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              {t('Join REX Club', 'انضم إلى نادي ريكس')}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  {t('Upload Student Card', 'رفع بطاقة الطالب')}
                </label>
                <label className="relative flex items-center justify-center w-full h-32 border-2 border-dashed border-blue-500/50 rounded-xl hover:border-blue-500 transition-colors cursor-pointer bg-white/5">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  {ocrLoading ? (
                    <Loader className="w-8 h-8 animate-spin text-blue-500" />
                  ) : (
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {t('Click to upload', 'اضغط للرفع')}
                      </span>
                    </div>
                  )}
                </label>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    {t('Full Name', 'الاسم الكامل')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    {t('Birth Date', 'تاريخ الميلاد')} *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.birthDate}
                    onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    {t('Birth Place', 'مكان الميلاد')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.birthPlace}
                    onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    {t('University ID', 'الرقم الجامعي')}
                  </label>
                  <input
                    type="text"
                    value={formData.universityId}
                    onChange={(e) => setFormData({ ...formData, universityId: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    {t('Email', 'البريد الإلكتروني')} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    {t('Phone', 'رقم الهاتف')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    {t('Major', 'التخصص')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.major}
                    onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    {t('Branch', 'الفرع')} *
                  </label>
                  <select
                    required
                    value={formData.branchId}
                    onChange={(e) => setFormData({ ...formData, branchId: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  >
                    <option value="">{t('Select Branch', 'اختر الفرع')}</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name_en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  {t('Skills', 'المهارات')}
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    placeholder={t('Add a skill', 'أضف مهارة')}
                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
                  >
                    {t('Add', 'إضافة')}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-lg text-sm flex items-center gap-2"
                    >
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)}>
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  {t('Why do you want to join?', 'لماذا تريد الانضمام؟')} *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.joinReason}
                  onChange={(e) => setFormData({ ...formData, joinReason: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-blue-500 text-gray-800 dark:text-white resize-none"
                />
              </div>

              {error && (
                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  t('Submit Registration', 'إرسال التسجيل')
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
