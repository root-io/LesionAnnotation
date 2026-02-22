import { Platform, StyleSheet, Text, View } from 'react-native';
import { BlurView } from '@danielsaraldi/react-native-blur-view';

const SIZE = 90;

type MarkerProps = {
  x: number;
  y: number;
  label?: string;
};

export default function Marker({ x, y, label }: MarkerProps) {
  return (
    <View style={[styles.container, { left: x - SIZE / 2, top: y - SIZE / 2 }]}>
      <View style={[styles.square, label && styles.squareWithLabel]} />
      {label ? (
        <View style={styles.labelContainer}>
          <BlurView targetId="bg" type="light" radius={4} style={styles.blur} />
          <Text style={styles.label}>{label}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'flex-start',
  },
  square: {
    width: SIZE,
    height: SIZE,
    borderRadius: 14,
    borderWidth: 4,
    borderColor: '#fff',
  },
  squareWithLabel: {
    borderColor: 'rgba(255,255,255,0.2)',
  },
  labelContainer: {
    marginTop: 16,
    borderRadius: 8,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  blur: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  label: {
    zIndex: 1,
    color: '#fff',
    fontSize: 16,
    fontFamily:
      Platform.OS === 'ios'
        ? 'SFProDisplay-Semibold'
        : 'SF-Pro-Display-Semibold',
    includeFontPadding: false,
  },
});
