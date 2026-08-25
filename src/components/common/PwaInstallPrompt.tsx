import React from 'react';
import { WebPushNotificationBanner } from './WebPushNotificationBanner';

export const PwaInstallPrompt: React.FC<{ className?: string; variant?: string }> = () => {
  return <WebPushNotificationBanner />;
};
