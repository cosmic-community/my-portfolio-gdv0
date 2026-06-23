import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-32 text-center">
      <h1 className="text-6xl font-extrabold gradient-text">404</h1>
      <p className="mt-4 text-xl text-gray-600">Oops! This page doesn't exist.</p>
      <Link href="/" className="mt-8 inline-block px-6 py-3 gradient-bg text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-shadow">
        Go Home
      </Link>
    </div>
  )
}