import React, { useState, useRef } from 'react';
import { 
  Paperclip, 
  Upload, 
  File, 
  Image, 
  FileText, 
  Download, 
  Trash2, 
  Eye,
  X,
  Plus
} from 'lucide-react';

const FileAttachments = ({ taskId, attachments = [], onAttachmentsChange }) => {
  const [showAttachments, setShowAttachments] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const getFileIcon = (fileType) => {
    if (fileType.startsWith('image/')) {
      return <Image size={16} className="text-blue-500" />;
    } else if (fileType.includes('pdf') || fileType.includes('document')) {
      return <FileText size={16} className="text-red-500" />;
    } else {
      return <File size={16} className="text-gray-500" />;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileSelect = (files) => {
    const newAttachments = Array.from(files).map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
      uploadedAt: new Date().toISOString()
    }));

    onAttachmentsChange([...attachments, ...newAttachments]);
  };

  const handleFileUpload = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelect(files);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const removeAttachment = (attachmentId) => {
    const updatedAttachments = attachments.filter(att => att.id !== attachmentId);
    onAttachmentsChange(updatedAttachments);
  };

  const downloadAttachment = (attachment) => {
    if (attachment.file) {
      const url = URL.createObjectURL(attachment.file);
      const link = document.createElement('a');
      link.href = url;
      link.download = attachment.name;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  const previewAttachment = (attachment) => {
    if (attachment.file) {
      const url = URL.createObjectURL(attachment.file);
      window.open(url, '_blank');
    }
  };

  return (
    <div className="file-attachments">
      <button
        onClick={() => setShowAttachments(!showAttachments)}
        className="attachments-toggle"
        title="File Attachments"
      >
        <Paperclip size={16} />
        Attachments
        {attachments.length > 0 && (
          <span className="attachment-count">{attachments.length}</span>
        )}
      </button>

      {showAttachments && (
        <div className="attachments-panel">
          <div className="attachments-header">
            <h4>File Attachments</h4>
            <button
              onClick={() => setShowAttachments(false)}
              className="close-attachments"
            >
              <X size={16} />
            </button>
          </div>

          <div className="upload-area">
            <div
              className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={32} className="upload-icon" />
              <p>Drop files here or click to upload</p>
              <p className="upload-hint">Supports images, documents, and more</p>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileUpload}
              className="file-input"
              accept="image/*,.pdf,.doc,.docx,.txt,.xlsx,.xls,.pptx,.ppt"
            />
          </div>

          <div className="attachments-list">
            {attachments.length === 0 ? (
              <div className="no-attachments">
                <File size={32} className="text-gray-400" />
                <p>No attachments yet</p>
                <p className="text-sm text-gray-500">Upload files to get started</p>
              </div>
            ) : (
              attachments.map(attachment => (
                <div key={attachment.id} className="attachment-item">
                  <div className="attachment-icon">
                    {getFileIcon(attachment.type)}
                  </div>
                  
                  <div className="attachment-info">
                    <h5 className="attachment-name">{attachment.name}</h5>
                    <p className="attachment-details">
                      {formatFileSize(attachment.size)} • 
                      {new Date(attachment.uploadedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="attachment-actions">
                    <button
                      onClick={() => previewAttachment(attachment)}
                      className="action-btn preview"
                      title="Preview"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => downloadAttachment(attachment)}
                      className="action-btn download"
                      title="Download"
                    >
                      <Download size={16} />
                    </button>
                    <button
                      onClick={() => removeAttachment(attachment.id)}
                      className="action-btn delete"
                      title="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="attachments-footer">
            <p className="attachment-limit">
              Maximum file size: 10MB per file
            </p>
            <p className="attachment-types">
              Supported: Images, PDFs, Documents, Spreadsheets, Presentations
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileAttachments;





