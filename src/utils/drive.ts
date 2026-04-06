/**
 * يتحقق مما إذا كان الرابط ينتمي لـ Google Drive
 */
export const isGoogleDriveLink = (url: string): boolean => {
  try {
    const domain = new URL(url).hostname;
    return domain === 'drive.google.com';
  } catch {
    return false;
  }
};

/**
 * يحول رابط Google Drive العادي إلى رابط معاينة (Preview) صالح للـ iframe
 */
export const convertToPreviewLink = (url: string): string | null => {
  if (!isGoogleDriveLink(url)) return null;

  // استخراج معرف الملف (File ID) من الرابط
  // الروابط عادة تكون بصيغة: /file/d/[FILE_ID]/view
  const match = url.match(/\/file\/d\/([^/]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }

  return url;
};