import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register, isAuthenticated } = useAuth();
  const navigation = useNavigation();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigation.replace('Main');
    }
  }, [isAuthenticated]);

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    if (isRegister && !name) {
      Alert.alert('Erro', 'Por favor, preencha seu nome');
      return;
    }

    setLoading(true);
    
    if (isRegister) {
      const result = await register({ name, email, password });
      if (result.success) {
        navigation.replace('Main');
      } else {
        Alert.alert('Erro', result.error);
      }
    } else {
      const result = await login(email, password);
      if (result.success) {
        navigation.replace('Main');
      } else {
        Alert.alert('Erro', result.error);
      }
    }
    
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.title} accessibilityRole="header">
            WorkFlow
          </Text>
          <Text style={styles.subtitle} accessibilityRole="text">
            {isRegister ? 'Crie sua conta' : 'Bem-vindo de volta'}
          </Text>

          {isRegister && (
            <View style={styles.inputContainer}>
              <Text style={styles.label} accessibilityLabel="Campo de nome">
                Nome Completo
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu nome"
                value={name}
                onChangeText={setName}
                accessibilityLabel="Campo para inserir nome completo"
                accessibilityHint="Digite seu nome completo"
                autoCapitalize="words"
              />
            </View>
          )}

          <View style={styles.inputContainer}>
            <Text style={styles.label} accessibilityLabel="Campo de email">
              E-mail
            </Text>
            <TextInput
              style={styles.input}
              placeholder="seu@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              accessibilityLabel="Campo para inserir e-mail"
              accessibilityHint="Digite seu endereço de e-mail"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label} accessibilityLabel="Campo de senha">
              Senha
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              accessibilityLabel="Campo para inserir senha"
              accessibilityHint="Digite sua senha"
            />
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
            accessibilityRole="button"
            accessibilityLabel={isRegister ? 'Criar conta' : 'Fazer login'}
            accessibilityHint={isRegister ? 'Cria uma nova conta no aplicativo' : 'Faz login na sua conta'}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Carregando...' : isRegister ? 'Criar Conta' : 'Entrar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => setIsRegister(!isRegister)}
            accessibilityRole="button"
            accessibilityLabel={isRegister ? 'Já tem conta? Fazer login' : 'Não tem conta? Criar conta'}
          >
            <Text style={styles.linkText}>
              {isRegister ? 'Já tem uma conta? Entrar' : 'Não tem conta? Criar conta'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2563eb',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#111827',
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  linkButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: '#2563eb',
    fontSize: 14,
  },
});

