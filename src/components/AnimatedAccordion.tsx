import React, { useEffect, useState } from 'react';
import { Animated, Easing, ViewStyle } from 'react-native';

export interface AnimatedAccordionProps {
  expanded: boolean;
  children: React.ReactNode;
  style?: ViewStyle;
}

export const AnimatedAccordion: React.FC<AnimatedAccordionProps> = ({ expanded, children, style }) => {
  const [anim] = useState(() => new Animated.Value(expanded ? 1 : 0));
  const [isRendered, setIsRendered] = useState(expanded);

  if (expanded && !isRendered) {
    setIsRendered(true);
  }

  useEffect(() => {
    if (expanded) {
      Animated.timing(anim, {
        toValue: 1,
        duration: 240,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(anim, {
        toValue: 0,
        duration: 180,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) {
          setIsRendered(false);
        }
      });
    }
  }, [expanded, anim]);

  if (!isRendered && !expanded) return null;

  return (
    <Animated.View
      style={[
        {
          opacity: anim,
          transform: [
            {
              translateY: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [-8, 0],
              }),
            },
            {
              scale: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.985, 1],
              }),
            },
          ],
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
};
