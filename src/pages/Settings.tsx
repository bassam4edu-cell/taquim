import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Settings as SettingsIcon, Save, School, Calendar, ShieldCheck } from 'lucide-react';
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
        <div>
          <h2 className="text-3xl font-bold text-slate-900">إعدادات النظام</h2>
          <p className="text-slate-500 mt-2">تخصيص بيانات المدرسة والمعلومات الأساسية للاعتماد.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-sm rounded-3xl">
              <CardHeader className="border-b border-slate-50">
                <div className="flex items-center gap-2">
                  <School className="text-primary" size={20} />
                  <CardTitle className="text-lg font-bold">بيانات المدرسة</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-right block">اسم المدرسة</Label>
                    <Input 
                      value={schoolInfo.name} 
                      onChange={(e) => setSchoolInfo({...schoolInfo, name: e.target.value})}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-right block">الرقم الوزاري</Label>
                    <Input 
                      value={schoolInfo.code} 
                      onChange={(e) => setSchoolInfo({...schoolInfo, code: e.target.value})}
                      className="rounded-xl"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-right block">العام الدراسي</Label>
                    <Input 
                      value={schoolInfo.year} 
                      onChange={(e) => setSchoolInfo({...schoolInfo, year: e.target.value})}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-right block">مدير المدرسة</Label>
                    <Input 
                      value={schoolInfo.manager} 
                      onChange={(e) => setSchoolInfo({...schoolInfo, manager: e.target.value})}
                      className="rounded-xl"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-3xl">
              <CardHeader className="border-b border-slate-50">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-primary" size={20} />
                  <CardTitle className="text-lg font-bold">إعدادات الأمان</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div>
                    <p className="font-bold text-slate-800">النسخ الاحتياطي التلقائي</p>
                    <p className="text-sm text-slate-500">يتم حفظ نسخة من الشواهد يومياً في السحاب.</p>
                  </div>
                  <Button variant="outline" className="rounded-xl">تفعيل</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-sm rounded-3xl bg-primary text-white p-6">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <School size={48} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{schoolInfo.name}</h3>
                  <p className="text-primary-foreground/70 text-sm">نظام الاعتماد المدرسي v1.0</p>
                </div>
                <Button className="w-full bg-white text-primary hover:bg-slate-100 rounded-xl gap-2" onClick={handleSave}>
                  <Save size={18} />
                  حفظ التغييرات
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;