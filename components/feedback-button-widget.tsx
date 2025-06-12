"use client";

import { Button } from '@/components/ui/button';
import { MessageSquare, Bug, Camera } from 'lucide-react';
import { useMarkerWidget } from '@/hooks/use-marker-widget';
import { cn } from '@/lib/utils';

interface FeedbackButtonProps {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'lg' | 'default' | 'icon';
  className?: string;
  icon?: 'message' | 'bug' | 'camera';
  action?: 'show' | 'capture';
  children?: React.ReactNode;
}

export function FeedbackButtonWidget({ 
  variant = 'outline', 
  size = 'sm',
  className,
  icon = 'message',
  action = 'show',
  children = 'Send Feedback'
}: FeedbackButtonProps) {
  const { showWidget, captureScreenshot, isReady } = useMarkerWidget();

  const handleClick = async () => {
    if (isReady) {
      try {
        if (action === 'capture') {
          await captureScreenshot();
        } else {
          await showWidget();
        }
      } catch (error) {
        console.error('Error with Marker.io action:', error);
      }
    } else {
      console.warn('Marker.io not ready yet');
    }
  };

  const getIcon = () => {
    switch (icon) {
      case 'bug':
        return Bug;
      case 'camera':
        return Camera;
      default:
        return MessageSquare;
    }
  };

  const IconComponent = getIcon();

  const getTitle = () => {
    if (!isReady) return 'Feedback widget loading...';
    if (action === 'capture') return 'Capture screenshot';
    return 'Send feedback';
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleClick}
      disabled={!isReady}
      className={cn('gap-2', className)}
      title={getTitle()}
    >
      <IconComponent className="h-4 w-4" />
      {children}
    </Button>
  );
}