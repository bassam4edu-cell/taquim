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
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between mb-6">
        <div className={cn("p-4 rounded-2xl text-white shadow-lg", color)}>
          <IconComponent size={28} />
        </div>
        <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
          {standardsCount} معيار
        </span>
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 mb-2">{name}</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">نسبة الإنجاز</span>
          <span className="font-bold text-primary">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Link 
        to={`/area/${id}`}
        className="mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-50 text-slate-600 font-semibold hover:bg-primary hover:text-white transition-colors group-hover:bg-primary group-hover:text-white"
      >
        <span>عرض التفاصيل</span>
        <ArrowLeft size={16} />
      </Link>
    </div>
  );
};

export default AreaCard;