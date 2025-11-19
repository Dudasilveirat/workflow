'use client'

import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { api } from '../services/api'
import { useQueryClient } from '@tanstack/react-query'

export default function OpportunitiesList({ opportunities, loading }) {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [selectedOpp, setSelectedOpp] = useState(null)
  const [applying, setApplying] = useState(false)

  const handleApply = async (opportunityId) => {
    if (!user) {
      alert('Você precisa estar logado para se candidatar')
      return
    }

    setApplying(true)
    try {
      await api.post('/applications', {
        userId: user.id,
        opportunityId,
        status: 'pending',
      })
      queryClient.invalidateQueries(['applications'])
      alert('Candidatura enviada com sucesso!')
      setSelectedOpp(null)
    } catch (error) {
      alert('Não foi possível enviar a candidatura')
    } finally {
      setApplying(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-lg text-gray-600">Carregando oportunidades...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Oportunidades</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {opportunities?.map((opp) => (
          <div
            key={opp.id}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedOpp(opp)}
            role="article"
            aria-label={`Vaga: ${opp.title} na empresa ${opp.company}`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setSelectedOpp(opp)
              }
            }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2">{opp.title}</h3>
            <p className="text-gray-600 mb-2">{opp.company}</p>
            <p className="text-sm text-gray-500 mb-2">📍 {opp.location}</p>
            <p className="text-sm text-blue-600 font-semibold mb-2">
              {opp.type}
            </p>
            <p className="text-lg font-semibold text-green-600">
              {opp.salary || 'A combinar'}
            </p>
          </div>
        ))}
      </div>

      {selectedOpp && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedOpp(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="modal-title" className="text-2xl font-bold mb-4">
              {selectedOpp.title}
            </h2>
            <p className="text-lg text-gray-600 mb-4">{selectedOpp.company}</p>

            <div className="space-y-2 mb-4">
              <p>
                <strong>Localização:</strong> {selectedOpp.location}
              </p>
              <p>
                <strong>Tipo:</strong> {selectedOpp.type}
              </p>
              <p>
                <strong>Salário:</strong> {selectedOpp.salary || 'A combinar'}
              </p>
            </div>

            <div className="mb-4">
              <h3 className="font-bold mb-2">Descrição</h3>
              <p className="text-gray-700">
                {selectedOpp.description || 'Sem descrição disponível.'}
              </p>
            </div>

            <div className="mb-4">
              <h3 className="font-bold mb-2">Requisitos</h3>
              <p className="text-gray-700">
                {selectedOpp.requirements || 'Não especificado.'}
              </p>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => handleApply(selectedOpp.id)}
                disabled={applying}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
                aria-label="Candidatar-se a esta vaga"
              >
                {applying ? 'Enviando...' : 'Candidatar-se'}
              </button>
              <button
                onClick={() => setSelectedOpp(null)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                aria-label="Fechar detalhes da vaga"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

