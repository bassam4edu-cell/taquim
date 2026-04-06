import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ShieldCheck, BookOpen, GraduationCap, School, Menu, X, FileBarChart, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { name: 'لوحة التحكم', path: '/', icon: LayoutDashboard },
    { name: 'إدارة الطلاب', path: '/students', icon: Users },
    { name: 'التقارير', path: '/reports', icon: FileBarChart },
    { name: 'الإدارة المدرسية', path: '/area/1', icon: ShieldCheck },
    { name: 'التعليم والتعلم', path: '/area/2', icon: BookOpen },
    { name: 'نواتج التعلم', path: '/area/3', icon: GraduationCap },
    { name: 'البيئة المدرسية', path: '/area/4', icon: School },
    { name: 'الإعدادات', path: '/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row-reverse font-sans" dir="rtl">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 right-0 z-50 w-64 bg-white border-l border-slate-200 transition-transform duration-300 md:relative md:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h1 className="text-xl font-bold text-primary">الاعتماد المدرسي</h1>
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                location.pathname === item.path 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-slate-600 hover:bg-slate-100"
              )}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-10 print:hidden">
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-4">
            <div className="text-left md:text-right">
              <p className="text-sm font-semibold text-slate-900">مدير النظام</p>
              <p className="text-xs text-slate-500">المدرسة النموذجية</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-primary font-bold">
              م
            </div>
          </div>
        </header>
        <div className="p-6 md:p-10 overflow-y-auto print:p-0">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;