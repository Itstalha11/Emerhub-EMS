"use client";

import { useEffect, useState } from 'react';
import marker from '@marker.io/browser';

interface MarkerWidgetProps {
  projectId?: string;
}

export function MarkerWidget({ projectId }: MarkerWidgetProps = {}) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initMarker = async () => {
      try {
        // Get project ID from props or environment variable
        const id = projectId || process.env.NEXT_PUBLIC_MARKER_PROJECT_ID;
        
        if (!id || id === 'your-marker-project-id-here') {
          console.warn('Marker.io: No project ID configured. Add NEXT_PUBLIC_MARKER_PROJECT_ID to your .env.local file');
          return;
        }

        // Initialize Marker.io using the correct API
        const markerInstance = await marker.loadWidget({
          destination: id,
          keyboardShortcuts: true,
        });

        // Store the instance globally for use in other components
        (window as any).markerInstance = markerInstance;

        setIsInitialized(true);
        console.log('Marker.io initialized successfully');
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to initialize Marker.io';
        setError(errorMessage);
        console.error('Marker.io initialization error:', errorMessage);
      }
    };

    initMarker();
  }, [projectId]);

  // Development logging
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      if (error) {
        console.error('Marker.io Error:', error);
      } else if (isInitialized) {
        console.log('Marker.io Status: Initialized successfully');
      }
    }
  }, [isInitialized, error]);

  return null; // This component doesn't render anything visible
}