import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { AREAS } from '@/data/standards';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Target, TrendingUp, BarChart3 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const Index = () => {
  const [loading, setLoading] = React.useState(true);
  const [stats, setStats] = React.useState({
    students: 247,
    standards: 24,
    completed: 18,
    progress: 75
  });

  React.useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      // محاكاة جلب البيانات الإحصائية
      setStats({
        students: 247,
        standards: 24,
        completed: 18,
        progress: 75
      });
    };
    fetchStats();
  }, []);

  return (
    <Layout>
      <div className="space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-slate-800">لوحة تحكم نظام الاعتماد المدرسي</h1>
            <p className="text-slate-500 text-lg mt-2">متابعة شاملة لجميع عمليات التقويم الذاتي والاعتماد المدرسي.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-lg gap-2 text-sm font-medium h-10 border-slate-200">
              تصدير التقرير
            </Button>
            <Button className="rounded-lg gap-2 text-sm font-medium h-10 bg-slate-800 hover:bg-slate-900">
              بدء التقييم
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white">
              <Users size={24} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase">إجمالي الطلاب</p>
              <p className="text-2xl font-bold text-slate-800">{loading ? '...' : stats.students}</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
              <Target size={24} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase">المعايير المكتملة</p>
              <p className="text-2xl font-bold text-slate-800">{loading ? '...' : stats.completed}/{loading ? '...' : stats.standards}</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase">نسبة الإنجاز</p>
              <p className="text-2xl font-bold text-slate-800">{loading ? '...' : stats.progress}%</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white">
              <BarChart3 size={24} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase">متوسط التحصيل</p>
              <p className="text-2xl font-bold text-slate-800">82%</p>
            </div>
          </Card>
        </div>

        {/* Areas Overview - Full Width */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-800">مجالات التقويم والاعتماد</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AREAS.map((area) => {
              const completedCount = area.standards.length;
              const progress = Math.round((completedCount / area.standards.length) * 100);

              return (
                <Card key={area.id} className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
                  <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white", area.color)}>
                        <area.icon size={20} />
                      </div>
                      <CardTitle className="text-sm font-bold">{area.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-500">إجمالي المعايير</p>
                      <p className="text-lg font-bold text-slate-800">{area.standards.length}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-500">المعايير المكتملة</p>
                      <p className="text-lg font-bold text-emerald-600">{completedCount}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-500">نسبة الإنجاز</p>
                      <div className="flex items-center justify-between">
                        <Progress value={progress} className="flex-1 h-1.5 bg-slate-100 rounded-full" />
                        <span className="text-xs font-medium text-slate-600 w-12 text-left">{progress}%</span>
                      </div>
                    </div>
                    <Button 
                      asChild
                      className="w-full rounded-lg bg-slate-800 hover:bg-slate-900 text-sm font-medium h-10"
                    >
                      <Link to={`/area/${area.id}`}>
                        عرض تفاصيل المجال
                        <ArrowRight size={16} className="mr-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;