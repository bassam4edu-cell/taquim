import React from 'react';
import Layout from '@/components/Layout';
import { AREAS } from '@/data/standards';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, BookOpen, GraduationCap, School, TrendingUp, Target, Users, BarChart3, FileText, FileUp, Settings, User, CheckCircle2, Clock, Circle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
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
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-[#1E293B]">لوحة تحكم نظام الاعتماد المدرسي</h1>
            <p className="text-[#64748B] text-lg mt-2">متابعة شاملة لجميع عمليات التقويم الذاتي والاعتماد المدرسي.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-lg gap-2 text-xs font-bold h-10 border-slate-200">
              <FileText size={16} />
              <span>تصدير التقرير</span>
            </Button>
            <Button className="rounded-lg gap-2 text-xs font-bold h-10 bg-[#0F172A] hover:bg-[#111827]">
              <ArrowRight size={16} />
              <span>بدء التقييم</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#3B82F] rounded-xl flex items-center justify-center text-white">
              <Users size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#64748B] uppercase">إجمالي الطلاب</p>
              <p className="text-2xl font-black text-[#1E293B]">{loading ? '...' : stats.students}</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#10B981] rounded-xl flex items-center justify-center text-white">
              <Target size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#64748B] uppercase">المعايير المكتملة</p>
              <p className="text-2xl font-black text-[#1E293B]">{loading ? '...' : stats.standards}</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#F59E0B] rounded-xl flex items-center justify-center text-white">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#64748B] uppercase">نسبة الإنجاز</p>
              <p className="text-2xl font-black text-[#1E293B]">{loading ? '...' : stats.progress}%</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#8B5CF6] rounded-xl flex items-center justify-center text-white">
              <BarChart3 size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#64748B] uppercase">متوسط التحصيل</p>
              <p className="text-2xl font-black text-[#1E293B]">82%</p>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Areas Overview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black text-[#1E293B]">مجالات التقويم والاعتماد</h2>
              <Button variant="outline" className="rounded-lg gap-2 text-xs font-bold h-10 border-slate-200">
                <ArrowRight size={16} />
                <span>عرض الكل</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {AREAS.map((area) => {
                const completedCount = area.standards.length; // محاكاة البيانات
                const progress = Math.round((completedCount / area.standards.length) * 100);

                return (
                  <Card key={area.id} className="border-slate-200 shadow-sm rounded-xl overflow-hidden group">
                    <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center", area.color)}>
                          <area.icon size={20} />
                        </div>
                        <CardTitle className="text-sm font-black">{area.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-[#64748B] uppercase">إجمالي المعايير</p>
                        <p className="text-lg font-black text-[#1E293B]">{area.standards.length}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-[#64748B] uppercase">المعايير المكتملة</p>
                        <p className="text-lg font-black text-[#1E293B]">{completedCount}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-[#64748B] uppercase">نسبة الإنجاز</p>
                        <Progress value={progress} className="flex-1 h-2 bg-slate-100 rounded-full mr-3" />
                        <span className="text-xs font-black text-[#1E293B]">{progress}%</span>
                      </div>
                      <Button 
                        asChild
                        className="w-full rounded-xl bg-[#0F172A] hover:bg-[#111827] text-xs font-black h-10"
                      >
                        <Link to={`/area/${area.id}`}>
                          عرض تفاصيل المجال
                          <ArrowRight size={16} className="ml-2" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
                <CardTitle className="text-sm font-black">إجراءات سريعة</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <Button className="w-full rounded-xl bg-[#0F172A] hover:bg-[#111827] text-xs font-black h-10">
                  <User size={16} className="mr-2" />
                  إضافة طالب جديد
                </Button>
                <Button variant="outline" className="w-full rounded-xl border-slate-200 text-xs font-black h-10">
                  <FileUp size={16} className="mr-2" />
                  رفع شاهد معيار
                </Button>
                <Button variant="outline" className="w-full rounded-xl border-slate-200 text-xs font-black h-10">
                  <BarChart3 size={16} className="mr-2" />
                  عرض التقارير
                </Button>
                <Button variant="outline" className="w-full rounded-xl border-slate-200 text-xs font-black h-10">
                  <Settings size={16} className="mr-2" />
                  إعدادات النظام
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;