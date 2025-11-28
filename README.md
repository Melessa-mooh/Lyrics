# Complete the Lyrics

A React app for composing songs collaboratively with multiple singers. Each singer can add lyric lines with their own color coding.

## Features

- **Multi-Singer Support**: Choose between 4 different singers (color-coded)
- **Real-time Composition**: Add lyrics in real-time with immediate feedback
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Tailwind CSS**: Modern, utility-first styling
- **Keyboard Support**: Press Enter to quickly add new lines

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v10 or higher)

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

To run the development server:

```bash
npm run dev
```

The app will automatically open in your browser at `http://localhost:5173`

### Build

To create a production build:

```bash
npm run build
```

### Preview

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
├── main.jsx          # React application entry point
├── App.jsx           # Main application component
└── index.css         # Global styles with Tailwind CSS
```

## Technologies Used

- **React 18**: UI library for building interactive components
- **Vite**: Fast and modern build tool
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS & Autoprefixer**: CSS processing

## How to Use

1. Select a singer by clicking their button at the top
2. Type a lyric line in the input field
3. Press Enter or click "Add Line" to add the lyric to the song
4. Switch singers and repeat to build your collaborative song
5. Watch your song grow in the display area below

## License

MIT
