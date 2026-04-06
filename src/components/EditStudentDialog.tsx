import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/lib/supabase';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2 } from 'lucide-react';

interface Student {
  national_id: string;
  full_name: string;
  grade_level: string;
  academic_score: number;
  behavior_score: number;
  attendance_rate: number;
}

interface EditStudentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  student: Student | null;
}

const EditStudentDialog = ({ isOpen, onClose, onSuccess, student }: EditStudentDialogProps) => {
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    full_name: '',
    grade_level: '',
    academic_score: '0',
    behavior_score: '100',
    attendance_rate: '100'
  });

  React.useEffect(() => {
    if (student) {
      setFormData({
        full_name: student.full_name,
        grade_level: student.grade_level,
        academic_score: student.academic_score.toString(),
        behavior_score: student.behavior_score.toString(),
        attendance_rate: student.attendance_rate.toString()
      });
    }
  }, [student]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!student) return;

    try {
      setLoading(true);
      const { error } = await supabase
        .from('students')
        .update({
          full_name: formData.full_name,
          grade_level: formData.grade_level,
          academic_score: parseFloat(formData.academic_score),
          behavior_score: parseFloat(formData.behavior_score),
          attendance_rate: parseFloat(formData.attendance_rate)
        })
        .eq('national_id', student.national_id);

      if (error) throw error;

      showSuccess('تم تحديث بيانات الطالب بنجاح');
      onSuccess();
      onClose();
    } catch (error: any) {
      showError('فشل في التحديث: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-3xl" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-right">تعديل بيانات الطالب</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label className="text-right block text-slate-400">رقم الهوية (لا يمكن تعديله)</Label>
            <Input value={student?.national_id || ''} disabled className="rounded-xl bg-slate-50" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit_full_name" className="text-right block">الاسم الكامل</Label>
            <Input 
              id="edit_full_name" 
              className="rounded-xl"
              value={formData.full_name}
              onChange={(e) => setFormData({...formData, full_name: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-right block">المرحلة الدراسية</Label>
            <Select value={formData.grade_level} onValueChange={(v) => setFormData({...formData, grade_level: v})}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="اختر المرحلة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="الأول الابتدائي">الأول الابتدائي</SelectItem>
                <SelectItem value="الثاني الابتدائي">الثاني الابتدائي</SelectItem>
                <SelectItem value="الثالث الابتدائي">الثالث الابتدائي</SelectItem>
                <SelectItem value="الرابع الابتدائي">الرابع الابتدائي</SelectItem>
                <SelectItem value="الخامس الابتدائي">الخامس الابتدائي</SelectItem>
                <SelectItem value="السادس الابتدائي">السادس الابتدائي</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-right block">التحصيل (%)</Label>
              <Input 
                type="number" 
                className="rounded-xl"
                value={formData.academic_score}
                onChange={(e) => setFormData({...formData, academic_score: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-right block">السلوك (100)</Label>
              <Input 
                type="number" 
                className="rounded-xl"
                value={formData.behavior_score}
                onChange={(e) => setFormData({...formData, behavior_score: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-right block">المواظبة (%)</Label>
              <Input 
                type="number" 
                className="rounded-xl"
                value={formData.attendance_rate}
                onChange={(e) => setFormData({...formData, attendance_rate: e.target.value})}
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button type="submit" className="w-full rounded-xl" disabled={loading}>
              {loading ? <Loader2 className="animate-spin ml-2" size={18} /> : null}
              تحديث البيانات
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditStudentDialog;