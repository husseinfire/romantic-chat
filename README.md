# 💕 Romantic Chat - Interactive Web Page

A funny romantic interactive web page built with React, Tailwind CSS, and Framer Motion.

## Features

- **Spanish Intro Screen**: Asks "¿Me darías un beso antes del chat? 😳💋"
- **Escaping "No" Button**: Automatically runs away from the mouse cursor with funny animations
- **Smooth Transitions**: Animated transition from intro to chat screen
- **Romantic Chat**: Simulates a funny romantic conversation with song lyrics
- **Background Music**: Plays "Tú Me Lo Haces Fácil" by María Becerra
- **Glassmorphism Design**: Modern glass-effect cards with soft pink/red gradient background
- **Floating Hearts**: Animated floating hearts in the background
- **Framer Motion Animations**: Pulse, bounce, float, hover, and smooth transitions
- **Fully Responsive**: Works on desktop and mobile devices
- **"Hablar con la canción" Button**: Triggers a funny romantic popup

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown in the terminal (usually `http://localhost:5173`)

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
romantic-chat/
├── public/
│   └── tu-me-lo-haces-facil.m4a  # Background music
├── src/
│   ├── App.jsx                    # Main component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## How It Works

1. **Intro Screen**: Shows the Spanish question with "Sí 💘" and "No 😭" buttons
2. **Escaping Button**: The "No" button tracks mouse position and runs away when the cursor gets close
3. **Chat Screen**: After clicking "Sí", transitions to a romantic chat interface
4. **Song Replies**: The chat bot replies with lyrics from the song as if the song is talking to you
5. **Music**: Background music starts when you click "Hablar con la canción 🎤"

## Customization

- Change the music file in `public/` folder
- Modify song replies in `src/App.jsx` (songReplies array)
- Adjust colors in Tailwind classes
- Customize animations in Framer Motion components

Enjoy the romantic experience! 💕
