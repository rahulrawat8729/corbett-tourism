
import { useEffect, useState } from 'react'
import api from '../services/api'
import ListingCard from '../components/ListingCard'

function Safaris() {
  const [safaris, setSafaris] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('safaris/')
      .then((response) => setSafaris(response.data))
      .catch(() => setError('Unable to load safaris. Please try again later.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-green-700 font-semibold uppercase tracking-widest">
          Wild Adventures
        </p>
        <h1 className="text-4xl font-bold text-gray-900 mt-2">
          Safari Experiences
        </h1>
        <p className="text-gray-600 mt-3">
          Explore the wilderness of Jim Corbett.
        </p>
      </div>

      {loading && <p>Loading safaris...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && safaris.length === 0 && (
        <p>No safaris are currently available.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {safaris.map((safari) => (
          <ListingCard
            key={safari.id}
            title={safari.name}
            description={safari.description}
            image={safari.image}
            price={safari.price}
            priceLabel="Safari price"
            details={[
              safari.safari_type,
              safari.zone,
              safari.duration,
            ]}
            enquiryType="safari"
            buttonLabel="Book Safari"
          />
        ))}
      </div>
    </section>
  )
}

export default Safaris
