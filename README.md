# Task Manager - React Single Page Application

A modern, responsive task management application built with React. This SPA allows you to create, update, delete, and organize your tasks efficiently.

## Features

✨ **Core Functionality**
- ✅ Add new tasks with form validation
- ✏️ Edit tasks inline (double-click or use edit button)
- 🗑️ Delete tasks with instant removal
- ✓ Mark tasks as completed
- 💾 Persistent storage using localStorage
- 🔍 Filter tasks (All, Active, Completed)
- 📊 Real-time task statistics
- ⏰ Task creation timestamps

## Technical Stack

- **React 18.2.0** - UI library
- **React Hooks** - State management (useState, useEffect)
- **CSS3** - Responsive styling with Flexbox and Grid
- **localStorage** - Client-side data persistence
- **react-scripts** - Build and development tools

## Project Structure

```
experiment 3/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx    # Form for adding tasks
│   │   ├── TaskList.jsx    # Container for tasks
│   │   └── TaskItem.jsx    # Individual task component
│   ├── App.jsx             # Main application component
│   ├── App.css             # Application styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json            # Project dependencies
└── README.md               # This file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to the project directory**
   ```bash
   cd "experiment 3"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to that URL

## Usage Guide

### Adding a Task
1. Enter a task title in the input field (minimum 3 characters)
2. Click "+ Add Task" or press Enter
3. The task appears at the top of your task list

### Managing Tasks

**Mark as Complete**: Click the checkbox next to a task
**Edit a Task**: 
   - Double-click on the task text, or
   - Click the edit button (✎)
   - Make changes and press Enter or click save (✓)

**Delete a Task**: Click the delete button (✕)

### Filtering Tasks
- **All Tasks**: View all tasks
- **Active**: View only incomplete tasks
- **Completed**: View only completed tasks

### Stats Dashboard
- **Total**: Count of all tasks
- **Active**: Count of incomplete tasks
- **Completed**: Count of completed tasks

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject (one-way operation, not recommended)
npm eject
```

## Data Persistence

Your tasks are automatically saved to the browser's localStorage. This means:
- ✅ Tasks persist after you close the browser
- ✅ Tasks exist even if you refresh the page
- ⚠️ Data is local to this device and browser
- ⚠️ Clearing browser data will delete tasks

## Responsive Design

The application is fully responsive with optimized layouts for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (480px - 767px)
- Small Mobile (< 480px)

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Component Architecture

### App.jsx
Main component handling:
- State management for tasks
- localStorage sync
- Filter logic
- Task CRUD operations

### TaskForm.jsx
Handles:
- User input for new tasks
- Form validation
- Error messages

### TaskList.jsx
Displays:
- Filtered list of tasks
- Empty state message

### TaskItem.jsx
Features:
- Inline editing
- Checkbox toggle
- Delete/edit buttons
- Completion status styling

## Styling Highlights

- **Modern Gradient Background**: Purple gradient theme
- **Interactive Elements**: Smooth transitions and hover effects
- **Visual Feedback**: Color-coded status indicators
- **Mobile-First Approach**: Responsive CSS Grid and Flexbox
- **Accessibility**: Semantic HTML and keyboard navigation support

## Future Enhancement Ideas

- 📅 Due dates for tasks
- 🏷️ Task categories/tags
- 🎨 Customizable themes
- 📱 PWA support
- ☁️ Cloud sync
- 🔐 User authentication
- 📦 Task import/export

## Troubleshooting

**npm install fails**
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and package-lock.json
- Run npm install again

**Port 3000 already in use**
- The app will prompt to use a different port
- Or specify a port: `PORT=3001 npm start`

**Tasks not persisting**
- Check browser's localStorage is enabled
- Open DevTools > Application > LocalStorage to verify

**Styling not appearing**
- Hard refresh browser (Ctrl+F5 or Cmd+Shift+R)
- Clear browser cache

## License

This project is free to use for personal and educational purposes.

## Support

For issues or questions, check the component files or review the inline code comments.

---

Built with ❤️ using React
