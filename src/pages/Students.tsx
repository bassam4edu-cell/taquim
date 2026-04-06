import React from 'react';
import Layout from '@/components/Layout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, UserPlus, MoreVertical, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Students = () => {
  // Mock student data
  const students = [
    { id: '1029384756', name: 'أحمد محمد العلي', grade: 'الثالث الثانوي', score: 98.5, behavior: 'ممتاز', attendance: '99%' },
    { id: '1122334455', name: 'سارة خالد العتيبي', grade: 'الثاني الثانوي', score: 95.2, behavior: 'جيد جداً', attendance: '95%' },
    { id: '1098765432', name: 'فهد سليمان الرشيد', grade: 'الأول الثانوي', score: 88.0, behavior: 'ممتاز', attendance: '92%' },
    { id: '1055443322', name: 'نورة عبدالله السالم', grade: 'الثالث الثانوي', score: 99.1, behavior: 'ممتاز', attendance: '100%' },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">إدارة بيانات الطلاب</h2>
            <p className="text-slate-500 mt-2">متابعة التحصيل الدراسي، السلوك، والمواظبة عبر رقم الهوية.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl gap-2">
              <Download size={18} />
              تصدير البيانات
            </Button>
            <Button className="rounded-xl gap-2 shadow-lg shadow-primary/20">
              <UserPlus size={18} />
              إضافة طالب جديد
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="البحث برقم الهوية أو الاسم..." 
                className="pr-12 rounded-xl border-slate-200 focus:ring-primary/20"
              />
            </div>
            <select className="bg-slate-50 border-none rounded-xl px-6 py-2 text-sm font-medium outline-none cursor-pointer">
              <option>جميع الفصول</option>
              <option>الثالث الثانوي</option>
              <option>الثاني الثانوي</option>
              <option>الأول الثانوي</option>
            </select>
          </div>

          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="text-right font-bold text-slate-700">رقم الهوية (PK)</TableHead>
                <TableHead className="text-right font-bold text-slate-700">اسم الطالب</TableHead>
                <TableHead className="text-right font-bold text-slate-700">المرحلة</TableHead>
                <TableHead className="text-right font-bold text-slate-700">التحصيل</TableHead>
                <TableHead className="text-right font-bold text-slate-700">السلوك</TableHead>
                <TableHead className="text-right font-bold text-slate-700">المواظبة</TableHead>
                <TableHead className="text-center font-bold text-slate-700">إجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell className="font-mono font-bold text-primary">{student.id}</TableCell>
                  <TableCell className="font-semibold text-slate-800">{student.name}</TableCell>
                  <TableCell className="text-slate-600">{student.grade}</TableCell>
                  <TableCell>
                    <span className="font-bold text-green-600">{student.score}%</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-none rounded-full px-3">
                      {student.behavior}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-600">{student.attendance}</TableCell>
                  <TableCell className="text-center">
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100">
                      <MoreVertical size={18} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layout>
  );
};

export default Students;