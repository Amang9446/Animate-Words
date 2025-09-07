# Animate Words - React Native Quote Animation

A beautiful React Native app that showcases word-by-word animations for inspirational quotes. Each word animates with a smooth fade-in effect and upward glide motion, creating an engaging visual experience.

## 🎨 Demo

Check out the demo on Twitter: [https://x.com/Amang9446/status/1964624448918884691](https://x.com/Amang9446/status/1964624448918884691)

> "🎨 Been diving into animations in React Native lately
> I just built a component that animates quotes word by word.
>
> • Staggered animations with a smooth fade and upward glide.
> • Simple "Next" & "Previous" buttons for browsing quotes.
>
> Still learning, but super excited about how this turned out.
>
> 🚀 More to go"

## ✨ Features

- **Word-by-word Animation**: Each word in a quote animates individually with staggered timing
- **Smooth Transitions**: Fade-in effect combined with upward glide motion
- **Navigation Controls**: Simple "Next" and "Previous" buttons to browse through quotes
- **Responsive Design**: Clean, modern UI with glassmorphism effects
- **Performance Optimized**: Uses React Native's native driver for smooth 60fps animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (or Expo Go app)

### Installation

1. Clone the repository

   ```bash
   git clone <your-repo-url>
   cd animate-words
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the development server

   ```bash
   npx expo start
   ```

4. Open the app in your preferred environment:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app

## 🛠️ Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tools
- **TypeScript** - Type-safe JavaScript
- **React Native Animated API** - Smooth animations
- **Expo Router** - File-based routing

## 📱 How It Works

The app uses React Native's `Animated` API to create staggered animations:

1. **Quote Splitting**: Each quote is split into individual words
2. **Animation Values**: Each word gets its own `Animated.Value` starting at 0
3. **Staggered Timing**: Words animate with a 100ms delay between each
4. **Smooth Transitions**: Combines opacity and translateY transforms
5. **State Management**: Tracks current quote position and animation state

## 🎯 Key Components

- `AnimatedQuote.tsx` - Main component handling quote display and animations
- `quotes.ts` - Collection of inspirational quotes
- `app/index.tsx` - Main app screen

## 🔧 Customization

You can easily customize the app by:

- Adding more quotes in `content/quotes.ts`
- Adjusting animation timing in `AnimatedQuote.tsx`
- Modifying the visual styling in the StyleSheet
- Changing the animation effects (scale, rotation, etc.)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Add new quotes
- Improve animations
- Enhance the UI/UX
- Fix bugs or add features

## 📞 Contact

Follow the development journey on Twitter: [@Amang9446](https://x.com/Amang9446)

---

Built with ❤️ using React Native and Expo
