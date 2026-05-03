
import React from 'react';

const AdPlaceholder = ({ variant = 'medium' }) => {
  const dimensions = {
    small: { width: '300px', height: '250px' },
    medium: { width: '728px', height: '90px' },
    large: { width: '970px', height: '250px' }
  };

  const size = dimensions[variant];

  return (
    <div 
      className="border-2 border-dashed border-border rounded-xl flex items-center justify-center bg-muted/30 mx-auto"
      style={{ width: size.width, height: size.height, maxWidth: '100%' }}
    >
      <span className="text-sm text-muted-foreground font-medium">Ad Space</span>
    </div>
  );
};

export default AdPlaceholder;
