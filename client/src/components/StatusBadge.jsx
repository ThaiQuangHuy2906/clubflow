import React from 'react';
import { IconAlertTriangle, IconCheckCircle, IconClock, IconInfo, IconLock, IconXCircle } from './Icons.jsx';

const TONE_ICONS = {
  success: IconCheckCircle,
  info: IconInfo,
  warning: IconAlertTriangle,
  danger: IconXCircle,
  neutral: IconClock,
  locked: IconLock
};

export function StatusBadge({ tone = 'neutral', icon, children, className = '', ...props }) {
  const visualTone = tone === 'locked' ? 'neutral' : tone;
  const Icon = icon === false ? null : (icon ?? TONE_ICONS[tone]);
  return (
    <span className={`cf-badge cf-badge--${visualTone}${className ? ' ' + className : ''}`} {...props}>
      {Icon ? <Icon size={13} /> : <span className="cf-badge-dot" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
