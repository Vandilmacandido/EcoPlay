
import React from 'react';
import { IconType } from '../types';

const CanIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 8H19" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round"/>
    <path d="M5 16H19" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round"/>
    <path d="M7 8V4C7 3.44772 7.44772 3 8 3H16C16.5523 3 17 3.44772 17 4V8" stroke="#f59e0b" strokeWidth="2"/>
    <path d="M7 16V20C7 20.5523 7.44772 21 8 21H16C16.5523 21 17 20.5523 17 20V16" stroke="#f59e0b" strokeWidth="2"/>
    <rect x="5" y="8" width="14" height="8" rx="1" fill="#fcd34d"/>
  </svg>
);

const PlantIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 20V12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12V20" stroke="#10b981" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 7V4" stroke="#34d399" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 4L14 6" stroke="#34d399" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 4L10 6" stroke="#34d399" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4 20H20" stroke="#059669" strokeWidth="2" strokeLinecap="round"/>
        <path d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12" fill="#a7f3d0" fillOpacity="0.5"/>
    </svg>
);

const BottleIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 3H16" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 3V5C9 5.55228 9.44772 6 10 6H14C14.5523 6 15 5.55228 15 5V3" stroke="#3b82f6" strokeWidth="2"/>
        <path d="M17 21H7C6.44772 21 6 20.5523 6 20V8C6 7.44772 6.44772 7 7 7H17C17.5523 7 18 7.44772 18 8V20C18 20.5523 17.5523 21 17 21Z" fill="#93c5fd" stroke="#3b82f6" strokeWidth="2"/>
    </svg>
);

const PaperIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 2H6C5.44772 2 5 2.44772 5 3V21C5 21.5523 5.44772 22 6 22H18C18.5523 22 19 21.5523 19 21V8L14 2Z" fill="#fef08a" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 2V8H19" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 14H15" stroke="#eab308" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 18H15" stroke="#eab308" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const LightbulbIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8.68629 2 6 4.68629 6 8C6 10.2312 7.14331 12.2045 8.87868 13.4142C9.57447 13.918 10 14.7356 10 15.6056V17H14V15.6056C14 14.7356 14.4255 13.918 15.1213 13.4142C16.8567 12.2045 18 10.2312 18 8C18 4.68629 15.3137 2 12 2Z" fill="#fef08a" stroke="#facc15" strokeWidth="2"/>
        <path d="M10 20C10 21.1046 10.8954 22 12 22C13.1046 22 14 21.1046 14 20H10Z" fill="#fde047" stroke="#facc15" strokeWidth="2"/>
        <path d="M9 17H15" stroke="#facc15" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const RecycleIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 16L15 19L18 16" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 12V19" stroke="#10b981" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 8L19 5L16 2" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19 12H12C8.68629 12 6 9.31371 6 6V5" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 8L5 5L8 2" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 12H12C15.3137 12 18 14.6863 18 18V19" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const ICONS: Record<IconType, React.FC> = {
  [IconType.CAN]: CanIcon,
  [IconType.PLANT]: PlantIcon,
  [IconType.BOTTLE]: BottleIcon,
  [IconType.PAPER]: PaperIcon,
  [IconType.LIGHTBULB]: LightbulbIcon,
  [IconType.RECYCLE]: RecycleIcon,
};

interface AnimatedIconProps {
  iconType: IconType;
  key: number;
}

const AnimatedIcon: React.FC<AnimatedIconProps> = ({ iconType, key }) => {
  const IconComponent = ICONS[iconType] || ICONS[IconType.RECYCLE];
  
  return (
    <div key={key} className="animate-fade-in animate-float">
      <IconComponent />
    </div>
  );
};

export default AnimatedIcon;
