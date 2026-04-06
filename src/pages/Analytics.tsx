import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { BarChart3, TrendingUp, Users, Target, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      // محاكاة جلب بيانات تحليلية
      const { data: students } = await supabase.from('students').select('*');
      
      const gradeStats = students?.reduce((acc: any, s: any) => {
        acc[s.grade_level] = (acc[s.grade_level] || 0) + 1;
        return acc;
      }, {});

      const chartData = Object.keys(gradeStats || {}).map(key => ({
        name: key,
        count: gradeStats[key]
      }));

      setData({
        studentsCount: students?.length || 0,
        avgAcademic: Math.round((students?.reduce((acc, s) => acc + s.academic_score, 0) || 0) / (students?.length || 1)),
        avgBehavior: Math.round((students?.reduce((acc, s) => acc + s.behavior_score, 0) || 0) / (students?.length || 1)),
        gradeDistribution: chartData
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) return <Layout><div className="h-[60vh] flex items-center justify-center"><Loader2 className="animate-spin text-primary" size={40} /></div></Layout>;

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">تحليلات الأداء والمؤشرات</h2>
          <p className="text-slate-500 mt-1 text-sm">تحليل إحصائي شامل لمستوى الطلاب وتقدم المدرسة في معايير الاعتماد.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
              <Users size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">إجمالي الطلاب</p>
              <p className="text-2xl font-bold text-slate-900">{data.studentsCount}</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
              <Target size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">متوسط التحصيل</p>
              <p className="text-2xl font-bold text-slate-900">{data.avgAcademic}%</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">متوسط السلوك</p>
              <p className="text-2xl font-bold text-slate-900">{data.avgBehavior}/100</p>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
              <CardTitle className="text-sm font-bold">توزيع الطلاب حسب المراحل</CardTitle>
            </CardHeader>
            <CardContent className="p-6 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.gradeDistribution}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fontWeight: 600 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Bar dataKey="count" fill="#0F172A" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
              <CardTitle className="text-sm font-bold">مؤشر الانضباط والمواظبة</CardTitle>
            </CardHeader>
            <CardContent className="p-6 h-[300px] flex items-center justify-center">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8 border-emerald-500 border-t-slate-100 mb-4">
                  <span className="text-3xl font-black text-slate-900">94%</span>
                </div>
                <p className="text-xs font-bold text-slate-500">نسبة الحضور العام للمدرسة</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Analytics;