import { registerRootComponent } from 'expo';
import "./nativewind-output.css";
import React from 'react';
import Onboarding from './App';
import { ResponsiveProvider } from './responsive/ResponsiveProvider';
import { Colors } from './colors';

const Root: React.FC = () => (
  <ResponsiveProvider>
    
      <Onboarding />
    
  </ResponsiveProvider>
);

registerRootComponent(Root);
