import React, { useState } from 'react';
import { 
  Share2, 
  Copy, 
  Mail, 
  MessageSquare, 
  Link, 
  Users, 
  Eye, 
  Edit,
  Trash2,
  Check
} from 'lucide-react';

const TaskSharing = ({ task, onShare, onUnshare }) => {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [shareMessage, setShareMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const generateShareLink = () => {
    const baseUrl = window.location.origin;
    const taskData = {
      id: task.id,
      text: task.text,
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate,
      sharedAt: new Date().toISOString()
    };
    
    const encodedData = btoa(JSON.stringify(taskData));
    const link = `${baseUrl}/shared/${encodedData}`;
    setShareLink(link);
    return link;
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const shareViaEmail = () => {
    const subject = `Shared Task: ${task.text}`;
    const body = `Check out this task: ${shareLink}\n\n${shareMessage}`;
    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
  };

  const shareViaMessage = () => {
    const message = `Check out this task: ${shareLink}\n\n${shareMessage}`;
    if (navigator.share) {
      navigator.share({
        title: `Task: ${task.text}`,
        text: message,
        url: shareLink
      });
    } else {
      copyToClipboard(message);
    }
  };

  const handleShare = () => {
    const link = generateShareLink();
    onShare(task.id, link);
    setShowShareMenu(false);
  };

  const handleUnshare = () => {
    onUnshare(task.id);
    setShowShareMenu(false);
  };

  return (
    <div className="task-sharing">
      <button
        onClick={() => setShowShareMenu(!showShareMenu)}
        className="share-btn"
        title="Share Task"
      >
        <Share2 size={16} />
      </button>

      {showShareMenu && (
        <div className="share-menu">
          <div className="share-header">
            <h4>Share Task</h4>
            <button
              onClick={() => setShowShareMenu(false)}
              className="close-share"
            >
              ×
            </button>
          </div>

          <div className="share-content">
            <div className="task-preview">
              <h5>{task.text}</h5>
              <div className="task-meta">
                {task.category && <span className="category">{task.category}</span>}
                {task.priority && <span className={`priority ${task.priority}`}>{task.priority}</span>}
                {task.dueDate && <span className="due-date">{new Date(task.dueDate).toLocaleDateString()}</span>}
              </div>
            </div>

            <div className="share-options">
              <div className="share-message">
                <label>Add a message (optional)</label>
                <textarea
                  value={shareMessage}
                  onChange={(e) => setShareMessage(e.target.value)}
                  placeholder="Add a note about this task..."
                  rows={3}
                />
              </div>

              <div className="share-actions">
                <button
                  onClick={handleShare}
                  className="share-action-btn primary"
                >
                  <Link size={16} />
                  Generate Link
                </button>
                
                {shareLink && (
                  <div className="share-link-section">
                    <div className="share-link">
                      <input
                        type="text"
                        value={shareLink}
                        readOnly
                        className="link-input"
                      />
                      <button
                        onClick={() => copyToClipboard(shareLink)}
                        className="copy-btn"
                        title="Copy Link"
                      >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                    
                    <div className="share-methods">
                      <button
                        onClick={shareViaEmail}
                        className="share-method-btn"
                        title="Share via Email"
                      >
                        <Mail size={16} />
                        Email
                      </button>
                      <button
                        onClick={shareViaMessage}
                        className="share-method-btn"
                        title="Share via Message"
                      >
                        <MessageSquare size={16} />
                        Message
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {task.shared && (
              <div className="share-status">
                <div className="status-info">
                  <Eye size={16} />
                  <span>This task is shared</span>
                </div>
                <button
                  onClick={handleUnshare}
                  className="unshare-btn"
                >
                  <Trash2 size={16} />
                  Unshare
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskSharing;





