import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, FileText, ExternalLink, Filter, Loader2, FolderOpen, Link as LinkIcon } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { AREAS } from '@/data/standards';
import { Badge } from '@/components/ui/badge';

const EvidenceLibrary = () => {
  const [loading, setLoading] = useState(true);
  const [evidence, setEvidence] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchEvidence = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('evidence')
        .select('*, standards(code, description)');
      
      if (error) throw error;
      setEvidence(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvidence();
  }, []);

  const filteredEvidence = evidence.filter(ev => 
    ev.standards?.code.includes(searchTerm) || 
    ev.standards?.description.includes(searchTerm) ||
    ev.description.includes(searchTerm)
  );

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">مكتبة الشواهد المركزية</h2>
            <p className="text-slate-500 mt-1 text-sm">استعراض وإدارة كافة الملفات والروابط المرفوعة لجميع المعايير.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-full md:w-80">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="بحث في الشواهد أو الأكواد..." 
                className="pr-10 rounded-lg border-slate-200 h-10 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="rounded-lg gap-2 text-xs font-bold h-10 border-slate-200">
              <Filter size={16} />
              تصفية
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="h-[40vh] flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvidence.length > 0 ? filteredEvidence.map((ev) => (
              <Card key={ev.id} className="border-slate-200 shadow-sm hover:shadow-md transition-all rounded-xl overflow-hidden group">
                <div className="h-2 bg-emerald-500"></div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-600 border border-slate-100">
                      {ev.drive_link ? <LinkIcon size={20} /> : <FileText size={20} />}
                    </div>
                    <Badge variant="outline" className="text-[10px] font-bold border-slate-200 text-slate-500">
                      {ev.standards?.code}
                    </Badge>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{ev.description}</h3>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {ev.standards?.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] font-medium text-slate-400">
                      تاريخ الرفع: {new Date(ev.created_at).toLocaleDateString('ar-SA')}
                    </span>
                    <a 
                      href={ev.drive_link || ev.file_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 flex items-center gap-1 text-[11px] font-bold"
                    >
                      فتح الشاهد
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </CardContent>
              </Card>
            )) : (
              <div className="col-span-full py-20 text-center bg-white rounded-xl border<dyad-write path="src/pages/EvidenceLibrary.tsx" description="إنشاء صفحة مكتبة الشواهد المركزية">
import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, FileText, ExternalLink, Filter, Loader2, FolderOpen, Link as LinkIcon } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { AREAS } from '@/data/standards';
import { Badge } from '@/components/ui/badge';

const EvidenceLibrary = () => {
  const [loading, setLoading] = useState(true);
  const [evidence, setEvidence] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchEvidence = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('evidence')
        .select('*, standards(code, description)');
      
      if (error) throw error;
      setEvidence(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvidence();
  }, []);

  const filteredEvidence = evidence.filter(ev => 
    ev.standards?.code.includes(searchTerm) || 
    ev.standards?.description.includes(searchTerm) ||
    ev.description.includes(searchTerm)
  );

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">مكتبة الشواهد المركزية</h2>
            <p className="text-slate-500 mt-1 text-sm">استعراض وإدارة كافة الملفات والروابط المرفوعة لجميع المعايير.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-full md:w-80">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="بحث في الشواهد أو الأكواد..." 
                className="pr-10 rounded-lg border-slate-200 h-10 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="rounded-lg gap-2 text-xs font-bold h-10 border-slate-200">
              <Filter size={16} />
              تصفية
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="h-[40vh] flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvidence.length > 0 ? filteredEvidence.map((ev) => (
              <Card key={ev.id} className="border-slate-200 shadow-sm hover:shadow-md transition-all rounded-xl overflow-hidden group">
                <div className="h-2 bg-emerald-500"></div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-600 border border-slate-100">
                      {ev.drive_link ? <LinkIcon size={20} /> : <FileText size={20} />}
                    </div>
                    <Badge variant="outline" className="text-[10px] font-bold border-slate-200 text-slate-500">
                      {ev.standards?.code}
                    </Badge>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{ev.description}</h3>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {ev.standards?.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] font-medium text-slate-400">
                      تاريخ الرفع: {new Date(ev.created_at).toLocaleDateString('ar-SA')}
                    </span>
                    <a 
                      href={ev.drive_link || ev.file_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 flex items-center gap-1 text-[11px] font-bold"
                    >
                      فتح الشاهد
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </CardContent>
              </Card>
            )) : (
              <div className="col-span-full py-20 text-center bg-white rounded-xl border border-dashed border-slate-200">
                <FolderOpen className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500 font-medium">لا توجد شواهد مرفوعة حالياً تطابق بحثك.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default EvidenceLibrary;