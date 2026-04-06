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
        <div className="h-24 flex items-center px-8 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/20">
              <School size={24} className="text-white" />
            </div>
            <div>
              <span className="text-lg font-bold block leading-none">الاعتماد</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">المدرسي الذكي</span>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-6rem)] navy-scrollbar">
          {navItems.map((item, idx) => (
            item.group ? (
              <p key={idx} className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-4 mt-8 mb-3">
                {item.group}
              </p>
            ) : (
              <Link
                key={item.path}
                to={item.path!}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group mb-1",
                  location.pathname === item.path 
                    ? "bg-white/10 text-white shadow-sm border border-white/5" 
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon size={18} className={cn(
                  "transition-colors",
                  location.pathname === item.path ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"
                )} />
                <span className="text-sm font-semibold">{item.name}</span>
              </Link>
            )
          ))}
          
          <div className="pt-8 mt-8 border-t border-white/5">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3.5 w-full text-slate-400 hover:text-red-400 transition-colors rounded-xl hover:bg-red-500/5"
            >
              <LogOut size={18} />
              <span className="text-sm font-semibold">تسجيل الخروج</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 hover:bg-slate-100 rounded-lg" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} className="text-slate-600" />
            </button>
            <div className="hidden md:block">
              <h2 className="text-sm font-bold text-[#1E293B]">المدرسة النموذجية الأهلية</h2>
              <p className="text-[11px] text-[#64748B] font-medium">نظام التقويم الذاتي - الإصدار 2.0</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-slate-600">النظام متصل</span>
            </div>

            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 rounded-lg border border-slate-100">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-8 w-[1px] bg-slate-200"></div>

            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-left md:text-right hidden sm:block">
                <p className="text-xs font-bold text-[#1E293B] group-hover:text-blue-600 transition-colors">أ. محمد العتيبي</p>
                <p className="text-[10px] text-[#64748B] font-medium">مدير النظام</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center text-white font-bold shadow-md">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6 md:p-10 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;