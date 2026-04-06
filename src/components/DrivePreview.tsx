import React from 'react';
import { convertToPreviewLink } from '@/utils/drive';
import { ExternalLink, FileText } from 'lucide-react';

interface DrivePreviewProps {
  link: string;
}

const DrivePreview = ({ link }: DrivePreviewProps) => {
  const previewLink = convertToPreviewLink(link);

  if (!previewLink) return null;

  return (
    <div className="mt-4 space-y-3">
      <div className="flex items-center justify-between bg-blue-50 p-3 rounded-xl border border-blue-100">
        <div className="flex items-center gap-2 text-blue-700">
          <FileText size={18} />
          <span className="text-sm font-medium">معاينة مستند Google Drive</span>
        </div>
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs flex items-center gap-1 text-blue-600 hover:underline font-bold"
        >
          فتح في نافذة جديدة
          <ExternalLink size={12} />
        </a>
      </div>
      
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100">
        <iframe
          src={previewLink}
          className="absolute inset-0 w-full h-full"
          allow="autoplay"
          title="Google Drive Preview"
        />
      </div>
    </div>
  );
};

export default DrivePreview;