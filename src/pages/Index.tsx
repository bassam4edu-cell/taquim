import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import AreaCard from '@/components/AreaCard';
import { AREAS } from '@/data/standards';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileCheck, Clock, AlertCircle, Loader2, BarChart3, TrendingUp, CheckCircle2, Calendar, ArrowUpRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Index = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    notStarted: 0
  });
  const [areaProgress, setAreaProgress] = useState<Record<string, number>>({});
  const [chartData, setChartData] = useState<any[]>([]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from('standards').select('code, status');
      if (error) throw error;

      const statusMap = (data || []).reduce((acc, item) => {
        acc[item.code] = item;
        return acc;
      }, {} as Record<string, any>);

      let completed = 0;
      let inProgress = 0;
      const totalStandardsCount = AREAS.reduce((acc, area) => acc + area.standards.length, 0);
      
      const progressMap: Record<string, number> = {};
      const newChartData: any[] = [];

      AREAS.forEach(area => {
        let areaCompleted = 0;
        area.standards.forEach(std => {
          const status = statusMap[std.code]?.status;
          if (status === 'مكتمل') {
            completed++;
            areaCompleted++;
          } else if (status === 'قيد الإنجاز') {
            inProgress++;
          }
        });
        const percentage = Math.round((areaCompleted / area.standards.length) * 100);
        progressMap[area.id] = percentage;
        
        newChartData.push({
          name: area.name,
          percentage: percentage,
        });
      });

      setStats({
        total: totalStandardsCount,
        completed,
        inProgress,
        notStarted: totalStandardsCount - (completed + inProgress)
      });
      setAreaProgress(progressMap);
      setChartData(newChartData);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const statCards = [
    { label: 'إجمالي المعايير', value: stats.total, icon: FileCheck, color: 'text-slate-600', border: 'border-slate-200' },
    { label: 'المعايير المكتملة', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-600', border: 'border-emerald-100' },
    { label: 'قيد الإنجاز', value: stats.inProgress, icon: Clock, color: 'text-blue-600', border: 'border-blue-100' },
    { label: 'لم تبدأ بعد', value: stats.notStarted, icon: AlertCircle, color: 'text-amber-600', border: 'border-amber-100' },
  ];

  const recentActivities = [
    { user: 'أ. محمد العتيبي', action: 'رفع شاهد جديد', target: 'المعيار 1-1-1-1', time: 'منذ ساعتين', type: 'upload' },
    { user: 'النظام', action: 'تحديث تلقائي', target: 'نتائج الطلاب', time: 'منذ 5 ساعات', type: 'system' },
    { user: 'أ. سارة خالد', action: 'تعديل حالة', target: 'المعيار 2-1-1-3', time: 'أمس', type: 'edit' },
  ];

  return (
    <Layout>
      <div className="space-y-10">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">نظرة عامة على الاعتماد</h1>
            <p className="text-sm text-slate-500 mt-1">متابعة حالة التقويم الذاتي والمؤشرات التشغيلية للمدرسة.</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-bold text-slate-600">النظام متصل بقاعدة البيانات</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, i) => (
            <div key={i} className={cn("bg-white p-6 rounded-xl border shadow-sm flex items-center gap-5", stat.border)}>
              <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center bg-slate-50", stat.color)}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <Card className="lg:col-span-2 border-slate-200 shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="text-[#0F172A]" size={18} />
                <CardTitle className="text-sm font-bold">مؤشر الإنجاز حسب مجالات التقويم</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6 h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ right: 30, left: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={140} 
                    tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: any) => [`${value}%`, 'نسبة الإنجاز']}
                  />
                  <Bar dataKey="percentage" radius={[0, 4, 4, 0]} barSize={24}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#0F172A' : '#059669'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Summary Card */}
          <Card className="border-none shadow-lg rounded-xl bg-[#0F172A] text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
            <CardContent className="p-8 relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-8">
                <TrendingUp size={20} className="text-emerald-400" />
                <h3 className="text-sm font-bold uppercase tracking-widest">ملخص الأداء العام</h3>
              </div>
              
              <div className="flex-1 flex flex-col justify-center">
                <p className="text-slate-400 text-xs font-medium">المعدل التراكمي للمدرسة</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-6xl font-black tracking-tighter">
                    {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}
                  </span>
                  <span className="text-2xl font-bold text-emerald-400">%</span>
                </div>
                <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                  بناءً على الشواهد المرفوعة، المدرسة في طريقها لتحقيق الاعتماد الكامل. يرجى استكمال شواهد "نواتج التعلم" لرفع النسبة.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">المجال الرائد</span>
                  <span className="text-xs font-bold text-emerald-400">الإدارة المدرسية</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Grid: Activities & Deadlines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4 flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="text-slate-600" size={18} />
                <CardTitle className="text-sm font-bold">آخر النشاطات</CardTitle>
              </div>
              <button className="text-[10px] font-bold text-emerald-600 hover:underline">عرض السجل الكامل</button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {recentActivities.map((act, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center",
                        act.type === 'upload' ? "bg-emerald-50 text-emerald-600" : 
                        act.type === 'edit' ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-600"
                      )}>
                        <ArrowUpRight size={14} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{act.user} <span className="font-normal text-slate-500">{act.action}</span></p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{act.target}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-medium text-slate-400">{act.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Deadlines */}
          <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-2">
                <Calendar className="text-slate-600" size={18} />
                <CardTitle className="text-sm font-bold">المواعيد النهائية القادمة</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 bg-amber-50 rounded-lg border border-amber-100">
                  <div className="w-10 h-10 bg-white rounded-lg flex flex-col items-center justify-center border border-amber-200 shrink-0">
                    <span className="text-[10px] font-bold text-amber-600 leading-none">MAY</span>
                    <span className="text-sm font-black text-slate-800 leading-none mt-1">15</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-800">تسليم شواهد البيئة المدرسية</p>
                    <p className="text-[10px] text-amber-700 mt-0.5">متبقي 3 أيام فقط</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-lg flex flex-col items-center justify-center border border-slate-200 shrink-0">
                    <span className="text-[10px] font-bold text-slate-400 leading-none">JUN</span>
                    <span className="text-sm font-black text-slate-800 leading-none mt-1">02</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-800">زيارة المقيم الخارجي</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">الموعد المبدئي للزيارة الميدانية</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Areas Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">مجالات التقويم الأربعة</h3>
            <div className="h-[1px] flex-1 mx-6 bg-slate-200 hidden md:block"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {AREAS.map((area) => (
              <AreaCard 
                key={area.id}
                id={area.id}
                name={area.name}
                icon={area.icon}
                color={area.color}
                progress={areaProgress[area.id] || 0}
                standardsCount={area.standards.length}
              />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;