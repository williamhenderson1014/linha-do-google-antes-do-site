import './globals.css'

export const metadata = {
  title: 'A linha do Google antes do site',
  description:
    'Maqueta com dados inventados sobre onde acontece o primeiro contato de uma escola online.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
