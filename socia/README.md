# Socia - Mobile Social Application

A modern, feature-rich mobile application built with **React Native** and **Expo** featuring three main tabs with smooth navigation, post creation, and a beautiful user interface.

![App Banner](./images/WhatsApp%20Image%202025-12-04%20at%2015.06.25_a536c408.jpg)

## 📱 Screenshots

<div align="center">
  <img src="./images/WhatsApp%20Image%202025-12-04%20at%2015.06.25_a536c408.jpg" width="200" alt="Feed Screen"/>
  <img src="./images/WhatsApp%20Image%202025-12-04%20at%2015.06.25_bce0991d.jpg" width="200" alt="Gallery Screen"/>
  <img src="./images/WhatsApp%20Image%202025-12-04%20at%2015.06.25_c95b9b1d.jpg" width="200" alt="Profile Screen"/>
  <img src="./images/WhatsApp%20Image%202025-12-04%20at%2015.06.26_0b4c6be9.jpg" width="200" alt="Create Post"/>
</div>

---

## ✨ Features

### 📰 **Feed Tab**
- 📝 **Create Posts**: Floating action button to create new posts
- 💬 **Dynamic Feed**: Browse through text posts from various users
- ❤️ **Like & Engage**: Interactive like buttons with real-time counts
- 🔄 **Pull to Refresh**: Refresh feed content with a simple pull gesture
- 👤 **User Avatars**: Colorful avatars with user initials
- 📊 **Engagement Metrics**: View likes and comments count
- 🟢 **Your Posts**: Posts you create are highlighted with a green avatar

### 🖼️ **Gallery Tab (Description)**
- 🌍 **Beautiful Images**: High-quality images from around the world
- 🎨 **8 Categories**: Nature, Urban, Abstract, Architecture, Wildlife, Portrait, Street, Minimalist
- 👨‍🎨 **Photographer Credits**: See who captured each image
- 📝 **Rich Descriptions**: Detailed and engaging image descriptions
- 🔢 **Image Metadata**: View image ID, category, and author information
- 🔄 **Discover More**: Load new random images with one tap
- ⚡ **Loading States**: Smooth loading indicators and error handling

### 👤 **Profile Tab**
- ✏️ **Editable Profile**: Edit your personal information
- 📋 **Multiple Fields**:
  - Full Name (required)
  - Registration Number (required)
  - Email Address
  - Phone Number
  - Department
  - Bio (multiline)
- 💾 **Save Changes**: Save or cancel edits
- 🎨 **Dynamic Avatar**: Avatar updates with your initials
- 📸 **Camera Button**: Edit mode shows camera icon for avatar changes
- ✅ **Form Validation**: Ensures required fields are filled

### 🔐 **Authentication (Optional)**
- 🔑 **Google Sign-In**: Simulated authentication flow
- ⏭️ **Skip Option**: Access app without authentication
- 🎯 **Feature Showcase**: Beautiful onboarding screen
- 📜 **Terms & Privacy**: User agreement acknowledgment

---

## 🎨 Design Features

- 🌙 **Dark Mode Support**: Automatic theme switching
- 📱 **Responsive Design**: Works on all screen sizes
- ✨ **Modern UI**: Card-based layouts with shadows and animations
- 🎯 **Haptic Feedback**: Tactile feedback on tab navigation
- 🔄 **Smooth Animations**: Transitions and micro-interactions
- 🎨 **Consistent Theming**: Unified color scheme throughout
- ⚡ **Loading Indicators**: Visual feedback for async operations
- ⚠️ **Error Handling**: User-friendly error messages with retry options

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Expo Go app (for testing on physical devices)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd socia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - **Android**: Press `a` or scan QR code with Expo Go
   - **iOS**: Press `i` or scan QR code with Camera app
   - **Web**: Press `w` to open in browser

---

## 📂 Project Structure

```
socia/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Tab navigation configuration
│   │   ├── index.tsx          # Feed Tab (with post creation)
│   │   ├── description.tsx    # Gallery Tab (image viewer)
│   │   └── profile.tsx        # Profile Tab (editable)
│   ├── _layout.tsx            # Root layout
│   ├── auth.tsx               # Authentication screen
│   └── modal.tsx              # Modal example
├── components/
│   ├── themed-text.tsx        # Themed text component
│   ├── themed-view.tsx        # Themed view component
│   ├── ui/
│   │   └── icon-symbol.tsx    # Icon component
│   └── ...
├── constants/
│   └── theme.ts               # Theme configuration
├── hooks/
│   └── use-color-scheme.ts    # Color scheme hook
├── assets/                    # Images and assets
├── images/                    # App screenshots
├── package.json
└── app.json
```

