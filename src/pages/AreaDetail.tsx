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
      case 'مكتمل': return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3 py-1 rounded-full flex items-center gap-1"><CheckCircle2 size={14} /> مكتمل</Badge>;
      case 'قيد الإنجاز': return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-none px-3 py-1 rounded-full flex items-center gap-1"><Clock size={14} /> قيد الإنجاز</Badge>;
      default: return <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 border-none px-3 py-1 rounded-full flex items-center gap-1"><Circle size={14} /> لم يبدأ</Badge>;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-slate-500 mb-4">
          <Link to="/" className="hover:text-primary transition-colors">لوحة التحكم</Link>
          <ChevronRight size={16} />
          <span className="text-slate-900 font-semibold">{area.name}</span>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{area.name}</h2>
              <p className="text-slate-500 mt-2">إدارة المعايير والشواهد الحقيقية عبر Supabase.</p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="بحث في المعايير..." 
                className="pr-10 rounded-xl border-slate-200"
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
                  <div key={standard.code} className="group p-6 rounded-2xl border border-slate-100 hover:border-primary/20 hover:bg-slate-50/50 transition-all">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">{standard.code}</span>
                          {getStatusBadge(dbData.status || 'لم يبدأ')}
                        </div>
                        <p className="text-slate-700 font-medium leading-relaxed">{standard.description}</p>
                        {driveLink && <DrivePreview link={driveLink} />}
                      </div>
                      
                      <div className="flex items-center gap-3 shrink-0">
                        <Button 
                          variant="outline" 
                          className={cn("rounded-xl border-slate-200 gap-2", driveLink && "bg-green-50 text-green-700 border-green-200")}
                          onClick={() => { setSelectedStandard(standard.code); setIsDialogOpen(true); }}
                        >
                          {driveLink ? <LinkIcon size={18} /> : <FileUp size={18} />}
                          <span>{driveLink ? 'تعديل الشاهد' : 'رفع الشواهد'}</span>
                        </Button>
                        <select 
                          value={dbData.status || 'لم يبدأ'}
                          onChange={(e) => updateStatus(standard.code, e.target.value)}
                          className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium outline-none cursor-pointer"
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
                <div className="text-center py-20 text-slate-400">لا توجد نتائج تطابق بحثك.</div>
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