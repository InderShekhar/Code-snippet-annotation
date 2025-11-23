# DevReview - Code Snippet Manager

A beautiful and functional React application for managing code snippets with syntax highlighting and inline comments.

## Features

✨ **Beautiful UI** - Modern design with Tailwind CSS, glassmorphism effects, and smooth animations
🌓 **Dark Mode** - Toggle between light and dark themes with persistent storage
💾 **LocalStorage** - All snippets are saved locally in your browser
🎨 **Syntax Highlighting** - Support for JavaScript, Python, C++, Java, HTML, and CSS
💬 **Inline Comments** - Click any line to add or edit comments
📝 **CRUD Operations** - Create, Read, Update, and Delete snippets easily
🎯 **Responsive Design** - Works perfectly on all screen sizes

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build
```

### Preview Production Build

```bash
# Preview production build locally
npm run preview
```

## Usage

1. **Add a Snippet**: Click the floating `+` button in the bottom-right corner
2. **Edit a Snippet**: Click the edit icon (pen) on any snippet card
3. **Delete a Snippet**: Click the delete icon (trash) on any snippet card
4. **Add Comment to Line**: Click on any line of code to add or edit a comment
5. **Toggle Theme**: Click the sun/moon button in the header

## Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icon library
- **LocalStorage API** - Client-side data persistence

## Project Structure

```
snippet app in react/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header with theme toggle
│   │   ├── SnippetCard.jsx     # Individual snippet display
│   │   ├── SnippetModal.jsx    # Add/Edit snippet modal
│   │   └── CommentModal.jsx    # Edit comment modal
│   ├── utils/
│   │   └── syntaxHighlight.js  # Syntax highlighting logic
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── index.html                  # HTML entry point
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
└── postcss.config.js           # PostCSS configuration
```

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Original HTML Version

This React app is a conversion of the original HTML version (`snippetApp.html`), maintaining all functionality while adding the benefits of React's component-based architecture and better state management.
