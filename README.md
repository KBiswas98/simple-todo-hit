# Simple Todo App

A modern, feature-rich todo application built with React, TypeScript, and Vite. This app provides an intuitive interface for managing tasks with status tracking, search, filtering, and local storage persistence.

## 🚀 Features

### Core Functionality
- **Create Todos**: Add new tasks with title and description
- **Edit Todos**: Update existing todos and change their status
- **Delete Todos**: Remove tasks you no longer need
- **Status Management**: Organize todos into three statuses:
  - **Pending**: Newly created tasks
  - **In Progress**: Tasks currently being worked on
  - **Completed**: Finished tasks

### User Interface
- **Search**: Real-time search across all todos by title and description
- **Filtering**: Filter todos by:
  - All todos
  - Completed only
  - Incomplete only (Pending + In Progress)
- **Accordion Sections**: Todos are grouped by status in collapsible accordion sections
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Floating Action Button**: Quick access to create new todos

### Technical Features
- **PWA Support**: Installable as a Progressive Web App with offline capabilities
- **Local Storage**: All todos are persisted in browser's local storage
- **Smooth Animations**: Enhanced UX with Motion animations
- **Type-Safe**: Built with TypeScript for better developer experience

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Motion** - Animation library
- **Iconify** - Icon library
- **date-fns** - Date utilities
- **Vite PWA Plugin** - Progressive Web App support

## 📁 Project Structure

```
src/
├── features/
│   └── todos/              # Todo feature module
│       ├── components/      # Reusable UI components
│       │   ├── AppBar.tsx
│       │   ├── FilterBar.tsx
│       │   ├── SearchBar.tsx
│       │   ├── Select.tsx
│       │   ├── TodoCards.tsx
│       │   └── ...
│       ├── context/        # State management
│       │   ├── TodosContext.tsx
│       │   ├── todos.reducer.ts
│       │   └── useTodos.ts
│       ├── sections/       # Feature screens
│       │   ├── TodoApp.tsx
│       │   ├── TodoListScreen.tsx
│       │   └── TodoFormScreen.tsx
│       ├── todos.type.ts   # TypeScript types
│       ├── todos.const.ts  # Constants
│       ├── todos.util.ts   # Utility functions
│       └── index.ts        # Feature exports
├── components/             # Shared components
└── App.tsx                 # Root component
```

## 🏃 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 📱 Usage

1. **View Todos**: The main screen displays all todos grouped by status in accordion sections
2. **Search**: Use the search bar to filter todos by keywords
3. **Filter**: Use the filter dropdown to show all, completed, or incomplete todos
4. **Add Todo**: Click the floating action button (+) to create a new todo
5. **Edit Todo**: Click the edit icon on any todo card to modify it
6. **Toggle Status**: Click the checkmark icon to toggle between statuses
7. **Delete Todo**: Click the trash icon in edit mode to delete a todo

## 💾 Data Persistence

Todos are automatically saved to browser's local storage using the key `simple-todo-app.todos.v1`. Your data persists across browser sessions.

## 🎨 Architecture Highlights

- **Feature-Driven Structure**: Code is organized by features for better maintainability
- **Context API**: State management using React Context with reducer pattern
- **Component Composition**: Reusable components following composition patterns
- **Type Safety**: Full TypeScript coverage with strict types
- **Separation of Concerns**: Clear separation between UI, state, and business logic

## 📝 Development

### Code Style
- Uses ESLint for code quality
- TypeScript strict mode enabled
- Feature-driven architecture pattern

### Key Design Decisions
- **Local Storage**: Chosen for simplicity and offline-first approach
- **Context API**: Lightweight state management without external dependencies
- **Accordion UI**: Better organization for multiple status categories
- **PWA**: Enhanced mobile experience with installability
# simple-todo-app
