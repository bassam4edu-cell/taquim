import React from 'react';
import Layout from '@/components/Layout';
import AreaCard from '@/components/AreaCard';
import { AREAS } from '@/data/standards';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileCheck, Clock, AlertCircle } from 'lucide-react';

const Index = () => {
  // Mock progress data
  const stats = [
    { label: 'إجمالي المعايير', value: '55', icon: FileCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'مكتملة', value: '12', icon: FileCheck, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'قيد الإنجاز', value: '24', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'لم تبدأ', value: '19', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">نظام التقويم والاعتماد المدرسي</h2>
          <p className="text-slate-500 mt-2 text-lg">مرحباً بك في لوحة التحكم الخاصة بالتقويم الذاتي للمدرسة.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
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
                progress={Math.floor(Math.random() * 100)} // Mock progress
                standardsCount={area.standards.length}
              />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

import { cn } from '@/lib/utils';
export default Index;