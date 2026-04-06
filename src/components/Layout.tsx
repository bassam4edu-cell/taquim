import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, ShieldCheck, BookOpen, 
  GraduationCap, School, Menu, X, FileBarChart, 
  Settings, BarChart3, Bell, User, LogOut, FolderKanban
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';
import { showSuccess } from '@/utils/toast';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    showSuccess('تم تسجيل الخروج بنجاح');
    navigate('/login');
  };

  const navItems = [
    { name: 'لوحة التحكم', path: '/', icon: LayoutDashboard },
    { name: 'إدارة الطلاب', path: '/students', icon: Users },
    { name: 'تحليلات الأداء', path: '/analytics', icon: BarChart3 },
    { name: 'مكتبة الشواهد', path: '/evidence-library', icon: FolderKanban },
    { name: 'التقارير والنتائج', path: '/reports', icon: FileBarChart },
    { group: 'مجالات التقويم' },
    { name: 'الإدارة المدرسية', path: '/area/1', icon: ShieldCheck },
    { name: 'التعليم والتعلم', path: '/area/2', icon: BookOpen },
    { name: 'نواتج التعلم', path: '/area/3', icon: GraduationCap },
    { name: 'البيئة المدرسية', path: '/area/4', icon: School },
    { group: 'النظام' },
    { name: 'الإعدادات العامة', path: '/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-row font-sans" dir="rtl">
      {/* Sidebar - Right Side */}
      <aside className={cn(
        "fixed inset-y-0 right-0 z-50 w-72 bg-[#0F172A] text-white transition-transform duration-300 md:relative md:translate-x-0 shadow-2xl",
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="h-20 flex items-center px-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#059669] rounded-lg flex items-center justify-center shadow-lg shadow-emerald-900/20">
              <School size={22} className="text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">الاعتماد المدرسي</span>
          </div>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-5rem)]">
          {navItems.map((item, idx) => (
            item.group ? (
              <p key={idx} className="text-[11px] font-bold text-slate-500 uppercase tracking-widest px-4 mt-6 mb-2">
                {item.group}
              </p>
            ) : (
              <Link
                key={item.path}
                to={item.path!}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                  location.pathname === item.path 
                    ? "bg-[#059669] text-white shadow-md" 
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon size={18} className={cn(
                  "transition-colors",
                  location.pathname === item.path ? "text-white" : "text-slate-500 group-hover:text-white"
                )} />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            )
          ))}
          
          <div className="pt-10 mt-10 border-t border-white/5">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-red-400 transition-colors"
            >
              <LogOut size={18} />
              <span className="text-sm font-medium">تسجيل الخروج</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 hover:bg-slate-100 rounded-lg" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} className="text-slate-600" />
            </button>
            <div className="hidden md:block">
              <h2 className="text-sm font-bold text-slate-800">المدرسة النموذجية الأهلية</h2>
              <p className="text-[11px] text-slate-500">نظام التقويم الذاتي - الإصدار 2.0</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-8 w-[1px] bg-slate-200"></div>

            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-left md:text-right">
                <p className="text-xs font-bold text-slate-900 group-hover:text-[#059669] transition-colors">أ. محمد العتيبي</p>
                <p className="text-[10px] text-slate-500">مدير النظام</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0F172A] font-bold shadow-sm">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8 md:p-10 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;