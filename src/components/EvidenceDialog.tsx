import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileUp, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { isGoogleDriveLink } from '@/utils/drive';
import { showSuccess, showError } from '@/utils/toast';
import { cn } from '@/lib/utils';

interface EvidenceDialogProps {
  isOpen: boolean;
  onClose: () => void;
  standardCode: string;
  onSave: (data: { type: 'file' | 'drive', value: string }) => void;
}

const EvidenceDialog = ({ isOpen, onClose, standardCode, onSave }: EvidenceDialogProps) => {
  const [driveLink, setDriveLink] = React.useState('');
  const [isLinkValid, setIsLinkValid] = React.useState(true);

  const handleSaveDrive = () => {
    if (!isGoogleDriveLink(driveLink)) {
      setIsLinkValid(false);
      showError('يرجى إدخال رابط Google Drive صحيح');
      return;
    }
    
    setIsLinkValid(true);
    onSave({ type: 'drive', value: driveLink });
    showSuccess('تم حفظ رابط الشاهد بنجاح');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-xl border-slate-200 shadow-2xl" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-right text-slate-900">رفع شواهد المعيار: {standardCode}</DialogTitle>
          <DialogDescription className="text-right text-xs text-slate-500">
            اختر طريقة رفع الشاهد المناسبة لهذا المعيار لتوثيق الإنجاز.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="file" className="w-full mt-6">
          <TabsList className="grid w-full grid-cols-2 rounded-lg bg-slate-100 p-1">
            <TabsTrigger value="file" className="rounded-md gap-2 text-xs font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <FileUp size={14} />
              ملف محلي
            </TabsTrigger>
            <TabsTrigger value="drive" className="rounded-md gap-2 text-xs font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
              <LinkIcon size={14} />
              Google Drive
            </TabsTrigger>
          </TabsList>

          <TabsContent value="file" className="py-6 space-y-4">
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-10 text-center hover:border-primary/30 transition-colors cursor-pointer bg-slate-50/50">
              <div className="bg-white w-10 h-10 rounded-lg shadow-sm flex items-center justify-center mx-auto mb-4 border border-slate-100">
                <FileUp className="text-primary" size={20} />
              </div>
              <p className="text-xs font-bold text-slate-700">اسحب الملف هنا أو اضغط للاختيار</p>
              <p className="text-[10px] text-slate-400 mt-1">PDF, PNG, JPG (الحد الأقصى 10MB)</p>
            </div>
            <Button className="w-full rounded-lg text-xs font-bold h-11 bg-[#0F172A]" onClick={() => { showSuccess('تم رفع الملف بنجاح'); onClose(); }}>حفظ الملف</Button>
          </TabsContent>

          <TabsContent value="drive" className="py-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="drive-url" className="text-right block text-xs font-bold text-slate-700">رابط مستند Google Drive</Label>
              <div className="relative">
                <Input 
                  id="drive-url"
                  placeholder="https://drive.google.com/file/d/..."
                  className={cn(
                    "rounded-lg pr-10 text-xs h-11 border-slate-200",
                    !isLinkValid && "border-red-500 focus-visible:ring-red-500"
                  )}
                  value={driveLink}
                  onChange={(e) => {
                    setDriveLink(e.target.value);
                    setIsLinkValid(true);
                  }}
                />
                <LinkIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              </div>
              {!isLinkValid && (
                <p className="text-[10px] text-red-500 flex items-center gap-1 mt-1 font-bold">
                  <AlertCircle size={12} />
                  الرابط غير صالح، يجب أن يكون من Google Drive
                </p>
              )}
              <div className="bg-blue-50 p-3 rounded-lg mt-4 border border-blue-100">
                <p className="text-[10px] text-blue-700 leading-relaxed font-medium">
                  تأكد من ضبط إعدادات المشاركة في Google Drive لتكون "أي شخص لديه الرابط يمكنه العرض" لضمان ظهور المعاينة.
                </p>
              </div>
            </div>
            <Button className="w-full rounded-lg text-xs font-bold h-11 bg-[#0F172A]" onClick={handleSaveDrive}>حفظ الرابط</Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default EvidenceDialog;