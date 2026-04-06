import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { AREAS } from '@/data/standards';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileUp, ChevronRight, CheckCircle2, Clock, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { showSuccess } from '@/utils/toast';

const AreaDetail = () => {
  const { id } = useParams();
  const area = AREAS.find(a => a.id === id);

  if (!area) return <div>المجال غير موجود</div>;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'مكتمل': return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3 py-1 rounded-full flex items-center gap-1"><CheckCircle2 size={14} /> مكتمل</Badge>;
      case 'قيد الإنجاز': return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-none px-3 py-1 rounded-full flex items-center gap-1"><Clock size={14} /> قيد الإنجاز</Badge>;
      default: return <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 border-none px-3 py-1 rounded-full flex items-center gap-1"><Circle size={14} /> لم يبدأ</Badge>;
    }
  };

  const handleUpload = (code: string) => {
    showSuccess(`تم فتح نافذة رفع الشواهد للمعيار ${code}`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-slate-500 mb-4">
          <Link to="/" className="hover:text-primary transition-colors">لوحة التحكم</Link>
          <ChevronRight size={16} />
          <span className="text-slate-900 font-semibold">{area.name}</span>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{area.name}</h2>
              <p className="text-slate-500 mt-2">استعراض المعايير ورفع الشواهد الخاصة بهذا المجال.</p>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl">
              <div className="text-center px-4 border-l border-slate-200">
                <p className="text-xs text-slate-500 mb-1">إجمالي المعايير</p>
                <p className="text-xl font-bold text-slate-900">{area.standards.length}</p>
              </div>
              <div className="text-center px-4">
                <p className="text-xs text-slate-500 mb-1">نسبة الإنجاز</p>
                <p className="text-xl font-bold text-primary">45%</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {area.standards.map((standard) => (
              <div 
                key={standard.code}
                className="group p-6 rounded-2xl border border-slate-100 hover:border-primary/20 hover:bg-slate-50/50 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {standard.code}
                      </span>
                      {getStatusBadge(Math.random() > 0.5 ? 'مكتمل' : 'لم يبدأ')}
                    </div>
                    <p className="text-slate-700 font-medium leading-relaxed">
                      {standard.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3 shrink-0">
                    <Button 
                      variant="outline" 
                      className="rounded-xl border-slate-200 hover:bg-primary hover:text-white hover:border-primary transition-all gap-2"
                      onClick={() => handleUpload(standard.code)}
                    >
                      <FileUp size={18} />
                      <span>رفع الشواهد</span>
                    </Button>
                    <select className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer">
                      <option>لم يبدأ</option>
                      <option>قيد الإنجاز</option>
                      <option>مكتمل</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AreaDetail;