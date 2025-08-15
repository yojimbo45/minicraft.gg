import { ReactNode, useEffect, useState } from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  children
}) => {
  return (
    <div
      className={`fixed inset-0 z-40 ${
        isOpen ? 'bg-black bg-opacity-50' : 'hidden'
      }`}
      onClick={onClose} // Close sidebar when clicking outside
    >
      <div
        className={`fixed right-0 top-0 h-full w-64 transform bg-white p-5 shadow-lg transition-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        {/* Exit button at the top */}
        <button className="mb-4 text-left text-gray-500" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

interface SidebarTitleProps {
  children: ReactNode;
}

export const SidebarTitle: React.FC<SidebarTitleProps> = ({ children }) => {
  return <h3 className="mb-4 text-lg font-semibold">{children}</h3>;
};

interface SidebarContentProps {
  children: ReactNode;
}

export const SidebarContent: React.FC<SidebarContentProps> = ({ children }) => {
  return <div className="space-y-4">{children}</div>;
};

// Component for the layer selection logic
interface LayerSelectorProps {
  layers: string[];
  onSelectLayer: (layer: string) => void;
  selectedLayer: string;
}

export const LayerSelector: React.FC<LayerSelectorProps> = ({
  layers,
  onSelectLayer,
  selectedLayer
}) => {
  return (
    <div>
      {layers.map((layer) => (
        <button
          key={layer}
          className={`block w-full p-2 ${
            selectedLayer === layer ? 'bg-blue-500 text-white' : 'bg-gray-200'
          }`}
          onClick={() => onSelectLayer(layer)}
        >
          {layer}
        </button>
      ))}
    </div>
  );
};
