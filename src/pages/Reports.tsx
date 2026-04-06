import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { AREAS } from '@/data/standards';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Printer, FileText, AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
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
            <h2 className="text-3xl font-bold text-slate-900">تقارير الاعتماد</h2>
            <p className="text-slate-500 mt-2">ملخص حالة المعايير والشواهد لجميع المجالات.</p>
          </div>
          <Button onClick={handlePrint} className="rounded-xl gap-2">
            <Printer size={18} />
            طباعة التقرير
          </Button>
        </div>

        {/* Print Header (Visible only when printing) */}
        <div className="hidden print:block text-center mb-10 border-b pb-6">
          <h1 className="text-2xl font-bold">تقرير حالة التقويم الذاتي والاعتماد المدرسي</h1>
          <p className="text-slate-500 mt-2">المدرسة النموذجية - تاريخ التقرير: {new Date().toLocaleDateString('ar-SA')}</p>
        </div>

        {AREAS.map((area) => {
          const areaStandards = area.standards;
          const completedCount = areaStandards.filter(s => standardsData[s.code]?.status === 'مكتمل').length;
          const missingEvidenceCount = areaStandards.filter(s => !standardsData[s.code]?.evidence || standardsData[s.code]?.evidence.length === 0).length;

          return (
            <Card key={area.id} className="border-none shadow-sm rounded-3xl overflow-hidden break-inside-avoid mb-8">
              <CardHeader className={area.color + " text-white p-6"}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText size={24} />
                    <CardTitle className="text-xl font-bold">{area.name}</CardTitle>
                  </div>
                  <div className="flex gap-4 text-sm font-medium">
                    <span className="bg-white/20 px-3 py-1 rounded-full">المكتمل: {completedCount}</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full">نقص الشواهد: {missingEvidenceCount}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="text-right w-24">الكود</TableHead>
                      <TableHead className="text-right">وصف المعيار</TableHead>
                      <TableHead className="text-center w-32">الحالة</TableHead>
                      <TableHead className="text-center w-32">الشواهد</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {areaStandards.map((std) => {
                      const dbStd = standardsData[std.code];
                      const hasEvidence = dbStd?.evidence && dbStd.evidence.length > 0;
                      
                      return (
                        <TableRow key={std.code}>
                          <TableCell className="font-bold text-primary">{std.code}</TableCell>
                          <TableCell className="text-slate-700 text-sm leading-relaxed">{std.description}</TableCell>
                          <TableCell className="text-center">
                            {dbStd?.status === 'مكتمل' ? (
                              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">مكتمل</Badge>
                            ) : dbStd?.status === 'قيد الإنجاز' ? (
                              <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-none">قيد الإنجاز</Badge>
                            ) : (
                              <Badge className="bg-slate-100 text-slate-500 hover:bg-slate-100 border-none">لم يبدأ</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-center">
                            {hasEvidence ? (
                              <CheckCircle2 className="text-green-500 mx-auto" size={20} />
                            ) : (
                              <AlertTriangle className="text-red-400 mx-auto" size={20} />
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