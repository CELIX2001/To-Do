import React, { useState } from 'react';
import { X, Keyboard } from 'lucide-react';

const KeyboardShortcuts = () => {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { key: 'Ctrl/Cmd + K', description: 'Focus search bar' },
    { key: 'Ctrl/Cmd + N', description: 'Add new task' },
    { key: 'Escape', description: 'Clear search or close modals' },
    { key: 'Ctrl/Cmd + /', description: 'Show this help' },
    { key: 'Enter', description: 'Save task when editing' },
    { key: 'Escape', description: 'Cancel editing task' }
  ];

  const toggleModal = () => setIsOpen(!isOpen);

  if (!isOpen) {
    return (
      <button
        onClick={toggleModal}
        className="keyboard-shortcuts-btn"
        title="Keyboard shortcuts (Ctrl/Cmd + /)"
      >
        <Keyboard size={20} />
      </button>
    );
  }

  return (
    <div className="modal-overlay" onClick={toggleModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            <Keyboard size={20} />
            Keyboard Shortcuts
          </h3>
          <button onClick={toggleModal} className="close-btn">
            <X size={20} />
          </button>
        </div>
        
        <div className="shortcuts-list">
          {shortcuts.map((shortcut, index) => (
            <div key={index} className="shortcut-item">
              <kbd className="shortcut-key">{shortcut.key}</kbd>
              <span className="shortcut-description">{shortcut.description}</span>
            </div>
          ))}
        </div>
        
        <div className="modal-footer">
          <p>Press <kbd>Escape</kbd> or click outside to close</p>
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcuts;





