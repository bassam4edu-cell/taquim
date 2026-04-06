import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/lib/supabase';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, UserPlus } from 'lucide-react';

interface AddStudentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AddStudentDialog = ({ isOpen, onClose, onSuccess }: AddStudentDialogProps) => {
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    national_id: '',
    full_name: '',
    grade_level: '',
    academic_score: '0',
    behavior_score: '100',
    attendance_rate: '100'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.national_id || !formData.full_name || !formData.grade_level) {
      showError('يرجى إكمال جميع الحقول الأساسية');
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.from('students').insert([{
        national_id: formData.national_id,
        full_name: formData.full_name,
        grade_level: formData.grade_level,
        academic_score: parseFloat(formData.academic_score),
        behavior_score: parseFloat(formData.behavior_score),
        attendance_rate: parseFloat(formData.attendance_rate)
      }]);

      if (error) throw error;

      showSuccess('تمت إضافة الطالب بنجاح');
      onSuccess();
      onClose();
      setFormData({ national_id: '', full_name: '', grade_level: '', academic_score: '0', behavior_score: '100', attendance_rate: '100' });
    } catch (error: any) {
      showError('فشل في إضافة الطالب: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px] rounded-xl border-slate-200 shadow-2xl p-0 overflow-hidden" dir="rtl">
        <div className="bg-slate-50 px-8 py-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-slate-900/20">
              <UserPlus size={20} />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-slate-900">إضافة طالب جديد</DialogTitle>
              <p className="text-[11px] text-slate-500 mt-0.5">أدخل البيانات الأساسية للطالب في السجل الأكاديمي.</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="national_id" className="text-right block text-xs font-bold text-slate-700">رقم الهوية الوطنية</Label>
              <Input 
                id="national_id" 
                placeholder="1XXXXXXXXX" 
                className="rounded-lg border-slate-200 h-11 text-sm font-mono"
                value={formData.national_id}
                onChange={(e) => setFormData({...formData, national_id: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="full_name" className="text-right block text-xs font-bold text-slate-700">الاسم الكامل (ثلاثي)</Label>
              <Input 
                id="full_name" 
                placeholder="أدخل اسم الطالب" 
                className="rounded-lg border-slate-200 h-11 text-sm"
                value={formData.full_name}
                onChange={(e) => setFormData({...formData, full_name: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-right block text-xs font-bold text-slate-700">المرحلة الدراسية</Label>
            <Select onValueChange={(v) => setFormData({...formData, grade_level: v})}>
              <SelectTrigger className="rounded-lg border-slate-200 h-11 text-sm">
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

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="space-y-2">
              <Label className="text-right block text-[11px] font-bold text-slate-500">التحصيل (%)</Label>
              <Input 
                type="number" 
                className="rounded-lg border-slate-200 h-10 text-sm text-center font-bold"
                value={formData.academic_score}
                onChange={(e) => setFormData({...formData, academic_score: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-right block text-[11px] font-bold text-slate-500">السلوك (100)</Label>
              <Input 
                type="number" 
                className="rounded-lg border-slate-200 h-10 text-sm text-center font-bold"
                value={formData.behavior_score}
                onChange={(e) => setFormData({...formData, behavior_score: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-right block text-[11px] font-bold text-slate-500">المواظبة (%)</Label>
              <Input 
                type="number" 
                className="rounded-lg border-slate-200 h-10 text-sm text-center font-bold"
                value={formData.attendance_rate}
                onChange={(e) => setFormData({...formData, attendance_rate: e.target.value})}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-[#0F172A] hover:bg-[#1E293B] rounded-lg h-11 text-xs font-bold" disabled={loading}>
              {loading ? <Loader2 className="animate-spin ml-2" size={16} /> : null}
              حفظ بيانات الطالب
            </Button>
            <Button type="button" variant="outline" className="rounded-lg h-11 text-xs font-bold border-slate-200" onClick={onClose}>إلغاء</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddStudentDialog;