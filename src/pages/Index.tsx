import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import AreaCard from '@/components/AreaCard';
import { AREAS } from '@/data/standards';
import { Card, CardContent } from '@/components/ui/card';
import { FileCheck, Clock, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

const Index = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    notStarted: 0
  });
  const [areaProgress, setAreaProgress] = useState<Record<string, number>>({});

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // جلب جميع المعايير المسجلة في قاعدة البيانات
      const { data, error } = await supabase.from('standards').select('code, status');
      if (error) throw error;

      const statusMap = (data || []).reduce((acc, item) => {
        acc[item.code] = item.status;
        return acc;
      }, {} as Record<string, string>);

      // حساب الإحصائيات العامة
      let completed = 0;
      let inProgress = 0;
      
      const totalStandardsCount = AREAS.reduce((acc, area) => acc + area.standards.length, 0);
      
      const progressMap: Record<string, number> = {};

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
        // حساب نسبة الإنجاز للمجال
        progressMap[area.id] = Math.round((areaCompleted / area.standards.length) * 100);
      });

      setStats({
        total: totalStandardsCount,
        completed,
        inProgress,
        notStarted: totalStandardsCount - (completed + inProgress)
      });
      setAreaProgress(progressMap);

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