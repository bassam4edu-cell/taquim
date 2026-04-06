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
    { label: 'إجمالي المعايير', value: stats.total, icon: FileCheck, color: 'text-[#3B82F6]', bg: 'bg-[#DBEAFE]' },
    { label: 'المعايير المكتملة', value: stats.completed, icon: CheckCircle2, color: 'text-[#10B981]', bg: 'bg-[#D1FAE5]' },
    { label: 'قيد الإنجاز', value: stats.inProgress, icon: Clock, color: 'text-[#F59E0B]', bg: 'bg-[#FEF3C7]' },
    { label: 'لم تبدأ بعد', value: stats.notStarted, icon: AlertCircle, color: 'text-[#F43F5E]', bg: 'bg-[#FFE4E6]' },
  ];

  return (
    <Layout>
      <div className="space-y-10">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-[#1E293B]">لوحة التحكم الرئيسية</h1>
            <p className="text-sm text-[#64748B] mt-1 font-medium">متابعة حالة التقويم الذاتي والمؤشرات التشغيلية للمدرسة.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-[#0F172A] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all">
              تصدير التقرير العام
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5 group hover:border-slate-200 transition-all">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", stat.bg, stat.color)}>
                <stat.icon size={28} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-1">{stat.label}</p>
                <p className="text-3xl font-black text-[#1E293B]">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <Card className="lg:col-span-2 border-slate-100 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-white border-b border-slate-50 px-8 py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                    <BarChart3 size={18} />
                  </div>
                  <CardTitle className="text-base font-bold text-[#1E293B]">مؤشر الإنجاز حسب مجالات التقويم</CardTitle>
                </div>
                <Badge variant="outline" className="bg-slate-50 text-slate-500 border-slate-200">تحديث فوري</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8 h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ right: 30, left: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={140} 
                    tick={{ fontSize: 12, fontWeight: 700, fill: '#1E293B' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: any) => [`${value}%`, 'نسبة الإنجاز']}
                  />
                  <Bar dataKey="percentage" radius={[0, 6, 6, 0]} barSize={28}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#0F172A' : '#3B82F6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Summary Card */}
          <Card className="border-none shadow-xl rounded-2xl bg-[#0F172A] text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-500/10 rounded-full -ml-20 -mb-20 blur-3xl"></div>
            
            <CardContent className="p-10 relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <TrendingUp size={20} className="text-emerald-400" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-300">ملخص الأداء العام</h3>
              </div>
              
              <div className="flex-1 flex flex-col justify-center">
                <p className="text-slate-400 text-xs font-bold mb-2">المعدل التراكمي للمدرسة</p>
                <div className="flex items-baseline gap-3">
                  <span className="text-7xl font-black tracking-tighter text-white">
                    {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}
                  </span>
                  <span className="text-3xl font-bold text-emerald-400">%</span>
                </div>
                
                <div className="mt-8 space-y-4">
                  <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 transition-all duration-1000" 
                      style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    بناءً على الشواهد المرفوعة، المدرسة في طريقها لتحقيق الاعتماد الكامل. يرجى استكمال شواهد "نواتج التعلم" لرفع النسبة.
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">المجال الأكثر إنجازاً</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">الإدارة المدرسية</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Areas Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 bg-[#0F172A] rounded-full"></div>
              <h3 className="text-xl font-bold text-[#1E293B]">مجالات التقويم الأربعة</h3>
            </div>
            <div className="h-[1px] flex-1 mx-8 bg-slate-200 hidden md:block"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {AREAS.map((area) => (
              <AreaCard 
                key={area.id}
                id={area.id}
                name={area.name}
                icon={area.icon}
                color={area.id === '3' ? '#8B5CF6' : area.id === '1' ? '#3B82F6' : area.color}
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