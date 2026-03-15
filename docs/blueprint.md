# **App Name**: Basair

## Core Features:

- Wisdom & Quote Browser: Browse and view a collection of traditional Arabic wisdom, inspirational quotes, and proverbs with author attribution. Supports favoriting and sharing.
- Dream Interpretation Browser: Access and view detailed dream interpretations based on classical Islamic scholars (e.g., Ibn Sirin, Al-Nabulsi) with source notation. Supports favoriting and sharing.
- Unified Search: Instantly search across all available wisdom, quotes, and dream interpretations using a debounced search input.
- Personalized Favorites: Save and manage preferred wisdom or dream interpretations to a local storage for quick access, with options to remove individual items or clear all.
- Dynamic Display Settings: Customize the application's appearance by adjusting font size (small, medium, large) and toggling between light and dark modes, with settings saved locally.
- Progressive Web App (PWA) Functionality: Ensure the application is installable on devices and offers basic offline support through a manifest.json and Service Worker for enhanced accessibility and performance.
- AdMob Integration: Integrate Google AdMob to display banner ads at the bottom of screens and optional interstitial ads after a set number of visits, controlled by JavaScript logic.

## Style Guidelines:

- The palette is inspired by natural and spiritual themes. Primary actions and elements use a deep Emerald Green (#1B4D3E), symbolizing tradition and contemplation. An elegant Gold (#C4A052) serves as an accent for highlights and interactive elements.
- For backgrounds, the application utilizes clean whites (#FFFFFF) and a subtle Light Beige (#F5EFE0) in light mode, promoting readability. For dark mode, the scheme switches to muted dark grays (#1C1C1E, #2C2C2E) to minimize eye strain and preserve an iOS aesthetic.
- The application leverages a system font stack, prioritizing '-apple-system', 'BlinkMacSystemFont', 'SF Arabic', 'Cairo', and 'Tajawal' for native Arabic rendering. Font sizes vary by role: '28px bold' for large titles, '20px semibold' for section headings, '17px regular' for body text, '15px regular' for supportive text, and '12px medium' for tab bar buttons, all contributing to a clean iOS look.
- Clear and intuitive icons are used throughout the app for navigation (tab bar), interactive actions (heart for favorites, share icon), and search. Favorites use a distinctive golden heart icon. Icons are paired with text for enhanced usability.
- Following an iOS design language, the layout supports Right-to-Left (RTL) reading for Arabic content. It features a persistent bottom Tab Bar, a top-aligned search bar, and content organized into modern cards with soft shadows and rounded corners (16px border-radius). Interactive elements like common search topics are presented as 'capsule' style buttons.