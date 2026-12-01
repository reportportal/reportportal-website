export const formatFileSize = (bytes?: number): string => {
  if (!bytes || bytes <= 0) {
    return '';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
};

export const getFileExtension = (fileName?: string, contentType?: string): string => {
  if (fileName && fileName.includes('.')) {
    const ext = fileName.split('.').pop();
    if (ext && ext.length <= 5) {
      return ext.toUpperCase();
    }
  }
  if (contentType) {
    if (contentType.includes('pdf')) return 'PDF';
    if (contentType.includes('word') || contentType.includes('docx')) return 'DOCX';
    if (contentType.includes('sheet') || contentType.includes('excel')) return 'XLSX';
    if (contentType.includes('zip') || contentType.includes('compressed')) return 'ZIP';
    if (contentType.includes('presentation') || contentType.includes('powerpoint')) return 'PPTX';
  }

  return 'FILE';
};

export const getDownloadFileName = (title?: string, fileName?: string): string => {
  const baseTitle = (title || fileName || 'attachment').trim().replace(/["\r\n]/g, '');
  if (fileName && fileName.includes('.')) {
    const ext = fileName.split('.').pop();
    if (ext && !baseTitle.toLowerCase().endsWith(`.${ext.toLowerCase()}`)) {
      return `${baseTitle}.${ext}`;
    }
  }

  return baseTitle;
};

export const getDownloadUrl = (url?: string, downloadFileName?: string): string => {
  if (!url) return '';
  const baseUrl = url.startsWith('//') ? `https:${url}` : url;
  if (!baseUrl.includes('ctfassets.net')) {
    return baseUrl;
  }

  const filename = downloadFileName || 'attachment';
  const isAscii = /^[\x20-\x7E]+$/.test(filename);

  let disposition = 'attachment';
  if (isAscii) {
    disposition += `; filename="${filename}"`;
  } else {
    const encoded = encodeURIComponent(filename);
    disposition += `; filename*=UTF-8''${encoded}; filename="attachment"`;
  }

  const param = `response-content-disposition=${encodeURIComponent(disposition)}`;
  const separator = baseUrl.includes('?') ? '&' : '?';

  return `${baseUrl}${separator}${param}`;
};
