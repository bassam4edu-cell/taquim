import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import AreaCard from '@/components/AreaCard';
import { AREAS } from '@/data/standards';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileCheck, Clock, AlertCircle, Loader2, BarChart3, TrendingUp } from 'lucide-react';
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
        acc[item.code] = item.status;
        return acc;
      }, {} as Record<string, string>);

      let completed = 0;
      let inProgress = 0;
      const totalStandardsCount = AREAS.reduce((acc, area) => acc + area.standards.length, 0);
      
      const progressMap: Record<string, number> = {};
      const newChartData: any[] = [];

      AREAS.forEach(area => {
        let areaCompleted = 0;
        area.standards.forEach(std => {
          const status = statusMap[std.code];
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
          color: area.color.replace('bg-', '') // تحويل كلاس الخلفية إلى لون نصي تقريبي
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
    { label: 'إجمالي المعايير', value: stats.total, icon: FileCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'مكتملة', value: stats.completed, icon: FileCheck, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'قيد الإنجاز', value: stats.inProgress, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'لم تبدأ', value: stats.notStarted, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">نظام التقويم والاعتماد المدرسي</h2>
            <p className="text-slate-500 mt-2 text-lg">مرحباً بك في لوحة التحكم الخاصة بالتقويم الذاتي للمدرسة.</p>
          </div>
          {loading && <Loader2 className="animate-spin text-primary mb-2" size={24} />}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm rounded-3xl overflow-hidden">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={cn("p-4 rounded-2xl", stat.bg)}>
                  <stat.icon className={stat.color} size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl p-6">
            <CardHeader className="px-0 pt-0">
              <div className="flex items-center gap-2">
                <BarChart3 className="text-primary" size={20} />
                <CardTitle className="text-lg font-bold">تحليل الإنجاز حسب المجال</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-0 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ right: 30, left: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={120} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: any) => [`${value}%`, 'نسبة الإنجاز']}
                  />
                  <Bar dataKey="percentage" radius={[0, 10, 10, 0]} barSize={30}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.name === 'الإدارة (القيادة) المدرسية' ? '#3b82f6' : entry.name === 'التعليم والتعلم' ? '#22c55e' : entry.name === 'نواتج التعلم' ? '#a855f7' : '#f97316'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Quick Insights */}
          <Card className="border-none shadow-sm rounded-3xl p-6 bg-primary text-white">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp size={20} />
              <h3 className="font-bold">نظرة سريعة</h3>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-primary-foreground/80 text-sm">المجال الأكثر إنجازاً</p>
                <p className="text-xl font-bold mt-1">
                  {chartData.length > 0 ? chartData.reduce((prev, current) => (prev.percentage > current.percentage) ? prev : current).name : '...'}
                </p>
              </div>
              <div className="pt-6 border-t border-white/10">
                <p className="text-primary-foreground/80 text-sm">المعدل العام للمدرسة</p>
                <p className="text-4xl font-black mt-1">
                  {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                </p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl mt-4">
                <p className="text-xs leading-relaxed">
                  استمر في رفع الشواهد لتحسين تقييم المدرسة. تذكر أن نواتج التعلم تمثل 30% من الوزن النسبي للتقويم.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Areas Grid */}
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-6">مجالات التقويم</h3>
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