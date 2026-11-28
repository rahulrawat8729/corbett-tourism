
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import api from '../services/api'
import ListingCard from './ListingCard'

function FeaturedPackages() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('packages/')
      .then((response) => {
        setPackages(response.data.slice(0, 3))
      })
      .catch(() => {
        setError('Unable to load featured packages.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-green-700 font-semibold uppercase tracking-widest">
            Discover Our Packages
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Popular Tour Packages
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore our specially designed packages and enjoy
            an unforgettable experience in Jim Corbett.
          </p>
        </div>

        {loading && (
          <p className="text-center text-gray-600">
            Loading packages...
          </p>
        )}

        {error && (
          <p className="text-center text-red-600">{error}</p>
        )}

        {!loading && !error && packages.length === 0 && (
          <p className="text-center text-gray-600">
            No packages are currently available.
          </p>
        )}

        {!loading && !error && packages.length > 0 && (
          <>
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

            <div className="text-center mt-10">
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 bg-green-800 hover:bg-green-900 text-white font-semibold px-6 py-3 rounded-lg transition"
              >
                View All Packages
                <ArrowRight size={18} />
              </Link>
            </div>
          </>
        )}

      </div>
    </section>
  )
}

export default FeaturedPackages
