import { useState, useEffect } from 'react';

export default function SnippetModal({ isOpen, onClose, onSave, editingSnippet }) {
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');

  useEffect(() => {
    if (editingSnippet) {
      setTitle(editingSnippet.title);
      setLanguage(editingSnippet.language);
      
      // Reconstruct code with comments
      const codeWithComments = editingSnippet.code.map(l => {
        if (l.comment) {
          return l.text + (editingSnippet.language === 'python' ? ' # ' : ' // ') + l.comment;
        }
        return l.text;
      }).join('\n');
      
      setCode(codeWithComments);
    } else {
      setTitle('');
      setLanguage('python');
      setCode(`def format_code(lines):
    """Formats code lines with line numbers for display."""
    formatted = []
    for i, line in enumerate(lines):
        # Strip any trailing whitespace
        stripped_line = line.rstrip()
        
        # Format line with line number
        formatted_line = f"{i+1:3d} || {stripped_line}"
        formatted.append(formatted_line)
    
    return "\\n".join(formatted)`);
    }
  }, [editingSnippet, isOpen]);

  const handleSave = () => {
    if (!title.trim() || !code.trim()) return;
    
    onSave({
      title: title.trim(),
      language,
      code: code.trim()
    });
    
    // Reset form
    setTitle('');
    setLanguage('python');
    setCode('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 w-[95vw] max-w-lg">
        <h3 className="text-lg font-bold mb-4">
          {editingSnippet ? 'Edit Snippet' : 'Add Snippet'}
        </h3>
        <input
          type="text"
          placeholder="Title"
          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 mb-4 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-400 outline-none text-gray-800 dark:text-gray-200"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 mb-4 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-400 outline-none text-gray-800 dark:text-gray-200"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
        </select>
        <textarea
          rows="7"
          placeholder="Paste code here, use // for comments"
          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 mb-4 bg-gray-50 dark:bg-gray-800 font-mono focus:ring-2 focus:ring-blue-400 outline-none text-gray-800 dark:text-gray-200"
          value={code}
          onChange={(e) => setCode(e.target.value)}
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
