import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';

export default function OpportunityDetailScreen() {
  const route = useRoute();
  const { opportunity } = route.params;
  const { user } = useAuth();
  const [applied, setApplied] = useState(false);

  const handleApply = async () => {
    if (!user) {
      Alert.alert('Erro', 'Você precisa estar logado para se candidatar');
      return;
    }

    try {
      await api.post('/applications', {
        userId: user.id,
        opportunityId: opportunity.id,
        status: 'pending',
      });
      setApplied(true);
      Alert.alert('Sucesso', 'Candidatura enviada com sucesso!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível enviar a candidatura');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          {opportunity.title}
        </Text>
        <Text style={styles.company} accessibilityRole="text">
          {opportunity.company}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Localização:</Text>
          <Text style={styles.infoValue}>{opportunity.location}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Tipo:</Text>
          <Text style={styles.infoValue}>{opportunity.type}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Salário:</Text>
          <Text style={styles.infoValue}>{opportunity.salary || 'A combinar'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Descrição
          </Text>
          <Text style={styles.description} accessibilityRole="text">
            {opportunity.description || 'Sem descrição disponível.'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Requisitos
          </Text>
          <Text style={styles.description} accessibilityRole="text">
            {opportunity.requirements || 'Não especificado.'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.applyButton, applied && styles.appliedButton]}
          onPress={handleApply}
          disabled={applied}
          accessibilityRole="button"
          accessibilityLabel={applied ? 'Candidatura já enviada' : 'Candidatar-se a esta vaga'}
          accessibilityHint={applied ? 'Você já se candidatou a esta vaga' : 'Envia sua candidatura para esta vaga'}
        >
          <Text style={styles.applyButtonText}>
            {applied ? 'Candidatura Enviada ✓' : 'Candidatar-se'}
          </Text>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  company: {
    fontSize: 18,
    color: '#6b7280',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    width: 100,
  },
  infoValue: {
    fontSize: 16,
    color: '#111827',
    flex: 1,
  },
  section: {
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  applyButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  appliedButton: {
    backgroundColor: '#059669',
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

