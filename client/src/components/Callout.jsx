import React from 'react';
import { IconAlertTriangle, IconCheckCircle, IconInfo, IconLock, IconXCircle } from './Icons.jsx';

const CALLOUT_ICONS = {
  info: IconInfo,
  success: IconCheckCircle,
  warning: IconAlertTriangle,
  danger: IconXCircle,
  neutral: IconLock
};

export function Callout({ tone = 'info', title, children, className = '', role, ...props }) {
  const Icon = CALLOUT_ICONS[tone] ?? IconInfo;
  return (
    <div className={`cf-callout cf-callout--${tone}${className ? ' ' + className : ''}`} role={role} {...props}>
      <span className="cf-callout-icon"><Icon size={18} /></span>
      <div className="cf-callout-body">
        {title && <p className="cf-callout-title">{title}</p>}
        {children}
      </div>
    </div>
  );
}
