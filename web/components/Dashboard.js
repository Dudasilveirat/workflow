'use client'

import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import Navigation from './Navigation'
import StatsCards from './StatsCards'
import OpportunitiesList from './OpportunitiesList'
import ProfileSection from './ProfileSection'

export default function Dashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')

  const { data: opportunities, isLoading: loadingOpps } = useQuery({
    queryKey: ['opportunities'],
    queryFn: async () => {
      const res = await api.get('/opportunities')
      return res.data
    },
  })

  const { data: applications, isLoading: loadingApps } = useQuery({
    queryKey: ['applications', user?.id],
    queryFn: async () => {
      if (!user?.id) return []
      const res = await api.get(`/applications?userId=${user.id}`)
      return res.data
    },
    enabled: !!user?.id,
  })

  const stats = {
    totalOpportunities: opportunities?.length || 0,
    applications: applications?.length || 0,
    pending: applications?.filter((app) => app.status === 'pending').length || 0,
    approved: applications?.filter((app) => app.status === 'approved').length || 0,
    rejected: applications?.filter((app) => app.status === 'rejected').length || 0,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Olá, {user?.name || 'Usuário'}! 👋
              </h1>
              <p className="text-gray-600">
                Bem-vindo à plataforma de recolocação profissional
              </p>
            </div>

            <StatsCards stats={stats} />

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Progresso de Candidaturas
              </h2>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      (stats.applications /
                        Math.max(stats.totalOpportunities, 1)) *
                      100
                    }%`,
                  }}
                  role="progressbar"
                  aria-valuenow={stats.applications}
                  aria-valuemin={0}
                  aria-valuemax={stats.totalOpportunities}
                  aria-label="Progresso de candidaturas"
                />
              </div>
              <p className="text-sm text-gray-600">
                {stats.applications} de {stats.totalOpportunities} oportunidades
              </p>
            </div>
          </div>
        )}

        {activeTab === 'opportunities' && (
          <OpportunitiesList
            opportunities={opportunities}
            loading={loadingOpps}
          />
        )}

        {activeTab === 'profile' && <ProfileSection />}
      </main>
    </div>
  )
}

