# RAG-Powered News Chatbot Frontend

A React frontend for the RAG-powered news chatbot with clean UI and real-time chat functionality.

## Tech Stack

- **Frontend**: React 18 + SCSS
- **HTTP Client**: Axios
- **Session Management**: UUID v4
- **Styling**: SCSS with responsive design
- **Build Tool**: Create React App

## Features

- 💬 Real-time chat interface
- 🔄 Session management with reset functionality
- 📱 Responsive design for mobile and desktop
- ⚡ Typing indicators and loading states
- 🎨 Modern UI with smooth animations
- 📝 Chat history persistence
- ⚠️ Error handling with user feedback

## Setup Instructions

### 1. Prerequisites

- Node.js 16+ and npm
- Backend server running on `http://localhost:5000`

### 2. Installation

```bash
# Clone repository
git clone <repository-url>
cd rag-chatbot-frontend

# Install dependencies
npm install
```

### 3. Environment Configuration

Create `.env` file for custom API URL (optional):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start Development Server

```bash
# Start React development server
npm start
```

Application will open at `http://localhost:3000`

### 5. Build for Production

```bash
# Create production build
npm run build

# Serve production build locally (optional)
npx serve -s build
```

## Component Architecture

```
App.js (Main Component)
├── Header (App title and description)
├── Chat Container
│   ├── Chat Header (Session info, reset button)
│   ├── Error Banner (Conditional error display)
│   ├── Messages Container
│   │   ├── Message Components (User/Bot messages)
│   │   └── Typing Indicator (Loading state)
│   └── Input Container
│       ├── Textarea (Message input)
│       └── Send Button
└── Footer (App information)
```

## UI/UX Features

### Chat Interface
- **Message Bubbles**: Distinct styling for user (blue) and bot (gray) messages
- **Timestamps**: Time display for each message
- **Typing Animation**: 3-dot loading indicator while bot responds
- **Auto-scroll**: Automatic scroll to newest messages
- **Error States**: Visual feedback for failed requests

### Responsive Design
- **Desktop**: Optimized for larger screens with max-width container
- **Tablet**: Adjusted padding and font sizes
- **Mobile**: Touch-friendly interface with optimized layouts
- **Accessibility**: Proper focus states and keyboard navigation

### Session Management
- **Auto-creation**: New session created on app load
- **Session Display**: Shortened session ID shown in header
- **Reset Functionality**: Clear chat and create new session
- **History Persistence**: Messages survive page refreshes

## SCSS Architecture

### Variables and Theming
```scss
// Color palette
$primary-color: #2563eb;      // Blue theme
$success-color: #10b981;      // Success states
$error-color: #ef4444;        // Error states
$gray-scale: #f8fafc to #111827; // Neutral grays

// Design tokens
$border-radius: 8px;
$shadow: 0 1px 3px rgba(0,0,0,0.1);
$transitions: 0.2s ease;
```

### Component Styling
- **BEM Methodology**: Block, Element, Modifier naming
- **Mobile-first**: Responsive breakpoints with media queries
- **CSS Grid/Flexbox**: Modern layout techniques
- **Smooth Animations**: Transitions for interactions and state changes

## API Integration

### HTTP Requests
```javascript
// Session creation
POST /api/session
Response: { sessionId: "uuid" }

// Send message
POST /api/chat
Body: { sessionId: "uuid", message: "text" }
Response: { response: "bot reply" }

// Get history
GET /api/history/:sessionId
Response: { history: [...messages] }

// Clear session
DELETE /api/history/:sessionId
Response: { success: true }
```

### Error Handling
- **Network Errors**: User-friendly error messages
- **API Failures**: Fallback responses and retry options
- **Session Errors**: Automatic session recreation
- **Validation**: Input validation and sanitization

## State Management

### React Hooks Used
- `useState`: Component state management
- `useEffect`: Side effects and lifecycle methods
- `useRef`: DOM references and scroll management

### State Structure
```javascript
{
  sessionId: "uuid",           // Current session identifier
  messages: [...],             // Chat message history
  inputMessage: "string",      // Current input text
  isLoading: boolean,          // Request in progress
  error: "string" | null       // Error message display
}
```

## Performance Optimizations

### React Optimizations
- **Conditional Rendering**: Components only render when needed
- **Event Debouncing**: Prevent rapid API calls
- **Efficient Re-renders**: Minimal state updates
- **Memory Management**: Proper cleanup in useEffect

### UX Optimizations
- **Optimistic Updates**: User messages appear immediately
- **Loading States**: Clear feedback during API calls
- **Smooth Scrolling**: Animated scroll to new messages
- **Keyboard Shortcuts**: Enter to send, Shift+Enter for new line

## Responsive Breakpoints

```scss
// Mobile phones
@media (max-width: 480px) { ... }

// Tablets
@media (max-width: 768px) { ... }

// Desktop
@media (min-width: 769px) { ... }
```

## Accessibility Features

- **Semantic HTML**: Proper heading structure and landmarks
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant color schemes
- **Screen Reader Support**: Proper ARIA labels

## Deployment

### Netlify Deployment
```bash
# Build the project
npm run build

# Deploy to Netlify
# Upload the build folder or connect GitHub repository
```

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
REACT_APP_API_URL=https://your-backend-url.com/api
```

### Environment Variables for Production
```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## File Structure

```
src/
├── App.js              # Main React component
├── App.scss           # Main styling file
├── index.js           # React DOM entry point
└── index.css          # Global CSS styles

public/
├── index.html         # HTML template
├── manifest.json      # PWA manifest
└── favicon.ico        # App icon
```

## Browser Support

- **Chrome**: 88+
- **Firefox**: 85+
- **Safari**: 14+
- **Edge**: 88+

## Development Workflow

### Available Scripts
```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run test suite
npm run eject      # Eject from Create React App
```

### Code Quality
- **ESLint**: Code linting with React rules
- **Prettier**: Code formatting (recommended)
- **PropTypes**: Type checking for props (if needed)

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend has CORS enabled
   - Check API_URL environment variable

2. **Build Failures**
   ```bash
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **API Connection Issues**
   - Verify backend server is running
   - Check network requests in browser DevTools

4. **Styling Issues**
   - Ensure SCSS compilation is working
   - Check browser compatibility

## Performance Monitoring

- **React DevTools**: Component performance profiling
- **Lighthouse**: Web performance auditing
- **Network Tab**: API request monitoring
- **Console Logs**: Error tracking and debugging

## Future Enhancements

- **WebSocket Integration**: Real-time streaming responses
- **PWA Features**: Offline support and app installation
- **Theme Switching**: Dark/light mode toggle
- **Message Search**: Search through chat history
- **Export Functionality**: Download chat transcripts
- **Voice Input**: Speech-to-text integration
- **Rich Media**: Support for images and links in responses