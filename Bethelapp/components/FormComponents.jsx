import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export function InputField({ label, placeholder, secureTextEntry = false, value, onChangeText, keyboardType = 'default', editable }) {
  return (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        editable={editable}
      />
    </View>
  );
}

export function PrimaryButton({ onPress, label }) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    marginBottom: 6,
    marginLeft: 8,
    color: '#5D3C9C',
    fontWeight: 'bold',
    fontSize: 15,
  },
  input: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#5D3C9C',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginTop: 10,
  },
  buttonText: { color: '#fff', fontSize: 16 },
  linksContainer: { marginTop: 20, alignItems: 'center' },
  link: {
    color: '#7C4DFF',
    fontSize: 14,
    marginVertical: 4,
    textDecorationLine: 'underline',
  },
});