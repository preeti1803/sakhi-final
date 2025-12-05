/**
 * Global Type Declarations for NativeWind
 *
 * This file tells TypeScript that the 'className' prop exists on all
 * React Native intrinsic components (View, Text, etc.) and expects a string.
 *
 * It is essential for eliminating the "Property 'className' does not exist" error (ts(2769)).
 */

declare module "react-native" {
  // Extending View, Text, etc., props to include 'className'
  interface ViewProps {
    className?: string;
  }
  interface TextProps {
    className?: string;
  }
  interface ImageProps {
    className?: string;
  }
  interface ScrollViewProps {
    className?: string;
  }
  interface TouchableOpacityProps {
    className?: string;
  }
  // Add other components you use frequently (e.g., PressableProps, FlatListProps)
  // as needed to extend their types.
}

// If using NativeWind with React Navigation or similar wrappers, 
// you might need additional global definitions, but the above typically fixes the core issue.

export {};
