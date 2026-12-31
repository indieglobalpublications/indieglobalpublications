'use client';

import React from 'react';

interface ActionCTAProps {
  action: 'popup' | 'chat';
  className?: string;
  children: React.ReactNode;
}

export default function ActionCTA({ action, className = '', children }: ActionCTAProps) {
  const handleClick = () => {
    const eventName = action === 'chat' ? 'open-chat-widget' : 'open-popup-form';
    window.dispatchEvent(new CustomEvent(eventName));
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
