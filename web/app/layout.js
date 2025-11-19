import './globals.css'
import { Inter } from 'next/font/google'
import { QueryProvider } from './providers/QueryProvider'
import { AuthProvider } from '../contexts/AuthContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'WorkFlow - Plataforma de Recolocação',
  description: 'Plataforma digital para auxiliar profissionais em recolocação no mercado de trabalho',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <QueryProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
