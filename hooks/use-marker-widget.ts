import { useCallback, useEffect, useState } from 'react';
import marker from '@marker.io/browser';

export function useMarkerWidget() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Check if Marker.io instance is available
    const checkIfReady = () => {
      try {
        return (window as any).markerInstance !== undefined;
      } catch {
        return false;
      }
    };

    if (checkIfReady()) {
      setIsReady(true);
    } else {
      // Poll for availability
      const interval = setInterval(() => {
        if (checkIfReady()) {
          setIsReady(true);
          clearInterval(interval);
        }
      }, 500);

      // Clear interval after 10 seconds
      const timeout = setTimeout(() => {
        clearInterval(interval);
      }, 10000);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, []);

  const showWidget = useCallback(async () => {
    try {
      const markerInstance = (window as any).markerInstance;
      if (markerInstance && typeof markerInstance.show === 'function') {
        await markerInstance.show();
      } else {
        console.warn('Marker.io widget not available');
      }
    } catch (error) {
      console.error('Error showing Marker.io widget:', error);
    }
  }, []);

  const hideWidget = useCallback(async () => {
    try {
      const markerInstance = (window as any).markerInstance;
      if (markerInstance && typeof markerInstance.hide === 'function') {
        await markerInstance.hide();
      } else {
        console.warn('Marker.io widget not available');
      }
    } catch (error) {
      console.error('Error hiding Marker.io widget:', error);
    }
  }, []);

  const captureScreenshot = useCallback(async () => {
    try {
      const markerInstance = (window as any).markerInstance;
      if (markerInstance && typeof markerInstance.capture === 'function') {
        await markerInstance.capture();
      } else {
        console.warn('Marker.io capture not available');
      }
    } catch (error) {
      console.error('Error capturing screenshot:', error);
    }
  }, []);

  const isLoaded = useCallback(() => {
    try {
      return (window as any).markerInstance !== undefined;
    } catch {
      return false;
    }
  }, []);

  return {
    showWidget,
    hideWidget,
    captureScreenshot,
    isLoaded,
    isReady
  };
}