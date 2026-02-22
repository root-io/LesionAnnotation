import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { BlurView } from '@danielsaraldi/react-native-blur-view';

type AnnotationInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  onCancel: () => void;
  onOk: () => void;
  bottomInset: number;
};

export default function AnnotationInput({
  value,
  onChangeText,
  onCancel,
  onOk,
  bottomInset,
}: AnnotationInputProps) {
  return (
    <View style={[styles.wrapper, { marginBottom: bottomInset }]}>
      <BlurView targetId="bg" type="light" radius={4} style={styles.blur} />
      <TextInput
        style={styles.input}
        placeholder="Enter your text here..."
        placeholderTextColor="#666"
        value={value}
        onChangeText={onChangeText}
        cursorColor="#000"
        selectionColor="rgba(0,0,0,0.3)"
      />
      <View style={styles.buttons}>
        <Pressable style={styles.button} onPress={onCancel}>
          <Text style={styles.buttonText}>Cancel</Text>
        </Pressable>
        <Pressable
          style={[styles.button, !value.trim() && styles.buttonDisabled]}
          onPress={onOk}
          disabled={!value.trim()}
        >
          <Text
            style={[
              styles.buttonText,
              !value.trim() && styles.buttonTextDisabled,
            ]}
          >
            Ok
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 28,
    marginHorizontal: 32,
    paddingHorizontal: 32,
    paddingVertical: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 10,
  },
  blur: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  input: {
    zIndex: 1,
    fontSize: 20,
    fontFamily:
      Platform.OS === 'ios' ? 'SFProDisplay-Light' : 'SF-Pro-Display-Light',
    letterSpacing: 1,
    color: '#000',
    paddingVertical: 12,
    marginHorizontal: 16,
    textAlign: 'center',
  },
  buttons: {
    zIndex: 1,
    flexDirection: 'row',
    gap: 16,
    marginTop: 2,
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    backgroundColor: '#1c1c1e',
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 19,
    lineHeight: 22,
    fontFamily:
      Platform.OS === 'ios' ? 'SFProDisplay-Thin' : 'SF-Pro-Display-Thin',
    ...(Platform.OS !== 'ios' && { fontWeight: '100' }),
    letterSpacing: 1,
    includeFontPadding: false,
  },
  buttonDisabled: {
    backgroundColor: '#1c1c1e30',
  },
  buttonTextDisabled: {
    color: '#fff',
    opacity: 0.6,
  },
});
