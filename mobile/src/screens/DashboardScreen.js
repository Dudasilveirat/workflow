import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';

export default function DashboardScreen() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalOpportunities: 0,
    applications: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [oppsRes, appsRes] = await Promise.all([
        api.get('/opportunities'),
        api.get(`/applications?userId=${user?.id}`),
      ]);

      const applications = appsRes.data;
      setStats({
        totalOpportunities: oppsRes.data.length,
        applications: applications.length,
        pending: applications.filter((app) => app.status === 'pending').length,
        approved: applications.filter((app) => app.status === 'approved').length,
        rejected: applications.filter((app) => app.status === 'rejected').length,
      });
    } catch (error) {
      console.error('Erro ao carregar dados do dashboard:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      accessibilityLabel="Dashboard com estatísticas profissionais"
    >
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Dashboard
        </Text>

        <View style={styles.statsGrid}>
          <View style={styles.statCard} accessibilityRole="summary">
            <Text style={styles.statNumber}>{stats.totalOpportunities}</Text>
            <Text style={styles.statLabel}>Vagas Disponíveis</Text>
          </View>

          <View style={styles.statCard} accessibilityRole="summary">
            <Text style={styles.statNumber}>{stats.applications}</Text>
            <Text style={styles.statLabel}>Total de Candidaturas</Text>
          </View>

          <View style={[styles.statCard, styles.statCardPending]} accessibilityRole="summary">
            <Text style={styles.statNumber}>{stats.pending}</Text>
            <Text style={styles.statLabel}>Pendentes</Text>
          </View>

          <View style={[styles.statCard, styles.statCardApproved]} accessibilityRole="summary">
            <Text style={styles.statNumber}>{stats.approved}</Text>
            <Text style={styles.statLabel}>Aprovadas</Text>
          </View>

          <View style={[styles.statCard, styles.statCardRejected]} accessibilityRole="summary">
            <Text style={styles.statNumber}>{stats.rejected}</Text>
            <Text style={styles.statLabel}>Recusadas</Text>
          </View>
        </View>

        <View style={styles.progressSection}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Progresso
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(stats.applications / Math.max(stats.totalOpportunities, 1)) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText} accessibilityRole="text">
            {stats.applications} de {stats.totalOpportunities} oportunidades
          </Text>
        </View>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statCardPending: {
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  statCardApproved: {
    borderLeftWidth: 4,
    borderLeftColor: '#059669',
  },
  statCardRejected: {
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  progressSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563eb',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#6b7280',
  },
});

