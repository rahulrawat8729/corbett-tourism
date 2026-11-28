
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function ListingCard({
  title,
  description,
  image,
  price,
  priceLabel,
  details,
  enquiryType,
  buttonLabel,
}) {
  const navigate = useNavigate()

  const handleEnquiry = () => {
    navigate('/contact', {
      state: {
        enquiryType,
        itemName: title,
      },
    })
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">
      {image ? (
        <img
          src={image}
          alt={title}
          className="w-full h-56 object-cover"
        />
      ) : (
        <div className="w-full h-56 bg-green-100 flex items-center justify-center">
          <span className="text-green-800 font-semibold">
            Corbett Tourism
          </span>
        </div>
      )}

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900">
          {title}
        </h3>

        <p className="text-gray-600 mt-3 line-clamp-3">
          {description}
        </p>

        {details?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {details.map((detail, index) => (
              <span
                key={index}
                className="text-xs bg-green-50 text-green-800 px-3 py-1 rounded-full"
              >
                {detail}
              </span>
            ))}
          </div>
        )}

        <div className="border-t mt-5 pt-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-500">
              {priceLabel}
            </p>

            <p className="text-2xl font-bold text-green-800">
              ₹{Number(price).toLocaleString('en-IN')}
            </p>
          </div>

          <button
            type="button"
            onClick={handleEnquiry}
            className="flex items-center gap-1 bg-green-900 hover:bg-green-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition whitespace-nowrap"
          >
            {buttonLabel}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ListingCard
