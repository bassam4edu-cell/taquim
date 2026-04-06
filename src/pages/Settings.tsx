import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Settings as SettingsIcon, Save, School, Calendar, ShieldCheck, Database, BellRing } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const Settings = () => {
  const [schoolInfo, setSchoolInfo] = useState({
    name: 'المدرسة النموذجية الأهلية',
    year: '1445-1446 هـ',
    manager: 'أ. محمد العتيبي',
    code: '123456'
  });

  const handleSave = () => {
    showSuccess('تم حفظ الإعدادات بنجاح');
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">إعدادات النظام</h2>
            <p className="text-slate-500 mt-1 text-sm">تخصيص بيانات المدرسة والمعلومات الأساسية للاعتماد.</p>
          </div>
          <Button className="bg-[#0F172A] hover:bg-[#1E293B] gap-2 text-xs font-bold h-10 rounded-lg" onClick={handleSave}>
            <Save size={16} />
            حفظ كافة التغييرات
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
                <div className="flex items-center gap-2">
                  <School className="text-primary" size={18} />
                  <CardTitle className="text-sm font-bold">بيانات المنشأة التعليمية</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-right block text-xs font-bold text-slate-700">اسم المدرسة الرسمي</Label>
                    <Input 
                      value={schoolInfo.name} 
                      onChange={(e) => setSchoolInfo({...schoolInfo, name: e.target.value})}
                      className="rounded-lg border-slate-200 h-11 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-right block text-xs font-bold text-slate-700">الرقم الوزاري (كود المدرسة)</Label>
                    <Input 
                      value={schoolInfo.code} 
                      onChange={(e) => setSchoolInfo({...schoolInfo, code: e.target.value})}
                      className="rounded-lg border-slate-200 h-11 text-sm font-mono"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-right block text-xs font-bold text-slate-700">العام الدراسي الحالي</Label>
                    <Input 
                      value={schoolInfo.year} 
                      onChange={(e) => setSchoolInfo({...schoolInfo, year: e.target.value})}
                      className="rounded-lg border-slate-200 h-11 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-right block text-xs font-bold text-slate-700">اسم مدير المدرسة</Label>
                    <Input 
                      value={schoolInfo.manager} 
                      onChange={(e) => setSchoolInfo({...schoolInfo, manager: e.target.value})}
                      className="rounded-lg border-slate-200 h-11 text-sm"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-primary" size={18} />
                  <CardTitle className="text-sm font-bold">تفضيلات النظام والأمان</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-slate-200 text-slate-600">
                      <Database size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">النسخ الاحتياطي السحابي</p>
                      <p className="text-[11px] text-slate-500">تأمين الشواهد والملفات المرفوعة بشكل دوري.</p>
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-lg text-[11px] font-bold h-9 border-slate-200">تفعيل الآن</Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-slate-200 text-slate-600">
                      <BellRing size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">تنبيهات المواعيد النهائية</p>
                      <p className="text-[11px] text-slate-500">إرسال إشعارات عند اقتراب موعد تسليم المعايير.</p>
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-lg text-[11px] font-bold h-9 border-slate-200">إدارة التنبيهات</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-lg rounded-xl bg-[#0F172A] text-white p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
              <div className="text-center space-y-6 relative z-10">
                <div className="w-20 h-20 bg-white/10 rounded-xl flex items-center justify-center mx-auto border border-white/10 shadow-inner">
                  <School size={40} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{schoolInfo.name}</h3>
                  <p className="text-slate-400 text-[11px] mt-1 uppercase tracking-widest">نظام الاعتماد المدرسي v2.0</p>
                </div>
                <div className="pt-6 border-t border-white/10">
                  <div className="flex justify-between text-[11px] mb-2">
                    <span className="text-slate-400">حالة الترخيص</span>
                    <span className="text-emerald-400 font-bold">نشط</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">تاريخ الانتهاء</span>
                    <span className="text-white font-bold">1446/12/30 هـ</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;