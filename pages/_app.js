import '../styles/globals.css'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export default function App({ Component, pageProps }) {
  return (
    <div className={inter.className + " bg-dark-900 text-gray-100"}>
      <Component {...pageProps} />
      {/* Optional: analytics */}
      {/* <Script src="https://..."/> */}
    </div>
  )
}
