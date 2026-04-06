import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { AREAS } from '@/data/standards';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { FileUp, ChevronRight, CheckCircle2, Clock, Circle, Link as LinkIcon, Loader2, Search, ArrowRight } from 'lucide-react';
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
      case 'مكتمل': return <Badge className="bg-[#D1FAE5] text-[#10B981] hover:bg-[#D1FAE5] border-none px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold text-[11px]"><CheckCircle2 size={14} /> مكتمل</Badge>;
      case 'قيد الإنجاز': return <Badge className="bg-[#FEF3C7] text-[#F59E0B] hover:bg-[#FEF3C7] border-none px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold text-[11px]"><Clock size={14} /> قيد الإنجاز</Badge>;
      default: return <Badge className="bg-[#FFE4E6] text-[#F43F5E] hover:bg-[#FFE4E6] border-none px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold text-[11px]"><Circle size={14} /> لم يبدأ</Badge>;
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-3 text-[#64748B] mb-2 text-xs font-bold bg-white w-fit px-4 py-2 rounded-full border border-slate-100 shadow-sm">
          <Link to="/" className="hover:text-[#0F172A] transition-colors flex items-center gap-1">
            لوحة التحكم
          </Link>
          <ChevronRight size={14} className="text-slate-300" />
          <span className="text-[#0F172A]">{area.name}</span>
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: area.id === '3' ? '#8B5CF6' : area.id === '1' ? '#3B82F6' : area.color }}>
                  <area.icon size={20} />
                </div>
                <h2 className="text-3xl font-black text-[#1E293B]">{area.name}</h2>
              </div>
              <p className="text-[#64748B] text-sm font-medium">إدارة المعايير والشواهد الحقيقية لملف الاعتماد.</p>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <Input 
                placeholder="بحث في المعايير..." 
                className="pr-12 h-12 rounded-xl border-slate-200 focus:ring-blue-500/20 bg-slate-50/50 text-sm font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="py-32 flex flex-col items-center justify-center gap-4">
              <Loader2 className="animate-spin text-[#0F172A]" size={48} />
              <p className="text-sm font-bold text-slate-400">جاري تحميل المعايير...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredStandards.length > 0 ? filteredStandards.map((standard) => {
                const dbData = standardsData[standard.code] || {};
                const driveLink = dbData.evidence?.find((e: any) => e.drive_link)?.drive_link;

                return (
                  <div key={standard.code} className="group p-8 rounded-2xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/30 transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1 h-full bg-slate-100 group-hover:bg-[#0F172A] transition-colors"></div>
                    
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-4">
                          <span className="text-[10px] font-black bg-[#0F172A] text-white px-3 py-1 rounded-lg shadow-sm">{standard.code}</span>
                          {getStatusBadge(dbData.status || 'لم يبدأ')}
                        </div>
                        <p className="text-[#1E293B] font-bold leading-relaxed text-lg">{standard.description}</p>
                        {driveLink && <DrivePreview link={driveLink} />}
                      </div>
                      
                      <div className="flex items-center gap-4 shrink-0">
                        <Button 
                          variant="outline" 
                          className={cn(
                            "rounded-xl border-slate-200 gap-2 text-xs font-bold h-12 px-6 shadow-sm transition-all", 
                            driveLink ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100" : "hover:bg-slate-50"
                          )}
                          onClick={() => { setSelectedStandard(standard.code); setIsDialogOpen(true); }}
                        >
                          {driveLink ? <LinkIcon size={18} /> : <FileUp size={18} />}
                          <span>{driveLink ? 'تعديل الشاهد' : 'رفع الشواهد'}</span>
                        </Button>
                        <select 
                          value={dbData.status || 'لم يبدأ'}
                          onChange={(e) => updateStatus(standard.code, e.target.value)}
                          className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-bold outline-none cursor-pointer hover:border-slate-300 transition-all h-12 shadow-sm"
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
                <div className="text-center py-32 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <Search className="mx-auto text-slate-300 mb-4" size={48} />
                  <p className="text-slate-500 font-bold">لا توجد نتائج تطابق بحثك.</p>
                </div>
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