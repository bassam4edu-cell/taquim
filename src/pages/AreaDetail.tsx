import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { AREAS } from '@/data/standards';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { FileUp, ChevronRight, CheckCircle2, Clock, Circle, Link as LinkIcon, Loader2, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import EvidenceDialog from '@/components/EvidenceDialog';
import DrivePreview from '@/components/DrivePreview';
import { supabase } from '@/lib/supabase';
import { showError, showSuccess } from '@/utils/toast';

const AreaDetail = () => {
  const { id } = useParams();
  const area = AREAS.find(a => a.id === id);
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [standardsData, setStandardsData] = useState<Record<string, any>>({});

  const fetchStandardsData = async () => {
    if (!area) return;
    try {
      setLoading(true);
      const codes = area.standards.map(s => s.code);
      const { data, error } = await supabase
        .from('standards')
        .select('*, evidence(*)')
        .in('code', codes);
      
      if (error) throw error;
      
      const dataMap = (data || []).reduce((acc, item) => {
        acc[item.code] = item;
        return acc;
      }, {} as Record<string, any>);
      
      setStandardsData(dataMap);
    } catch (error: any) {
      showError('فشل في جلب بيانات المعايير: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStandardsData();
  }, [id]);

  if (!area) return <div>المجال غير موجود</div>;

  const filteredStandards = area.standards.filter(s => 
    s.description.includes(searchTerm) || s.code.includes(searchTerm)
  );

  const updateStatus = async (code: string, status: string) => {
    try {
      const { error } = await supabase
        .from('standards')
        .upsert({ code, status }, { onConflict: 'code' });
      
      if (error) throw error;
      showSuccess('تم تحديث حالة المعيار');
      fetchStandardsData();
    } catch (error: any) {
      showError('فشل التحديث: ' + error.message);
    }
  };

  const handleSaveEvidence = async (data: { type: 'file' | 'drive', value: string }) => {
    if (!selectedStandard) return;
    try {
      const { data: std, error: stdErr } = await supabase
        .from('standards')
        .upsert({ code: selectedStandard, status: 'مكتمل' }, { onConflict: 'code' })
        .select()
        .single();
      
      if (stdErr) throw stdErr;

      const { error: evErr } = await supabase
        .from('evidence')
        .insert({
          standard_id: std.id,
          [data.type === 'drive' ? 'drive_link' : 'file_url']: data.value,
          description: 'شاهد مرفوع من النظام'
        });
      
      if (evErr) throw evErr;
      fetchStandardsData();
    } catch (error: any) {
      showError('فشل حفظ الشاهد: ' + error.message);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'مكتمل': return <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-md flex items-center gap-1.5"><CheckCircle2 size={14} /> مكتمل</Badge>;
      case 'قيد الإنجاز': return <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border border-blue-100 px-3 py-1 rounded-md flex items-center gap-1.5"><Clock size={14} /> قيد الإنجاز</Badge>;
      default: return <Badge className="bg-slate-50 text-slate-500 hover:bg-slate-50 border border-slate-200 px-3 py-1 rounded-md flex items-center gap-1.5"><Circle size={14} /> لم يبدأ</Badge>;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-slate-500 mb-4 text-sm">
          <Link to="/" className="hover:text-primary transition-colors">لوحة التحكم</Link>
          <ChevronRight size={14} />
          <span className="text-slate-900 font-semibold">{area.name}</span>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{area.name}</h2>
              <p className="text-slate-500 mt-1 text-sm">إدارة المعايير والشواهد الحقيقية لملف الاعتماد.</p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="بحث في المعايير..." 
                className="pr-10 rounded-lg border-slate-200 focus:ring-primary/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="py-20 flex justify-center"><Loader2 className="animate-spin text-primary" size={40} /></div>
          ) : (
            <div className="space-y-4">
              {filteredStandards.length > 0 ? filteredStandards.map((standard) => {
                const dbData = standardsData[standard.code] || {};
                const driveLink = dbData.evidence?.find((e: any) => e.drive_link)?.drive_link;

                return (
                  <div key={standard.code} className="group p-6 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/30 transition-all">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded border border-slate-200">{standard.code}</span>
                          {getStatusBadge(dbData.status || 'لم يبدأ')}
                        </div>
                        <p className="text-slate-800 font-medium leading-relaxed text-[15px]">{standard.description}</p>
                        {driveLink && <DrivePreview link={driveLink} />}
                      </div>
                      
                      <div className="flex items-center gap-3 shrink-0">
                        <Button 
                          variant="outline" 
                          className={cn(
                            "rounded-lg border-slate-200 gap-2 text-xs font-bold h-10", 
                            driveLink && "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                          )}
                          onClick={() => { setSelectedStandard(standard.code); setIsDialogOpen(true); }}
                        >
                          {driveLink ? <LinkIcon size={16} /> : <FileUp size={16} />}
                          <span>{driveLink ? 'تعديل الشاهد' : 'رفع الشواهد'}</span>
                        </Button>
                        <select 
                          value={dbData.status || 'لم يبدأ'}
                          onChange={(e) => updateStatus(standard.code, e.target.value)}
                          className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold outline-none cursor-pointer hover:border-slate-300 transition-colors h-10"
                        >
                          <option value="لم يبدأ">لم يبدأ</option>
                          <option value="قيد الإنجاز">قيد الإنجاز</option>
                          <option value="مكتمل">مكتمل</option>
                        </select>
                      </div>
                    </div>
                  </div>
                );
              }) : (
                <div className="text-center py-20 text-slate-400 text-sm">لا توجد نتائج تطابق بحثك.</div>
              )}
            </div>
          )}
        </div>
      </div>

      <EvidenceDialog 
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        standardCode={selectedStandard || ''}
        onSave={handleSaveEvidence}
      />
    </Layout>
  );
};

export default AreaDetail;