---

## 🔧 Technologies Used

- **React Native** - Mobile framework
- **Expo** - Development platform and tooling
- **TypeScript** - Type safety and better DX
- **Expo Router** - File-based routing system
- **Expo Image** - Optimized image component
- **React Navigation** - Tab and stack navigation
- **Picsum Photos API** - Random image provider

---

## 📱 Key Features Breakdown

### Post Creation
- Floating action button (FAB) design
- Modal dialog with text input
- Keyboard-aware layout
- Form validation
- Success feedback
- Posts appear at top of feed

### Image Gallery
- API integration with Picsum Photos
- Category-based organization
- Photographer attribution
- Enhanced metadata display
- Loading and error states
- Refresh functionality

### User Profile
- Edit/view mode toggle
- Multiple input fields
- Form validation
- Dynamic avatar generation
- Theme-aware styling
- Save/cancel actions

---

## 🎯 Usage Guide

### Creating a Post
1. Open the **Feed** tab
2. Tap the blue **"+"** button (bottom-right)
3. Write your post in the text area
4. Tap **"Post"** to publish or **"Cancel"** to discard
5. Your post appears at the top with a green avatar!

### Exploring Images
1. Open the **Gallery** tab
2. View the current image with its details
3. Read the description and metadata
4. Tap **"Discover New Image"** to load another
5. Enjoy beautiful photography from around the world!

### Editing Profile
1. Open the **Profile** tab
2. Tap the **pencil icon** (top-right) to edit
3. Fill in your information
4. Tap **"Save Changes"** to save or **"Cancel"** to discard
5. Watch your avatar update with your initials!

---

## 🌟 Highlights

✅ **Three main tabs** with smooth navigation  
✅ **Post creation** with floating action button  
✅ **API integration** for beautiful images  
✅ **Editable user profile** with validation  
✅ **Optional authentication** screen  
✅ **Dark mode support** throughout  
✅ **Pull-to-refresh** functionality  
✅ **Loading indicators** and error handling  
✅ **Modern, clean UI** with animations  
✅ **TypeScript** for type safety  
✅ **Responsive design** for all devices  

---

## 🎨 Color Scheme

The app uses a dynamic color scheme that adapts to light and dark modes:

- **Primary Color**: Blue (#007AFF)
- **Success Color**: Green (#4CAF50)
- **Error Color**: Red (#FF4444)
- **Background (Light)**: White (#FFFFFF)
- **Background (Dark)**: Dark Gray (#1A1A1A)

---

## 📝 API Integration

### Picsum Photos API
- **Endpoint**: `https://picsum.photos`
- **Purpose**: Fetch random high-quality images
- **Features**:
  - Random image selection
  - Image metadata (ID, author, URL)
  - High-resolution downloads
  - No authentication required

---

## 🔐 Authentication

The app includes an optional authentication screen that can be integrated with:
- Google Sign-In
- Facebook Login
- Firebase Authentication
- Auth0
- Expo Auth Session
- Custom authentication providers

Currently implemented as a simulation for demonstration purposes.

---

## 🚧 Future Enhancements

- [ ] Persistent storage (AsyncStorage/SQLite)
- [ ] Real authentication integration
- [ ] User-generated content with images
- [ ] Comments on posts
- [ ] Follow/unfollow users
- [ ] Push notifications
- [ ] Share functionality
- [ ] Image upload for posts
- [ ] Search functionality
- [ ] User profiles for other users
- [ ] Analytics and insights

---

## 🐛 Troubleshooting

### App won't start?
```bash
npx expo start -c
```

### Dependencies issues?
```bash
rm -rf node_modules
npm install
```

### Port already in use?
```bash
npx expo start --port 8081
```

### Clear cache
```bash
npm start -- --clear
```

---

## 📄 License

This project is created for educational purposes.

---

## 👨‍💻 Development

Built with ❤️ using React Native and Expo

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator (Mac only)
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

## 📧 Contact

For questions or feedback, please reach out through the repository issues.

---

## 🙏 Acknowledgments

- **Expo Team** - For the amazing development platform
- **React Native Community** - For continuous support and resources
- **Picsum Photos** - For providing beautiful free images
- **All Contributors** - Thank you for your contributions!

---

<div align="center">
  <strong>⭐ Star this repo if you find it helpful! ⭐</strong>
  <br><br>
  Made with 💙 by the Socia Team
</div>
