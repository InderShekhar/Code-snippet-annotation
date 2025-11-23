import { useState, useEffect } from 'react';

export default function CommentModal({ isOpen, onClose, onSave, currentComment }) {
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (isOpen) {
      setComment(currentComment || '');
    }
  }, [isOpen, currentComment]);

  const handleSave = () => {
    onSave(comment);
    setComment('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 w-[90vw] max-w-xs">
        <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">Edit Comment</h3>
        <input
          type="text"
          maxLength="80"
          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 mb-4 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-400 outline-none text-gray-800 dark:text-gray-200"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Enter comment..."
          autoFocus
        />
        <div className="flex justify-end space-x-2">
          <button
            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
