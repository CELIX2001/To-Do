import { useEffect } from 'react';

const useKeyboardShortcuts = (callbacks) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Don't trigger shortcuts when typing in inputs
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
      }

      // Ctrl/Cmd + K: Focus search
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        callbacks.focusSearch?.();
      }

      // Ctrl/Cmd + N: Add new task
      if ((event.ctrlKey || event.metaKey) && event.key === 'n') {
        event.preventDefault();
        callbacks.addNewTask?.();
      }

      // Escape: Clear search or close modals
      if (event.key === 'Escape') {
        callbacks.clearSearch?.();
      }

      // Ctrl/Cmd + /: Show keyboard shortcuts help
      if ((event.ctrlKey || event.metaKey) && event.key === '/') {
        event.preventDefault();
        callbacks.showHelp?.();
      }

      // Ctrl/Cmd + A: Select all tasks (for bulk operations)
      if ((event.ctrlKey || event.metaKey) && event.key === 'a') {
        event.preventDefault();
        callbacks.selectAll?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [callbacks]);
};

export default useKeyboardShortcuts;





