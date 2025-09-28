import React from 'react';
import { AlertTriangle, Phone } from 'lucide-react';

const EmergencyBanner: React.FC = () => {
  return (
    <div className="bg-red-600 text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center space-x-4 text-sm">
        <AlertTriangle className="w-4 h-4" />
        <span className="font-medium">Medical Emergency? Call 911</span>
        <span className="hidden sm:inline">|</span>
        <div className="flex items-center space-x-2">
          <Phone className="w-4 h-4" />
          <span>After Hours: (555) 123-9999</span>
        </div>
      </div>
    </div>
  );
};

export default EmergencyBanner;