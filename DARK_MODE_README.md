# Dark Mode Implementation

## Overview
This implementation configures dark mode as the default application theme while providing users with the ability to override this setting. The theme preference is persisted using localStorage and applies smoothly without page flashes.

## Features

### 1. Dark Mode as Default
- Dark mode is set as the default theme for all users
- First-time visitors automatically see the dark theme
- No flash of unstyled content (FOUC) on page load

### 2. User Override Capability
- Fixed toggle button in the bottom-right corner
- Allows users to switch between dark and light modes
- Preference is saved and persists across sessions
- Smooth transition animations between themes

### 3. Persistence
- Uses localStorage to save user preference
- Falls back gracefully if localStorage is unavailable
- Theme preference survives page refreshes and browser restarts

## Implementation Details

### Files Modified/Created

1. **static/css/dark-mode.css**
   - Comprehensive dark mode styles for all UI elements
   - Navbar, buttons, forms, links, and containers
   - Smooth transition effects

2. **static/js/theme-manager.js**
   - Theme management logic
   - localStorage integration
   - Default theme configuration (set to 'dark')
   - Toggle functionality
   - No-flash initialization

3. **static/index.html**
   - Added dark-mode.css stylesheet
   - Added theme-manager.js script (loaded early in <head>)
   - Added theme toggle button

### Key Configuration

The default theme is configured in `theme-manager.js`:
```javascript
const DEFAULT_THEME = 'dark'; // Set dark as default
```

To change the default back to light mode, simply change this to:
```javascript
const DEFAULT_THEME = 'light';
```

### Theme Toggle Button

The toggle button:
- Fixed position at bottom-right (20px from edges)
- Shows sun icon (☀️) when in dark mode → switches to light
- Shows moon icon (🌙) when in light mode → switches to dark
- Accessible with proper ARIA labels
- Hover effects for better UX

### Browser Compatibility

- Works in all modern browsers with localStorage support
- Graceful fallback for browsers without localStorage
- No dependencies beyond existing jQuery/Bootstrap

## Usage

### For Users
1. The application loads with dark mode by default
2. Click the theme toggle button (bottom-right) to switch themes
3. Your preference is automatically saved
4. The same theme will load on your next visit

### For Developers

The theme manager exposes a simple API:

```javascript
// Get current theme
ThemeManager.get(); // returns 'dark' or 'light'

// Set theme programmatically
ThemeManager.set('dark');
ThemeManager.set('light');

// Toggle theme
ThemeManager.toggle();
```

### Testing

To test the implementation:

1. **Default Theme Test**
   - Clear localStorage: `localStorage.removeItem('theme-preference')`
   - Refresh page → should load in dark mode

2. **Toggle Test**
   - Click the toggle button → should switch to light mode
   - Button text should change from "Light Mode" to "Dark Mode"

3. **Persistence Test**
   - Switch to light mode
   - Refresh page → should remain in light mode
   - Close and reopen browser → should still be in light mode

4. **No Flash Test**
   - Refresh page multiple times
   - Theme should apply immediately without any flash

## Customization

### Adjusting Dark Mode Colors

Edit `static/css/dark-mode.css` to customize colors:
- Background: `#1a1a1a`
- Text: `#e0e0e0`
- Links: `#6ba3ff`
- Navbar: `#2d2d2d`

### Moving Toggle Button

Adjust position in `dark-mode.css`:
```css
.theme-toggle {
  bottom: 20px;  /* Distance from bottom */
  right: 20px;   /* Distance from right */
}
```

### Changing Icons

Modify in `theme-manager.js` function `updateToggleButton()`:
```javascript
button.innerHTML = '<span class="theme-toggle-icon">☀️</span>Light Mode';
button.innerHTML = '<span class="theme-toggle-icon">🌙</span>Dark Mode';
```

## Technical Notes

- The theme-manager.js script is loaded in the `<head>` section to prevent flash
- Uses IIFE pattern to avoid global namespace pollution
- Initializes theme immediately before DOM is ready
- Toggle button setup waits for DOM ready to avoid errors
- All theme styles are scoped under `body.dark-mode` class

