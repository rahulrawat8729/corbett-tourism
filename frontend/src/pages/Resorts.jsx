
import { useEffect, useState } from 'react'
import api from '../services/api'
import ListingCard from '../components/ListingCard'

function Resorts() {
  const [resorts, setResorts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('resorts/')
      .then((response) => setResorts(response.data))
      .catch(() => setError('Unable to load resorts. Please try again later.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-green-700 font-semibold uppercase tracking-widest">
          Stay With Us
        </p>
        <h1 className="text-4xl font-bold text-gray-900 mt-2">Our Resorts</h1>
        <p className="text-gray-600 mt-3">
          Find your perfect stay near Jim Corbett.
        </p>
      </div>

      {loading && <p>Loading resorts...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && resorts.length === 0 && (
        <p>No resorts are currently available.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {resorts.map((resort) => (
          <ListingCard
            key={resort.id}
            title={resort.name}
            description={resort.description}
            image={resort.image}
            price={resort.price_per_night}
            priceLabel="Price per night"
            details={[resort.location, `${resort.max_guests} Guests`]}
            enquiryType="resort"
            buttonLabel="Enquire"
          />
        ))}
      </div>
    </section>
  )
}

export default Resorts
