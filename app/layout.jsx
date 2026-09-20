import './globals.css'

export const metadata = {
  title: 'SITUC Nepal — Dignity at Work',
  description: 'SITUC Nepal is a democratic trade union confederation building dignity, fairness, and social security for workers across Nepal.',
  generator: 'v0.app',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
}

export const viewport = {
  colorScheme: 'light',
  themeColor: '#DC143C',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
