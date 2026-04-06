import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { School, Lock, User, Loader2, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { showError, showSuccess } from '@/utils/toast';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      
      showSuccess('تم تسجيل الدخول بنجاح');
      navigate('/');
    } catch (error: any) {
      showError('خطأ في الدخول: ' + (error.message === 'Invalid login credentials' ? 'بيانات الاعتماد غير صحيحة' : error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans" dir="rtl">
      <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Left Side - Branding (Visible on Large Screens) */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-[#0F172A] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
                <School size={28} className="text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">نظام الاعتماد المدرسي</span>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-4xl font-black leading-tight">نحو بيئة تعليمية <br/><span className="text-emerald-400">بمعايير عالمية.</span></h1>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                منصة متكاملة لإدارة عمليات التقويم الذاتي، توثيق الشواهد، وتحليل نواتج التعلم بدقة واحترافية.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-12 border-t border-white/10">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3 space-x-reverse">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0F172A] bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                    {i}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 font-medium">انضم إلينا أكثر من 500 مدرسة رائدة في المملكة.</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="p-8 lg:p-16 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
              <div className="w-10 h-10 bg-[#0F172A] rounded-lg flex items-center justify-center">
                <School size={22} className="text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">الاعتماد المدرسي</span>
            </div>

            <div className="mb-10 text-center lg:text-right">
              <h2 className="text-2xl font-bold text-slate-900">تسجيل الدخول</h2>
              <p className="text-slate-500 mt-2 text-sm">مرحباً بك مجدداً، يرجى إدخال بياناتك للوصول للنظام.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-slate-700 mr-1">البريد الإلكتروني</Label>
                <div className="relative">
                  <Input 
                    type="email" 
                    placeholder="admin@school.edu.sa" 
                    className="rounded-xl border-slate-200 h-12 pr-10 text-sm focus:ring-emerald-500/20"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <Label className="text-xs font-bold text-slate-700">كلمة المرور</Label>
                  <button type="button" className="text-[10px] font-bold text-emerald-600 hover:underline">نسيت كلمة المرور؟</button>
                </div>
                <div className="relative">
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    className="rounded-xl border-slate-200 h-12 pr-10 text-sm focus:ring-emerald-500/20"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-sm font-bold shadow-lg shadow-slate-900/10"
                disabled={loading}
              >
                {loading ? <Loader2 className="animate-spin ml-2" size={18} /> : null}
                دخول للنظام
              </Button>
            </form>

            <div className="mt-10 pt-8 border-t border-slate-100 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span className="text-[10px] font-bold text-emerald-700">نظام محمي ومشفر بالكامل</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;