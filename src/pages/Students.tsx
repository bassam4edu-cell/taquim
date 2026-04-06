import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, UserPlus, MoreVertical, Loader2, Edit2, Trash2, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { supabase } from '@/lib/supabase';
import { showError, showSuccess } from '@/utils/toast';
import AddStudentDialog from '@/components/AddStudentDialog';
import EditStudentDialog from '@/components/EditStudentDialog';

interface Student {
  national_id: string;
  full_name: string;
  grade_level: string;
  academic_score: number;
  behavior_score: number;
  attendance_rate: number;
}

const Students = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .order('full_name');
      
      if (error) throw error;
      setStudents(data || []);
    } catch (error: any) {
      showError('فشل في جلب بيانات الطلاب: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    if (students.length === 0) return;
    
    const headers = ["رقم الهوية", "الاسم الكامل", "المرحلة", "التحصيل", "السلوك", "المواظبة"];
    const rows = students.map(s => [
      s.national_id,
      s.full_name,
      s.grade_level,
      s.academic_score,
      s.behavior_score,
      s.attendance_rate
    ]);

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // إضافة BOM لدعم اللغة العربية في Excel
    csvContent += headers.join(",") + "\n";
    rows.forEach(row => {
      csvContent += row.join(",") + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "قائمة_الطلاب.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showSuccess('تم تصدير الملف بنجاح');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الطالب؟ لا يمكن التراجع عن هذا الإجراء.')) return;
    
    try {
      const { error } = await supabase.from('students').delete().eq('national_id', id);
      if (error) throw error;
      showSuccess('تم حذف الطالب بنجاح');
      fetchStudents();
    } catch (error: any) {
      showError('فشل الحذف: ' + error.message);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter(s => 
    s.full_name.includes(searchTerm) || s.national_id.includes(searchTerm)
  );

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">إدارة بيانات الطلاب</h2>
            <p className="text-slate-500 mt-2">متابعة التحصيل الدراسي والسلوك عبر رقم الهوية (PK).</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl gap-2" onClick={exportToCSV}>
              <Download size={18} />
              تصدير CSV
            </Button>
            <Button 
              className="rounded-xl gap-2 shadow-lg shadow-primary/20"
              onClick={() => setIsAddDialogOpen(true)}
            >
              <UserPlus size={18} />
              إضافة طالب جديد
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <div className="relative max-w-md">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="البحث برقم الهوية أو الاسم..." 
                className="pr-12 rounded-xl border-slate-200 focus:ring-primary/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="p-20 flex flex-col items-center justify-center text-slate-400">
              <Loader2 className="animate-spin mb-4" size={40} />
              <p>جاري تحميل بيانات الطلاب...</p>
            </div>
          ) : (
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
                {filteredStudents.length > 0 ? filteredStudents.map((student) => (
                  <TableRow key={student.national_id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="font-mono font-bold text-primary">{student.national_id}</TableCell>
                    <TableCell className="font-semibold text-slate-800">{student.full_name}</TableCell>
                    <TableCell className="text-slate-600">{student.grade_level}</TableCell>
                    <TableCell>
                      <span className="font-bold text-green-600">{student.academic_score}%</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-none rounded-full px-3">
                        {student.behavior_score}/100
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-600">{student.attendance_rate}%</TableCell>
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100">
                            <MoreVertical size={18} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl">
                          <DropdownMenuItem 
                            className="gap-2 text-right cursor-pointer"
                            onClick={() => { setSelectedStudent(student); setIsEditDialogOpen(true); }}
                          >
                            <Edit2 size={14} />
                            تعديل البيانات
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="gap-2 text-red-600 text-right cursor-pointer focus:text-red-600 focus:bg-red-50"
                            onClick={() => handleDelete(student.national_id)}
                          >
                            <Trash2 size={14} />
                            حذف الطالب
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10 text-slate-400">
                      لا يوجد طلاب مسجلين حالياً.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </div>
      </div>

      <AddStudentDialog 
        isOpen={isAddDialogOpen} 
        onClose={() => setIsAddDialogOpen(false)} 
        onSuccess={fetchStudents}
      />

      <EditStudentDialog 
        isOpen={isEditDialogOpen}
        onClose={() => { setIsEditDialogOpen(false); setSelectedStudent(null); }}
        onSuccess={fetchStudents}
        student={selectedStudent}
      />
    </Layout>
  );
};

export default Students;