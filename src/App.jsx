import { useState, useEffect } from 'react';
import Header from './components/Header';
import SnippetCard from './components/SnippetCard';
import SnippetModal from './components/SnippetModal';
import CommentModal from './components/CommentModal';

const SNIPPETS_KEY = 'devreview_snippets_v10';

const defaultSnippets = [
  {
    id: 1,
    title: "Code Highlight Function",
    language: "javascript",
    code: [
      { text: "function highlightLine(lineElement) {", comment: "Function to highlight code line" },
      { text: "  // Remove existing highlights", comment: "Comment about existing highlights" },
      { text: "  document.querySelectorAll('.code-line').forEach(line => {", comment: "Select all code lines" },
      { text: "    line.classList.remove('highlighted');", comment: "Remove highlight class" },
      { text: "  });", comment: "" },
      { text: "", comment: "" },
      { text: "  // Add highlight to selected line", comment: "Comment about adding highlight" },
      { text: "  lineElement.classList.add('highlighted');", comment: "Add highlight class" },
      { text: "}", comment: "" }
    ],
    updated: new Date().toLocaleString()
  },
  {
    id: 2,
    title: "Python Format Function",
    language: "python",
    code: [
      { text: "def format_code(lines):", comment: "Formats code with line numbers" },
      { text: '    """Formats code lines with line numbers for display."""', comment: "Docstring" },
      { text: "    formatted = []", comment: "Initialize empty list" },
      { text: "    for i, line in enumerate(lines):", comment: "Loop through lines" },
      { text: "        # Strip any trailing whitespace", comment: "Comment about whitespace" },
      { text: "        stripped_line = line.rstrip()", comment: "Remove trailing whitespace" },
      { text: "        ", comment: "" },
      { text: "        # Format line with line number", comment: "Comment about formatting" },
      { text: '        formatted_line = f"{i+1:3d} || {stripped_line}"', comment: "Create formatted line" },
      { text: "        formatted.append(formatted_line)", comment: "Add to list" },
      { text: "    ", comment: "" },
      { text: '    return "\\n".join(formatted)', comment: "Return formatted output" }
    ],
    updated: new Date().toLocaleString()
  }
];

function App() {
  const [snippets, setSnippets] = useState([]);
  const [isSnippetModalOpen, setIsSnippetModalOpen] = useState(false);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [editingSnippet, setEditingSnippet] = useState(null);
  const [editingComment, setEditingComment] = useState({ snippetId: null, lineIdx: null });

  // Load snippets from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(SNIPPETS_KEY);
    if (stored) {
      setSnippets(JSON.parse(stored));
    } else {
      setSnippets(defaultSnippets);
      localStorage.setItem(SNIPPETS_KEY, JSON.stringify(defaultSnippets));
    }
  }, []);

  // Save snippets to localStorage whenever they change
  const saveSnippets = (newSnippets) => {
    setSnippets(newSnippets);
    localStorage.setItem(SNIPPETS_KEY, JSON.stringify(newSnippets));
  };

  const handleAddSnippet = () => {
    setEditingSnippet(null);
    setIsSnippetModalOpen(true);
  };

  const handleEditSnippet = (id) => {
    const snippet = snippets.find(s => s.id === id);
    setEditingSnippet(snippet);
    setIsSnippetModalOpen(true);
  };

  const handleDeleteSnippet = (id) => {
    if (confirm('Delete this snippet?')) {
      const newSnippets = snippets.filter(s => s.id !== id);
      saveSnippets(newSnippets);
    }
  };

  const handleSaveSnippet = (snippetData) => {
    // Split code and extract comments
    const code = snippetData.code.split('\n').map(line => {
      let text = line;
      let comment = "";
      
      if (line.includes("//")) {
        const parts = line.split("//");
        text = parts[0].trimEnd();
        comment = parts.slice(1).join("//").trim();
      } else if (line.includes("#")) {
        const parts = line.split("#");
        text = parts[0].trimEnd();
        comment = parts.slice(1).join("#").trim();
      }
      
      return { text, comment };
    });

    const updated = new Date().toLocaleString();

    if (editingSnippet) {
      // Update existing snippet
      const newSnippets = snippets.map(s =>
        s.id === editingSnippet.id
          ? { ...s, title: snippetData.title, language: snippetData.language, code, updated }
          : s
      );
      saveSnippets(newSnippets);
    } else {
      // Add new snippet
      const newSnippet = {
        id: Date.now(),
        title: snippetData.title,
        language: snippetData.language,
        code,
        updated
      };
      saveSnippets([...snippets, newSnippet]);
    }

    setIsSnippetModalOpen(false);
    setEditingSnippet(null);
  };

  const handleLineClick = (snippetId, lineIdx) => {
    const snippet = snippets.find(s => s.id === snippetId);
    setEditingComment({
      snippetId,
      lineIdx,
      currentComment: snippet.code[lineIdx].comment
    });
    setIsCommentModalOpen(true);
  };

  const handleSaveComment = (comment) => {
    const newSnippets = snippets.map(s => {
      if (s.id === editingComment.snippetId) {
        const newCode = [...s.code];
        newCode[editingComment.lineIdx] = {
          ...newCode[editingComment.lineIdx],
          comment
        };
        return {
          ...s,
          code: newCode,
          updated: new Date().toLocaleString()
        };
      }
      return s;
    });

    saveSnippets(newSnippets);
    setIsCommentModalOpen(false);
    setEditingComment({ snippetId: null, lineIdx: null });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <Header />
      
      <main className="pt-28 pb-24 px-4 max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold mb-2">Code Snippet Manager</h2>
          <p className="text-gray-500 dark:text-gray-400">
            Your personalized app to save code snippets with highlighted comments on single tap
          </p>
        </div>
        
        <div id="snippetsList" className="space-y-6">
          {snippets.map(snippet => (
            <SnippetCard
              key={snippet.id}
              snippet={snippet}
              onEdit={handleEditSnippet}
              onDelete={handleDeleteSnippet}
              onLineClick={handleLineClick}
            />
          ))}
        </div>
      </main>

      {/* Floating Add Snippet Button */}
      <div className="floating-button-container">
        <button
          className="btn-3d btn-gradient w-16 h-16 flex items-center justify-center text-white z-30 group"
          onClick={handleAddSnippet}
        >
          <i className="fas fa-plus text-2xl transition-transform duration-300 group-hover:rotate-90"></i>
        </button>
      </div>

      {/* Modals */}
      <SnippetModal
        isOpen={isSnippetModalOpen}
        onClose={() => {
          setIsSnippetModalOpen(false);
          setEditingSnippet(null);
        }}
        onSave={handleSaveSnippet}
        editingSnippet={editingSnippet}
      />

      <CommentModal
        isOpen={isCommentModalOpen}
        onClose={() => {
          setIsCommentModalOpen(false);
          setEditingComment({ snippetId: null, lineIdx: null });
        }}
        onSave={handleSaveComment}
        currentComment={editingComment.currentComment}
      />
    </div>
  );
}

export default App;
