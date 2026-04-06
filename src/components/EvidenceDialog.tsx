import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileUp, Link as LinkIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
import { isGoogleDriveLink } from '@/utils/drive';
import { showSuccess, showError } from '@/utils/toast';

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
      showError('يرجى إدخال رابط Google Drive صحيح يبدأ بـ drive.google.com');
      return;
    }
    
    setIsLinkValid(true);
    onSave({ type: 'drive', value: driveLink });
    showSuccess('تم حفظ رابط الشاهد بنجاح');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-3xl" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-right">رفع شواهد المعيار: {standardCode}</DialogTitle>
          <DialogDescription className="text-right">
            اختر طريقة رفع الشاهد المناسبة لهذا المعيار.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="file" className="w-full mt-4">
          <TabsList className="grid w-full grid-cols-2 rounded-xl bg-slate-100 p-1">
            <TabsTrigger value="file" className="rounded-lg gap-2">
              <FileUp size={16} />
              ملف محلي
            </TabsTrigger>
            <TabsTrigger value="drive" className="rounded-lg gap-2">
              <LinkIcon size={16} />
              Google Drive
            </TabsTrigger>
          </TabsList>

          <TabsContent value="file" className="py-6 space-y-4">
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-10 text-center hover:border-primary/50 transition-colors cursor-pointer bg-slate-50/50">
              <div className="bg-white w-12 h-12 rounded-full shadow-sm flex items-center justify-center mx-auto mb-4">
                <FileUp className="text-primary" size={24} />
              </div>
              <p className="text-sm font-medium text-slate-700">اسحب الملف هنا أو اضغط للاختيار</p>
              <p className="text-xs text-slate-400 mt-1">PDF, PNG, JPG (الحد الأقصى 10MB)</p>
            </div>
            <Button className="w-full rounded-xl" onClick={() => { showSuccess('تم رفع الملف بنجاح'); onClose(); }}>حفظ الملف</Button>
          </TabsContent>

          <TabsContent value="drive" className="py-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="drive-url" className="text-right block">رابط مستند Google Drive</Label>
              <div className="relative">
                <Input 
                  id="drive-url"
                  placeholder="https://drive.google.com/file/d/..."
                  className={cn(
                    "rounded-xl pr-10",
                    !isLinkValid && "border-red-500 focus-visible:ring-red-500"
                  )}
                  value={driveLink}
                  onChange={(e) => {
                    setDriveLink(e.target.value);
                    setIsLinkValid(true);
                  }}
                />
                <LinkIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              </div>
              {!isLinkValid && (
                <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                  <AlertCircle size={12} />
                  الرابط غير صالح، يجب أن يكون من Google Drive
                </p>
              )}
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg mt-2">
                تأكد من ضبط إعدادات المشاركة في Google Drive لتكون "أي شخص لديه الرابط يمكنه العرض".
              </p>
            </div>
            <Button className="w-full rounded-xl" onClick={handleSaveDrive}>حفظ الرابط</Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

import { cn } from '@/lib/utils';
export default EvidenceDialog;