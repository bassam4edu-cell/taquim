import React from 'react';
import { Link } from 'react-router-dom';
import { Progress } from '@/components/ui/progress';
import { ShieldCheck, BookOpen, GraduationCap, School, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

const icons = {
  ShieldCheck,
  BookOpen,
  GraduationCap,
  School
};

interface AreaCardProps {
  id: string;
  name: string;
  icon: string;
  color: string;
  progress: number;
  standardsCount: number;
}

const AreaCard = ({ id, name, icon, color, progress, standardsCount }: AreaCardProps) => {
  const IconComponent = icons[icon as keyof typeof icons];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-6">
          <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center text-white", color)}>
            <IconComponent size={24} />
          </div>
          <div className="text-left">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">المعايير</span>
            <p className="text-sm font-bold text-slate-700">{standardsCount}</p>
          </div>
        </div>
        
        <h3 className="text-base font-bold text-slate-900 mb-4">{name}</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium text-slate-500">نسبة الإنجاز</span>
            <span className="text-xs font-bold text-[#059669]">{progress}%</span>
          </div>
          <Progress value={progress} className="h-1.5 bg-slate-100" />
        </div>
      </div>

      <Link 
        to={`/area/${id}`}
        className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-[#059669] transition-colors rounded-b-xl"
      >
        <span>عرض تفاصيل المجال</span>
        <ArrowLeft size={14} />
      </Link>
    </div>
  );
};

export default AreaCard;