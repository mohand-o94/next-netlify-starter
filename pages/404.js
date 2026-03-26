import Head from 'next/head'
import Header from '@components/Header'
import Footer from '@components/Footer'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container">
      <Head>
        <title>404 - Page Not Found</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <Header title="404 - Page Not Found" />
        <p className="description">
          The page you are looking for does not exist.
        </p>
        <Link href="/">Go back home</Link>
      </main>

      <Footer />
    </div>
  )
}
