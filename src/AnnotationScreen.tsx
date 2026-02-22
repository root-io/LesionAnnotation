import React, { useCallback, useEffect, useState } from 'react';
import {
  GestureResponderEvent,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurTarget } from '@danielsaraldi/react-native-blur-view';
import AnnotationInput from './components/AnnotationInput';
import Marker from './components/Marker';

type Annotation = {
  id: string;
  x: number;
  y: number;
  text: string;
};

function useKeyboardHeight() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', e => {
      setHeight(e.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setHeight(0);
    });
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return height;
}

export default function AnnotationScreen() {
  const insets = useSafeAreaInsets();
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [pending, setPending] = useState<{ x: number; y: number } | null>(null);
  const [text, setText] = useState('');
  const keyboardHeight = useKeyboardHeight();

  const handlePress = useCallback((e: GestureResponderEvent) => {
    setPending({ x: e.nativeEvent.locationX, y: e.nativeEvent.locationY });
    setText('');
  }, []);

  const handleCancel = useCallback(() => {
    setPending(null);
    setText('');
  }, []);

  const handleOk = useCallback(() => {
    if (!pending) {
      return;
    }
    setAnnotations(prev => [
      ...prev,
      { id: Date.now().toString(), x: pending.x, y: pending.y, text },
    ]);
    setPending(null);
    setText('');
  }, [pending, text]);

  const bottomOffset =
    Platform.OS === 'android'
      ? keyboardHeight > 0
        ? keyboardHeight + 32
        : insets.bottom
      : 0;

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <BlurTarget id="bg" style={StyleSheet.absoluteFill}>
        <Pressable style={StyleSheet.absoluteFill} onPress={handlePress}>
          <Image
            source={require('../assets/bgImage.jpg')}
            style={styles.image}
            resizeMode="cover"
          />
        </Pressable>
      </BlurTarget>

      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {annotations.map(a => (
          <Marker key={a.id} x={a.x} y={a.y} label={a.text} />
        ))}
        {pending && <Marker x={pending.x} y={pending.y} />}
      </View>

      {pending &&
        (Platform.OS === 'ios' ? (
          <KeyboardAvoidingView
            behavior="padding"
            style={StyleSheet.absoluteFill}
            pointerEvents="box-none"
          >
            <View style={styles.spacer} pointerEvents="none" />
            <AnnotationInput
              value={text}
              onChangeText={setText}
              onCancel={handleCancel}
              onOk={handleOk}
              bottomInset={insets.bottom}
            />
          </KeyboardAvoidingView>
        ) : (
          <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
            <View style={styles.spacer} pointerEvents="none" />
            <AnnotationInput
              value={text}
              onChangeText={setText}
              onCancel={handleCancel}
              onOk={handleOk}
              bottomInset={bottomOffset}
            />
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    flex: 1,
    width: '100%',
  },
  spacer: {
    flex: 1,
  },
});
