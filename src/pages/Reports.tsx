import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { AREAS } from '@/data/standards';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Printer, FileText, AlertTriangle, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';

const Reports = () => {
  const [loading, setLoading] = useState(true);
  const [standardsData, setStandardsData] = useState<Record<string, any>>({});

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('standards')
        .select('*, evidence(id)');
      
      if (error) throw error;

      const dataMap = (data || []).reduce((acc, item) => {
        acc[item.code] = item;
        return acc;
      }, {} as Record<string, any>);

      setStandardsData(dataMap);
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <Layout>
        <div className="h-[60vh] flex items-center justify-center">
          <Loader2 className="animate-spin text-primary" size={40} />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8 print:p-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 print:hidden">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">تقارير الاعتماد المدرسي</h2>
            <p className="text-slate-500 mt-1 text-sm">ملخص حالة المعايير والشواهد لجميع المجالات.</p>
          </div>
          <Button onClick={handlePrint} className="rounded-lg gap-2 text-xs font-bold h-10 bg-[#0F172A]">
            <Printer size={16} />
            طباعة التقرير الرسمي
          </Button>
        </div>

        {/* Print Header (Visible only when printing) */}
        <div className="hidden print:flex flex-col items-center mb-12 border-b pb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#0F172A] rounded-lg flex items-center justify-center">
              <ShieldCheck size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold">نظام التقويم والاعتماد المدرسي</h1>
          </div>
          <h2 className="text-xl font-bold text-slate-700">تقرير حالة التقويم الذاتي والاعتماد</h2>
          <p className="text-slate-500 mt-2 text-sm">المدرسة النموذجية الأهلية - تاريخ التقرير: {new Date().toLocaleDateString('ar-SA')}</p>
        </div>

        {AREAS.map((area) => {
          const areaStandards = area.standards;
          const completedCount = areaStandards.filter(s => standardsData[s.code]?.status === 'مكتمل').length;
          const missingEvidenceCount = areaStandards.filter(s => !standardsData[s.code]?.evidence || standardsData[s.code]?.evidence.length === 0).length;

          return (
            <Card key={area.id} className="border border-slate-200 shadow-sm rounded-xl overflow-hidden break-inside-avoid mb-8">
              <CardHeader className="bg-slate-50 border-b border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={area.color + " w-8 h-8 rounded flex items-center justify-center text-white"}>
                      <FileText size={18} />
                    </div>
                    <CardTitle className="text-lg font-bold text-slate-900">{area.name}</CardTitle>
                  </div>
                  <div className="flex gap-3 text-[11px] font-bold">
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded">المكتمل: {completedCount}</span>
                    <span className="bg-red-50 text-red-700 border border-red-100 px-3 py-1 rounded">نقص الشواهد: {missingEvidenceCount}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/50">
                    <TableRow>
                      <TableHead className="text-right w-24 text-xs font-bold">الكود</TableHead>
                      <TableHead className="text-right text-xs font-bold">وصف المعيار</TableHead>
                      <TableHead className="text-center w-32 text-xs font-bold">الحالة</TableHead>
                      <TableHead className="text-center w-32 text-xs font-bold">الشواهد</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {areaStandards.map((std) => {
                      const dbStd = standardsData[std.code];
                      const hasEvidence = dbStd?.evidence && dbStd.evidence.length > 0;
                      
                      return (
                        <TableRow key={std.code} className="border-b border-slate-100">
                          <TableCell className="font-bold text-primary text-xs">{std.code}</TableCell>
                          <TableCell className="text-slate-700 text-xs leading-relaxed">{std.description}</TableCell>
                          <TableCell className="text-center">
                            {dbStd?.status === 'مكتمل' ? (
                              <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-bold">مكتمل</Badge>
                            ) : dbStd?.status === 'قيد الإنجاز' ? (
                              <Badge className="bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-bold">قيد الإنجاز</Badge>
                            ) : (
                              <Badge className="bg-slate-50 text-slate-500 border border-slate-200 text-[10px] font-bold">لم يبدأ</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {hasEvidence ? (
                              <CheckCircle2 className="text-emerald-500 mx-auto" size={18} />
                            ) : (
                              <AlertTriangle className="text-red-400 mx-auto" size={18} />
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Layout>
  );
};

export default Reports;