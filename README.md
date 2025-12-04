# 📝 Todo List App

A modern, responsive todo list application built with **React**, **TypeScript**, and **SCSS**. Clean design, smooth animations, and essential features for effective task management.

![Todo List Preview](public/favicon.svg)

## 🚀 Features

- ✅ **Add new tasks** - Create tasks with a clean, intuitive form
- 🔍 **Search tasks** - Find tasks quickly with real-time search
- ✏️ **Toggle completion** - Mark tasks as done/undone with smooth animations
- 🗑️ **Delete tasks** - Remove individual tasks or clear all at once
- 💾 **Persistent storage** - Tasks are saved to localStorage automatically
- 📱 **Responsive design** - Works perfectly on desktop and mobile
- ⚡ **Smooth animations** - Delightful micro-interactions and transitions

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript
- **Styling:** SCSS with CSS Modules
- **Build Tool:** Vite
- **Code Quality:** ESLint, TypeScript strict mode
- **Icons:** Custom SVG icons
- **Fonts:** Inter (Google Fonts)

## 📦 Installation

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd todo-list
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start development server:**

   ```bash
   npm run dev
   ```

4. **Build for production:**

   ```bash
   npm run build
   ```

## 📋 Ready for Deployment Checklist

Before deploying to Vercel, make sure you have:

- [x] ✅ **Code pushed to GitHub** - Vercel needs access to your repository
- [x] ✅ **Build working locally** - Run `npm run build` to verify
- [x] ✅ **No TypeScript errors** - Project compiles successfully
- [x] ✅ **Dependencies installed** - All packages in package.json
- [x] ✅ **Environment ready** - Node.js 18+ recommended

**Quick setup for GitHub:**

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit: Todo List App"

# Add your GitHub repository
git remote add origin https://github.com/yourusername/todo-list.git
git branch -M main
git push -u origin main
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── TodoForm/          # Add new tasks
│   ├── TodoSearch/        # Search functionality
│   ├── TodoSummary/       # Task counter and delete all
│   ├── TodoList/          # Task list container
│   └── TodoItem/          # Individual task component
├── styles/                # Global styles and variables
├── types/                 # TypeScript type definitions
└── App.tsx               # Main application component
```

## 🎨 Design Features

- **Clean UI** - Minimalist design focused on usability
- **CSS Modules** - Scoped styling to prevent conflicts
- **Custom Variables** - Consistent colors and spacing
- **Responsive Layout** - Adaptive design for all screen sizes
- **Smooth Animations** - Task deletion and state transitions
- **Accessibility** - Proper ARIA labels and keyboard navigation

## 🚀 Deployment

### Vercel (Recommended) ⭐

**Option 1: GitHub Integration (Easiest)**

1. Push your code to GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign up/login
3. Click "New Project" → "Import Git Repository"
4. Select your todo-list repository
5. Vercel will automatically detect Vite and configure:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Click "Deploy" - done! ✨

**Option 2: CLI Deployment**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from project root
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name: todo-list
# - Directory: ./
# - Auto-detected settings? Y
```

**Your app will be live at:** `https://todo-list-[random].vercel.app`

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d dist"`
3. Run: `npm run build && npm run deploy`

## 📱 Usage

1. **Add Task:** Type in the input field and click "Add" or press Enter
2. **Search:** Use the search bar to filter tasks by title
3. **Complete:** Check the checkbox to mark tasks as done
4. **Delete:** Click the × button to remove individual tasks
5. **Clear All:** Use "Delete All" to remove all tasks at once

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- **TypeScript** - Full type safety
- **ESLint** - Code linting and formatting
- **Strict Mode** - Enhanced error checking
- **CSS Modules** - Modular styling approach

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎯 Future Enhancements

- [ ] Task filters (All/Active/Completed)
- [ ] Drag & drop reordering
- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Dark/light theme toggle
- [ ] Export tasks to JSON/CSV
- [ ] Task priority levels
- [ ] Keyboard shortcuts

---

**Built with ❤️ using React and TypeScript**
