import { createClient } from '@supabase/supabase-js';

// استرجاع القيم من متغيرات البيئة
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// التحقق من وجود القيم، وفي حال غيابها نستخدم روابط وهمية لمنع انهيار التطبيق
// ملاحظة: يجب ربط Supabase عبر الزر المخصص ليعمل النظام بشكل صحيح
const safeUrl = supabaseUrl && supabaseUrl.length > 0 ? supabaseUrl : 'https://placeholder-project.supabase.co';
const safeKey = supabaseAnonKey && supabaseAnonKey.length > 0 ? supabaseAnonKey : 'placeholder-key';

export const supabase = createClient(safeUrl, safeKey);