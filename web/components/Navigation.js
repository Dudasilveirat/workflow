'use client'

import { useAuth } from '../contexts/AuthContext'

export default function Navigation({ activeTab, setActiveTab }) {
  const { logout } = useAuth()

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', ariaLabel: 'Ir para dashboard' },
    {
      id: 'opportunities',
      label: 'Oportunidades',
      ariaLabel: 'Ver oportunidades de emprego',
    },
    { id: 'profile', label: 'Perfil', ariaLabel: 'Ver e editar perfil' },
  ]

  return (
    <nav
      className="bg-blue-600 text-white shadow-lg"
      role="navigation"
      aria-label="Navegação principal"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-xl font-bold">WorkFlow</h1>

          <div className="flex space-x-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 ${
                  activeTab === tab.id
                    ? 'bg-blue-700 font-semibold'
                    : 'hover:bg-blue-700'
                }`}
                aria-label={tab.ariaLabel}
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                {tab.label}
              </button>
            ))}

            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
              aria-label="Sair da conta"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

