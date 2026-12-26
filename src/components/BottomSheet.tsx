/**
 * Unified Bottom Sheet Modal (`BottomSheet`)
 *
 * Shared container for all Ikona pop-up cards (Fasting Guide, Tone Guide,
 * Moon Phases, Saints Filter) so every modal has:
 * - Static full-screen dimmed backdrop that fades cleanly (never slides down)
 * - Identical rounded top corners & centered top grab handle bar
 * - Smooth slide-up / slide-down animation + swipe-down-to-dismiss
 * - Consistent safe-area bottom padding
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  /** Render as an in-tree overlay instead of a native Modal (avoids WebView stalls on Android). */
  inline?: boolean;
  children: React.ReactNode;
}

const SLIDE_OFFSET = 600;

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  inline = false,
  children,
}) => {
  const { theme } = useApp();
  const insets = useSafeAreaInsets();
  const dragStartYRef = useRef<number | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const wasVisibleRef = useRef(false);
  const [rendered, setRendered] = useState(visible);
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const [translateY] = useState(() => new Animated.Value(SLIDE_OFFSET));

  if (visible && !rendered) {
    setRendered(true);
  }

  const animateOpen = () => {
    backdropOpacity.stopAnimation();
    translateY.stopAnimation();
    Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  };

  useEffect(() => {
    if (visible && !wasVisibleRef.current) {
      wasVisibleRef.current = true;
      backdropOpacity.stopAnimation();
      translateY.stopAnimation();
      backdropOpacity.setValue(0);
      translateY.setValue(SLIDE_OFFSET);
      Animated.parallel([
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 280,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    } else if (!visible && wasVisibleRef.current) {
      wasVisibleRef.current = false;
      backdropOpacity.stopAnimation();
      translateY.stopAnimation();
      Animated.parallel([
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 160,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: SLIDE_OFFSET,
          duration: 190,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished && !wasVisibleRef.current) setRendered(false);
      });
    }
  }, [visible, backdropOpacity, translateY]);

  const handleTouchStart = (e: GestureResponderEvent) => {
    dragStartYRef.current = e.nativeEvent.pageY;
    dragStartXRef.current = e.nativeEvent.pageX;
  };

  const handleTouchMove = (e: GestureResponderEvent) => {
    if (dragStartYRef.current === null) return;
    const dy = e.nativeEvent.pageY - dragStartYRef.current;
    if (dy > 0) {
      translateY.setValue(dy);
    }
  };

  const handleTouchEnd = (e: GestureResponderEvent) => {
    const dy = dragStartYRef.current !== null ? e.nativeEvent.pageY - dragStartYRef.current : 0;
    dragStartYRef.current = null;
    dragStartXRef.current = null;
    if (dy > 80) {
      onClose();
    } else {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        bounciness: 0,
      }).start();
    }
  };

  const shouldCaptureSheetDrag = (e: GestureResponderEvent) => {
    if (dragStartYRef.current === null || dragStartXRef.current === null) return false;
    const dy = e.nativeEvent.pageY - dragStartYRef.current;
    const dx = e.nativeEvent.pageX - dragStartXRef.current;
    return dy > 8 && dy > Math.abs(dx) * 1.25;
  };

  if (!rendered && !visible) return null;

  const content = (
    <View
      style={[
        styles.container,
        { paddingTop: Math.max(insets.top, 32) + 20 },
        inline && styles.inlineContainer,
      ]}
      collapsable={false}
    >
      <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>

      <Animated.View
        onStartShouldSetResponder={() => false}
        onStartShouldSetResponderCapture={(e) => {
          dragStartYRef.current = e.nativeEvent.pageY;
          dragStartXRef.current = e.nativeEvent.pageX;
          return false;
        }}
        onMoveShouldSetResponderCapture={shouldCaptureSheetDrag}
        onResponderMove={handleTouchMove}
        onResponderRelease={handleTouchEnd}
        onResponderTerminate={handleTouchEnd}
        style={[
          styles.sheet,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            paddingBottom: Math.max(insets.bottom, 16) + 12,
            transform: [{ translateY }],
          },
        ]}
      >
        {/* Grab Handle (visual hint + instant drag zone) */}
        <View
          style={styles.handleZone}
          onStartShouldSetResponder={() => true}
          onResponderGrant={handleTouchStart}
          onResponderMove={handleTouchMove}
          onResponderRelease={handleTouchEnd}
        >
          <View style={[styles.handleBar, { backgroundColor: theme.border }]} />
        </View>

        {children}
      </Animated.View>
    </View>
  );

  if (inline) return content;

  return (
    <Modal
      visible={rendered}
      transparent
      animationType="none"
      onShow={() => {
        if (visible) animateOpen();
      }}
      onRequestClose={onClose}
    >
      {content}
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  inlineContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
    elevation: 24,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
  },
  sheet: {
    maxHeight: '100%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    paddingHorizontal: 18,
    paddingTop: 6,
    gap: 12,
  },
  handleZone: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  handleBar: {
    width: 42,
    height: 4,
    borderRadius: 2,
  },
});
