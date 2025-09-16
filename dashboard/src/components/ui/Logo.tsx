import React from 'react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ 
  size = 'medium', 
  className = ''
}) => {
  const getSizeClasses = (size: 'small' | 'medium' | 'large') => {
    switch (size) {
      case 'small':
        return 'text-lg'
      case 'large':
        return 'text-4xl'
      default:
        return 'text-2xl'
    }
  }
  
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <span className={`font-bold tracking-tight ${getSizeClasses(size)}`}>
        <span className="text-gray-900">Yıldırım</span>
        <span className="text-primary">Pay</span>
      </span>
    </div>
  );
};

export default Logo;