import React from 'react';
import { Link } from 'react-router-dom';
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
    students: 0,
    standards: 0,
    completed: 0,
    progress: 0
  });

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        // محاكاة جلب البيانات الإحصائية
        setStats({
          students: 247,
          standards: 24,
          completed: 18,
          progress: 75
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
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
            <Button className="rounded-lg gap-2 text-xs font-bold h-10 bg-[#0F172A] hover:bg-[#1E293B]">
              <ArrowRight size={16} />
              <span>بدء التقييم</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
              <Users size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">إجمالي الطلاب</p>
              <p className="text-2xl font-black text-[#1E293B]">{loading ? '...' : stats.students}</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
              <Target size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">المعايير المكتملة</p>
              <p className="text-2xl font-black text-[#1E293B]">{loading ? '...' : stats.completed}/{loading ? '...' : stats.standards}</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">نسبة الإنجاز</p>
              <p className="text-2xl font-black text-[#1E293B]">{loading ? '...' : stats.progress}%</p>
            </div>
          </Card>
          <Card className="border-slate-200 shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
              <BarChart3 size={24} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">متوسط التحصيل</p>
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
                        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white", area.color)}>
                          <area.icon size={20} />
                        </div>
                        <CardTitle className="text-sm font-black">{area.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-400">إجمالي المعايير</p>
                        <p className="text-lg font-black text-[#1E293B]">{area.standards.length}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-400">المعايير المكتملة</p>
                        <p className="text-lg font-black text-emerald-600">{completedCount}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-400">نسبة الإنجاز</p>
                        <div className="flex items-center justify-between">
                          <Progress value={progress} className="flex-1 h-2 bg-slate-100 rounded-full mr-3" />
                          <span className="text-xs font-black text-emerald-600">{progress}%</span>
                        </div>
                      </div>
                      <Button 
                        asChild
                        className="w-full rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-xs font-black h-10"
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
                <Button className="w-full rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-xs font-black h-10">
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

            {/* Recent Activity */}
            <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
                <CardTitle className="text-sm font-black">النشاط الأخير</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                      <CheckCircle2 size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#1E293B]">إكمال معيار 2-1-1-1</p>
                      <p className="text-[10px] text-slate-500">منذ 10 دقائق</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-black border-slate-200 text-slate-500">مكتمل</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                      <Clock size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#1E293B]">تحديث بيانات الطلاب</p>
                      <p className="text-[10px] text-slate-500">منذ ساعة</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-black border-slate-200 text-slate-500">قيد الإنجاز</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-500 rounded-lg flex items-center justify-center">
                      <Circle size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-[#1E293B]">مراجعة معايير الإدارة</p>
                      <p className="text-[10px] text-slate-500">أمس</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-black border-slate-200 text-slate-500">لم يبدأ</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;