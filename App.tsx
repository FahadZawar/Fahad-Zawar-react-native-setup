import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';

// USER DATA TYPE
type User = {
  fullName: string;
  email: string;
  dob: string;
  phone: string;
  password: string;
};

// REUSABLE INPUT COMPONENT
type InputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
};

const CustomInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputProps) => {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
    </View>
  );
};

// REUSABLE BUTTON COMPONENT
type ButtonProps = {
  title: string;
  onPress: () => void;
};

const CustomButton = ({ title, onPress }: ButtonProps) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

// MAIN APP COMPONENT
const App = () => {
  // SCREEN MANAGEMENT
  const [currentScreen, setCurrentScreen] = useState<'signup' | 'login'>(
    'signup',
  );

  // REGISTERED USERS ARRAY
  const [users, setUsers] = useState<User[]>([]);

  // SIGNUP STATES
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // LOGIN STATES
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // REGISTRATION FUNCTION
  const handleRegister = () => {
    if (
      !fullName.trim() ||
      !signupEmail.trim() ||
      !dob.trim() ||
      !phone.trim() ||
      !signupPassword
    ) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const email = signupEmail.trim().toLowerCase();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValid) {
      Alert.alert('Error', 'Enter a valid email address');
      return;
    }

    const newUser: User = {
      fullName: fullName.trim(),
      email: email,
      dob: dob.trim(),
      phone: phone.trim(),
      password: signupPassword,
    };

    // ADD USER TO ARRAY
    setUsers(previousUsers => [...previousUsers, newUser]);

    Alert.alert('Success', 'Registration successful! Please login.');

    // SWITCH TO LOGIN SCREEN
    setLoginEmail(email);
    setLoginPassword('');
    setCurrentScreen('login');
  };

  // LOGIN FUNCTION
  const handleLogin = () => {
    const foundUser = users.find(
      user =>
        user.email === loginEmail.trim().toLowerCase() &&
        user.password === loginPassword,
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {currentScreen === 'signup' ? (
        // SIGN UP SCREEN
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.backArrow}>‹</Text>

          <Text style={styles.heading}>Sign up</Text>

          <Text style={styles.subtitle}>Create an account to continue</Text>

          <CustomInput
            label="Full Name"
            placeholder="Enter your full name"
            value={fullName}
            onChangeText={setFullName}
          />

          <CustomInput
            label="Email"
            placeholder="Enter your email"
            value={signupEmail}
            onChangeText={setSignupEmail}
            keyboardType="email-address"
          />

          <CustomInput
            label="Date of Birth"
            placeholder="DD/MM/YYYY"
            value={dob}
            onChangeText={setDob}
          />

          <CustomInput
            label="Phone Number"
            placeholder="Enter your phone number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <CustomInput
            label="Set Password"
            placeholder="Enter your password"
            value={signupPassword}
            onChangeText={setSignupPassword}
            secureTextEntry={true}
          />

          <CustomButton title="Register" onPress={handleRegister} />

          <View style={styles.bottomText}>
            <Text style={styles.normalText}>Already have an account?</Text>

            <TouchableOpacity onPress={() => setCurrentScreen('login')}>
              <Text style={styles.linkText}> Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        // LOGIN SCREEN
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.logo}>◆ Logoipsum</Text>

          <Text style={styles.heading}>Sign in to your</Text>

          <Text style={styles.heading}>Account</Text>

          <Text style={styles.subtitle}>
            Enter your email and password to log in
          </Text>

          <CustomInput
            label="Email"
            placeholder="Enter your email"
            value={loginEmail}
            onChangeText={setLoginEmail}
            keyboardType="email-address"
          />

          <CustomInput
            label="Password"
            placeholder="Enter your password"
            value={loginPassword}
            onChangeText={setLoginPassword}
            secureTextEntry={true}
          />

          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={() =>
              Alert.alert(
                'Forgot Password',
                'Password recovery is not configured.',
              )
            }
          >
            <Text style={styles.linkText}>Forgot Password?</Text>
          </TouchableOpacity>

          <CustomButton title="Log in" onPress={handleLogin} />

          <Text style={styles.orText}>Or</Text>

          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              Alert.alert('Google', 'Google authentication is not configured.')
            }
          >
            <Text style={styles.socialText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              Alert.alert(
                'Facebook',
                'Facebook authentication is not configured.',
              )
            }
          >
            <Text style={styles.socialText}>Continue with Facebook</Text>
          </TouchableOpacity>

          <View style={styles.bottomText}>
            <Text style={styles.normalText}>Don't have an account?</Text>

            <TouchableOpacity onPress={() => setCurrentScreen('signup')}>
              <Text style={styles.linkText}> Sign up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

// STYLING
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 35,
    paddingBottom: 30,
  },

  backArrow: {
    fontSize: 30,
    color: '#222222',
    marginBottom: 25,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#171717',
    marginBottom: 3,
  },

  subtitle: {
    fontSize: 13,
    color: '#888888',
    marginTop: 8,
    marginBottom: 28,
  },

  inputContainer: {
    marginBottom: 19,
  },

  label: {
    fontSize: 13,
    color: '#333333',
    marginBottom: 8,
  },

  input: {
    height: 49,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 13,
    fontSize: 14,
    color: '#222222',
  },

  button: {
    height: 49,
    backgroundColor: '#2865E8',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 15,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  bottomText: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  normalText: {
    color: '#888888',
    fontSize: 12,
  },

  linkText: {
    color: '#2865E8',
    fontSize: 12,
    fontWeight: 'bold',
  },

  logo: {
    color: '#2865E8',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 40,
  },

  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 18,
  },

  orText: {
    textAlign: 'center',
    color: '#888888',
    marginVertical: 15,
  },

  socialButton: {
    height: 49,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  socialText: {
    color: '#333333',
    fontSize: 14,
  },
});

export default App;
