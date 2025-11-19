import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { api } from '../services/api';

export default function HomeScreen() {
  const { user } = useAuth();
  const navigation = useNavigation();
  const [stats, setStats] = useState({
    totalOpportunities: 0,
    applications: 0,
    profileComplete: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [oppsRes, appsRes] = await Promise.all([
        api.get('/opportunities'),
        api.get(`/applications?userId=${user?.id}`),
      ]);
      
      setStats({
        totalOpportunities: oppsRes.data.length,
        applications: appsRes.data.length,
        profileComplete: calculateProfileComplete(user),
      });
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    }
  };

  const calculateProfileComplete = (user) => {
    if (!user) return 0;
    const fields = ['name', 'email', 'phone', 'experience', 'skills'];
    const filled = fields.filter(field => user[field]).length;
    return Math.round((filled / fields.length) * 100);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      accessibilityLabel="Tela inicial do aplicativo"
    >
      <View style={styles.content}>
        <Text style={styles.greeting} accessibilityRole="header">
          Olá, {user?.name || 'Usuário'}! 👋
        </Text>
        <Text style={styles.description} accessibilityRole="text">
          Bem-vindo à plataforma de recolocação profissional
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.statCard} accessibilityRole="summary">
            <Text style={styles.statNumber}>{stats.totalOpportunities}</Text>
            <Text style={styles.statLabel}>Vagas Disponíveis</Text>
          </View>
          <View style={styles.statCard} accessibilityRole="summary">
            <Text style={styles.statNumber}>{stats.applications}</Text>
            <Text style={styles.statLabel}>Candidaturas</Text>
          </View>
          <View style={styles.statCard} accessibilityRole="summary">
            <Text style={styles.statNumber}>{stats.profileComplete}%</Text>
            <Text style={styles.statLabel}>Perfil Completo</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Opportunities')}
          accessibilityRole="button"
          accessibilityLabel="Ver oportunidades de emprego"
          accessibilityHint="Navega para a lista de vagas disponíveis"
        >
          <Text style={styles.primaryButtonText}>Ver Oportunidades</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Dashboard')}
          accessibilityRole="button"
          accessibilityLabel="Ver dashboard completo"
          accessibilityHint="Navega para o dashboard com estatísticas detalhadas"
        >
          <Text style={styles.secondaryButtonText}>Ver Dashboard</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  content: {
    padding: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2563eb',
  },
  secondaryButtonText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: '600',
  },
});

