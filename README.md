# To-Do App

A modern, responsive to-do application built with React and Vite. Features optional user authentication and full task management capabilities.

## Features

- **Optional User Authentication** - Sign up and login (not required to use the app)
- **Task Management** - Add, edit, delete, and mark tasks as complete
- **Local Storage** - All data persists in your browser
- **Responsive Design** - Works on desktop and mobile devices
- **Modern UI** - Clean, intuitive interface with smooth animations
- **Task Organization** - Separate active and completed tasks
- **Real-time Updates** - Instant feedback for all actions

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd to-do-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Without Authentication (Guest Mode)
- Simply start adding tasks immediately
- All tasks are saved locally in your browser
- Perfect for quick task management

### With Authentication
- Click "Sign Up" to create an account
- Or click "Login" if you already have an account
- Your tasks will be associated with your account
- Data persists across different devices (if using the same browser)

### Task Management
- **Add Task**: Type in the input field and click "Add Task" or press Enter
- **Edit Task**: Click the edit button (pencil icon) on any task
- **Complete Task**: Check the checkbox next to any task
- **Delete Task**: Click the delete button (trash icon) on any task
- **Clear Completed**: Click "Clear All" to remove all completed tasks

## Technical Details

- **Frontend**: React 18 with Hooks
- **Build Tool**: Vite
- **Styling**: CSS3 with modern features
- **Icons**: Lucide React
- **State Management**: React Context API
- **Data Persistence**: Local Storage
- **Responsive**: Mobile-first design

## Project Structure

```
src/
├── components/
│   ├── AuthSection.jsx    # Authentication UI
│   ├── TaskForm.jsx       # Add new tasks
│   ├── TaskItem.jsx       # Individual task component
│   └── TaskList.jsx       # List of all tasks
├── contexts/
│   ├── AuthContext.jsx    # Authentication state management
│   └── TaskContext.jsx    # Task state management
├── App.jsx               # Main application component
├── main.jsx             # Application entry point
└── index.css            # Global styles
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.





