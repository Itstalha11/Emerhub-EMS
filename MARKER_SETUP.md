# Marker.io Setup Instructions

Marker.io has been integrated into your Emerhub Staff Portal using the official npm package to collect visual feedback from clients and team members.

## Setup Steps

### 1. Install Dependencies (Already Done)
The Marker.io browser package is already installed:
```bash
npm install @marker.io/browser
```

### 2. Create a Marker.io Account
1. Go to [marker.io](https://marker.io/)
2. Sign up for an account
3. Create a new project for your Emerhub Staff Portal

### 3. Get Your Project ID
1. In your Marker.io dashboard, go to your project settings
2. Copy your Project ID (it looks like: `6507c123456789abcdef1234`)

### 4. Configure Environment Variables
1. Create a `.env.local` file in your project root (if it doesn't exist)
2. Add your Marker.io Project ID:
```bash
NEXT_PUBLIC_MARKER_PROJECT_ID=your-actual-project-id-here
```

### 5. Restart Your Development Server
```bash
npm run dev
```

## Features Included

### Automatic Widget Loading
- The Marker.io widget loads automatically on all pages
- Styled to match your application's theme
- Positioned as a floating button on the right side

### Custom Feedback Button
You can add custom feedback buttons anywhere in your app:

```tsx
import { FeedbackButtonWidget } from '@/components/feedback-button-widget';

// Basic usage
<FeedbackButtonWidget />

// Custom styling and actions
<FeedbackButtonWidget 
  variant="default" 
  size="default"
  icon="bug"
  action="show"
  className="bg-red-500"
>
  Report Bug
</FeedbackButtonWidget>

// Screenshot capture button
<FeedbackButtonWidget 
  icon="camera"
  action="capture"
>
  Capture Screenshot
</FeedbackButtonWidget>
```

### Programmatic Control
Use the `useMarkerWidget` hook to control the widget:

```tsx
import { useMarkerWidget } from '@/hooks/use-marker-widget';

function MyComponent() {
  const { showWidget, hideWidget, captureScreenshot, isReady } = useMarkerWidget();

  const handleShowFeedback = async () => {
    if (isReady) {
      await showWidget();
    }
  };

  const handleCapture = async () => {
    if (isReady) {
      await captureScreenshot();
    }
  };

  return (
    <div>
      <button onClick={handleShowFeedback}>
        Give Feedback
      </button>
      <button onClick={handleCapture}>
        Capture Screenshot
      </button>
    </div>
  );
}
```

## Configuration Options

The Marker.io widget is configured with:
- **Keyboard Shortcuts**: Enabled by default
- **Custom Styling**: Matches your app's primary color theme
- **Auto-render**: Widget appears automatically
- **Reporter Info**: Can be configured to auto-fill user details

## Customization

To modify the widget appearance, edit the initialization in `/components/marker-widget.tsx`:

```typescript
await marker.init({
  project: id,
  keyboardShortcuts: true,
  style: {
    primaryColor: 'hsl(var(--primary))',
    borderRadius: '8px',
    // Add more custom styles here
  },
});
```

## User Authentication Integration

To automatically populate user information in feedback reports, modify the reporter configuration in `/components/marker-widget.tsx`:

```typescript
await marker.init({
  project: id,
  keyboardShortcuts: true,
  style: {
    primaryColor: 'hsl(var(--primary))',
    borderRadius: '8px',
  },
  reporter: {
    email: user?.email,
    fullName: user?.name,
  },
});
```

## Testing

1. Start your development server: `npm run dev`
2. Look for the floating feedback button on the right side
3. Click it or press Ctrl/Cmd + E to open the feedback widget
4. Take a screenshot and submit feedback
5. Check your Marker.io dashboard to see the submitted feedback

## Troubleshooting

### Widget Not Appearing
1. **Check Project ID**: Verify `NEXT_PUBLIC_MARKER_PROJECT_ID` is set correctly in `.env.local`
2. **Verify Project ID**: Confirm the project ID in your Marker.io dashboard
3. **Check Console**: Look for error messages in browser developer tools
4. **Network Issues**: Check if the Marker.io script is blocked by ad blockers or network policies

### Package Import Errors
If you see import errors, ensure the package is properly installed:

```bash
npm install @marker.io/browser
```

Make sure you're importing from the correct components:
```typescript
// Use the npm-based components
import { MarkerWidget } from '@/components/marker-widget';
import { FeedbackButtonWidget } from '@/components/feedback-button-widget';
import { useMarkerWidget } from '@/hooks/use-marker-widget';
```

### CORS Issues
If you encounter CORS errors like "Cross-Origin Request Blocked", this is a known issue with the Marker.io API. Potential solutions:

1. **Disable CORS in Development**: For local development only, you can disable browser security (not recommended for production)
2. **Use Alternative Feedback Tools**: Consider alternatives like Hotjar, FullStory, or LogRocket
3. **Contact Marker.io Support**: Report the CORS issue to their support team

### Common Error Messages

#### "Marker.io: No project ID configured"
- Add your project ID to `.env.local`
- Restart your development server after adding environment variables

#### "Failed to load Marker.io script"
- Check your internet connection
- Verify the script URL is accessible
- Check if ad blockers are interfering

#### "Marker SDK not available"
- The script loaded but SDK didn't initialize
- Check browser console for additional errors
- Try refreshing the page

### Custom Button Not Working
- Check if `isReady` is true before calling `showWidget()`
- Ensure the Marker.io script has loaded completely
- Verify there are no JavaScript errors in the console

### Development vs Production
- Environment variables must start with `NEXT_PUBLIC_` to be available in the browser
- Make sure to add the environment variable to your production deployment

### Debugging Steps
1. Open browser developer tools (F12)
2. Check Console tab for error messages
3. Check Network tab to see if the script loads successfully
4. Verify `window.markerSDK` exists in the Console tab
5. Check if CSP (Content Security Policy) is blocking the script

### CSP Issues
If you have a Content Security Policy, add these domains:
```
script-src: https://edge.marker.io
connect-src: https://api.marker.io
```