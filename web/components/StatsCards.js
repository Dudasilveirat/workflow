'use client'

export default function StatsCards({ stats }) {
  const cards = [
    {
      label: 'Vagas Disponíveis',
      value: stats.totalOpportunities,
      color: 'blue',
    },
    {
      label: 'Total de Candidaturas',
      value: stats.applications,
      color: 'blue',
    },
    {
      label: 'Pendentes',
      value: stats.pending,
      color: 'yellow',
      borderColor: 'border-yellow-500',
    },
    {
      label: 'Aprovadas',
      value: stats.approved,
      color: 'green',
      borderColor: 'border-green-500',
    },
    {
      label: 'Recusadas',
      value: stats.rejected,
      color: 'red',
      borderColor: 'border-red-500',
    },
  ]

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4"
      role="region"
      aria-label="Estatísticas de candidaturas"
    >
      {cards.map((card) => (
        <div
          key={card.label}
          className={`bg-white rounded-lg shadow p-6 ${
            card.borderColor ? `border-l-4 ${card.borderColor}` : ''
          }`}
          role="article"
          aria-label={`${card.label}: ${card.value}`}
        >
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {card.value}
          </div>
          <div className="text-sm text-gray-600">{card.label}</div>
        </div>
      ))}
    </div>
  )
}

