# Counter Application

A simple and elegant React counter application built with modern React hooks and functional components.

## 📋 Project Overview

This is a basic counter application that demonstrates fundamental React concepts including:
- **React Hooks**: Uses `useState` for state management
- **Functional Components**: Built with functional React components
- **Event Handling**: Button click events for counter operations
- **Styling**: CSS modules for component styling

## ✨ Features

- **Increment**: Increase the counter by 1
- **Decrement**: Decrease the counter by 1
- **Reset**: Reset the counter back to 0
- **Real-time Display**: Live counter value display

## 🛠️ Tech Stack

- **React**: v19.2.0
- **React DOM**: v19.2.0
- **React Scripts**: v5.0.1
- **Testing Library**: Jest and React Testing Library
- **Build Tool**: Create React App

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher recommended)
- npm or yarn package manager

### Setup Steps

1. **Clone or navigate to the project**
   ```bash
   cd counter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🚀 Usage

### Start Development Server
```bash
npm start
```
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser. The page will reload when you make changes.

### Build for Production
```bash
npm run build
```
Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

### Run Tests
```bash
npm test
```
Launches the test runner in interactive watch mode. Tests are located in files with a `.test.js` suffix.

## 📁 Project Structure

```
counter/
├── public/
│   ├── index.html          # Main HTML template
│   ├── manifest.json       # PWA manifest
│   └── robots.txt          # SEO robots configuration
├── src/
│   ├── App.js              # Main App component
│   ├── App.css             # App styling
│   ├── Count.js            # Counter component with logic
│   ├── Count.css           # Counter component styling
│   ├── index.js            # React entry point
│   ├── index.css           # Global styling
│   ├── setupTests.js       # Test configuration
│   ├── reportWebVitals.js  # Performance monitoring
│   └── App.test.js         # App component tests
├── package.json            # Project dependencies and scripts
└── README.md               # This file
```

## 🧩 Component Details

### Count Component
The main counter component located in `src/Count.js`:
- Manages counter state using `useState` hook
- Provides three operations:
  - `inc()`: Increments counter
  - `decre()`: Decrements counter
  - `reset()`: Resets counter to 0
- Renders the current count and action buttons

### App Component
Wrapper component that renders the Count component with shared styling and layout.

## 🧪 Testing

The project includes test files:
- `App.test.js`: Tests for the App component
- `setupTests.js`: Test environment configuration

Run tests with `npm test` to validate functionality.

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run development server on port 3000 |
| `npm build` | Create optimized production build |
| `npm test` | Run test suite in watch mode |
| `npm eject` | Eject from Create React App (irreversible) |

## 📝 Browser Support

The project supports:
- Production: >0.2%, not dead, not op_mini all
- Development: Latest Chrome, Firefox, and Safari versions

## 🚀 Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm start`
3. Open browser to [http://localhost:3000](http://localhost:3000)
4. Click the buttons to increment, decrement, or reset the counter

## 📄 License

This project is open source and available for educational purposes.

## 💡 Future Enhancements

Potential improvements for this project:
- Add step size customization
- Persist counter value to localStorage
- Add animation effects
- Theme switching (dark/light mode)
- Counter history tracking
- Keyboard shortcuts support

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements.

---

**Happy Counting! 🎉**
