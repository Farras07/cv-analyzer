# AI Resume Analyzer - React Frontend

A modern React + Vite frontend for the AI CV/Resume Analyzer application.

## Features

- 🎨 Beautiful, responsive UI with modern design
- 📄 PDF resume upload with drag-and-drop support
- 🤖 Real-time analysis with AI insights
- 📊 Comprehensive analysis reports with scores and recommendations
- 💡 Keyword extraction and suggestions
- ⚡ Fast development with Vite
- 📱 Fully responsive design

## Prerequisites

- Node.js 16+ and npm (or yarn)

## Installation

1. Navigate to the templates folder:
```bash
cd templates
```

2. Install dependencies:
```bash
npm install
```

## Development

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

To build for production:

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## Preview

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ResumeUploader.jsx      # File upload component
│   ├── AnalysisResults.jsx     # Results display component
│   └── LoadingSpinner.jsx      # Loading indicator
├── App.jsx                      # Main application component
├── App.css                      # App styles
├── main.jsx                     # React entry point
└── index.css                    # Global styles
```

## Features

### Resume Upload
- Drag and drop PDF files
- Single file upload with preview
- File size information

### Analysis Results
- Overall score display with visual indicator
- Summary of the resume
- Strengths identification
- Areas for improvement
- Keyword extraction
- Personalized recommendations
- Additional analysis data

### API Integration
- Connects to backend API at `http://localhost:8000`
- Sends resume PDF to `/analyze` endpoint
- Displays results in real-time

## Configuration

The application uses Vite for fast development. Key configuration:

- **Port**: 5173 (development)
- **API Proxy**: Configured to proxy API requests to `http://localhost:8000`
- **React Plugin**: Using `@vitejs/plugin-react`

## Styling

The application uses modern CSS with:
- CSS custom properties for theme colors
- Flexbox and CSS Grid layouts
- Smooth animations and transitions
- Mobile-responsive design
- Gradient backgrounds

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Deployment

For production deployment:

1. Build the application:
```bash
npm run build
```

2. The `dist/` folder contains the optimized build
3. Configure your backend to serve the frontend files
4. Update API endpoints if needed in production

## Environment Setup

To customize API endpoints, you can modify the proxy configuration in `vite.config.js`:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically use the next available port.

### CORS Issues
Ensure your backend has CORS properly configured for the frontend URL.

### Connection to Backend
Verify that:
- Backend server is running on `http://localhost:8000`
- `/analyze` endpoint exists and accepts POST requests with file uploads
- CORS headers are properly set

## Dependencies

- **react**: ^18.2.0 - UI library
- **react-dom**: ^18.2.0 - React DOM rendering
- **axios**: ^1.6.0 - HTTP client for API requests

## Development Dependencies

- **vite**: ^5.0.1 - Build tool and dev server
- **@vitejs/plugin-react**: ^4.2.1 - React support for Vite
- **@types/react**: ^18.2.43 - React TypeScript definitions
- **@types/react-dom**: ^18.2.17 - React DOM TypeScript definitions

## License

MIT
