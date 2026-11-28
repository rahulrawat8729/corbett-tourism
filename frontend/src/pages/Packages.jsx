
import { useEffect, useState } from 'react'
import api from '../services/api'
import ListingCard from '../components/ListingCard'

function Packages() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('packages/')
      .then((response) => setPackages(response.data))
      .catch(() => setError('Unable to load packages. Please try again later.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-green-700 font-semibold uppercase tracking-widest">
          Plan Your Journey
        </p>
        <h1 className="text-4xl font-bold text-gray-900 mt-2">
          Tour Packages
        </h1>
        <p className="text-gray-600 mt-3">
          Choose a package for your Corbett adventure.
        </p>
      </div>

      {loading && <p>Loading packages...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && packages.length === 0 && (
        <p>No packages are currently available.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {packages.map((item) => (
          <ListingCard
            key={item.id}
            title={item.name}
            description={item.description}
            image={item.image}
            price={item.price_per_person}
            priceLabel="Price per person"
            details={[item.duration]}
            enquiryType="package"
            buttonLabel="Enquire Now"
          />
        ))}
      </div>
    </section>
  )
}

export default Packages
