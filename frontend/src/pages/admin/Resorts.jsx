
import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Building2 } from 'lucide-react'
import api from '../../services/api'

const API_ORIGIN = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
)
  .replace(/\/+$/, '')
  .replace(/\/api$/, '')

const RESORT_IMAGES = [
  'images/resorts/resort-1.jpeg',
  'images/resorts/resort-2.jpeg',
  'images/resorts/resort-3.jpeg',
  'images/resorts/resort-4.jpeg',
  'images/resorts/resort-5.jpeg',
]

const initialForm = {
  name: '',
  location: '',
  description: '',
  price_per_night: '',
  max_guests: 2,
  facilities: '',
  image: '',
  is_available: true,
}

function Resorts() {
  const [resorts, setResorts] = useState([])
  const [formData, setFormData] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchResorts = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('resorts/manage/')
      setResorts(response.data)
    } catch (err) {
      setError('Unable to load resorts. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchResorts()
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const openAddForm = () => {
    setEditingId(null)
    setFormData(initialForm)
    setError('')
    setSuccess('')
    setShowForm(true)
  }

  const openEditForm = (resort) => {
    const selectedImage = RESORT_IMAGES.find((path) => {
      const fileName = path.split('/').pop().replace('.jpeg', '')
      return resort.image?.includes(fileName)
    }) || ''

    setEditingId(resort.id)

    setFormData({
      name: resort.name,
      location: resort.location,
      description: resort.description,
      price_per_night: resort.price_per_night,
      max_guests: resort.max_guests,
      facilities: resort.facilities || '',
      image: selectedImage,
      is_available: resort.is_available,
    })

    setError('')
    setSuccess('')
    setShowForm(true)
  }

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null

    if (imagePath.startsWith('http')) {
      return imagePath
    }

    return `${API_ORIGIN}/static/${imagePath}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      if (editingId) {
        await api.patch(
          `resorts/manage/${editingId}/`,
          formData
        )

        setSuccess('Resort updated successfully.')
      } else {
        await api.post('resorts/manage/', formData)

        setSuccess('Resort added successfully.')
      }

      setShowForm(false)
      setFormData(initialForm)
      setEditingId(null)

      await fetchResorts()
    } catch (err) {
      const responseData = err.response?.data

      const message = responseData
        ? Object.entries(responseData)
            .map(([key, value]) => `${key}: ${value}`)
            .join(' ')
        : 'Something went wrong. Please try again.'

      setError(message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this resort?'
    )

    if (!confirmed) return

    try {
      setError('')
      await api.delete(`resorts/manage/${id}/`)

      setSuccess('Resort deleted successfully.')
      await fetchResorts()
    } catch (err) {
      setError('Unable to delete resort. Please try again.')
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Resorts
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your resort listings.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-lg transition"
        >
          <Plus size={19} />
          Add Resort
        </button>
      </div>

      {success && (
        <div className="bg-green-100 text-green-800 p-3 rounded-lg mb-4">
          {success}
        </div>
      )}

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <p className="p-8 text-center text-gray-500">
            Loading resorts...
          </p>
        ) : resorts.length === 0 ? (
          <div className="p-10 text-center">
            <Building2 size={40} className="mx-auto text-gray-400 mb-3" />
            <p className="text-gray-600">No resorts found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-4 text-sm font-semibold text-gray-600">
                    Resort
                  </th>
                  <th className="p-4 text-sm font-semibold text-gray-600">
                    Location
                  </th>
                  <th className="p-4 text-sm font-semibold text-gray-600">
                    Price / Night
                  </th>
                  <th className="p-4 text-sm font-semibold text-gray-600">
                    Guests
                  </th>
                  <th className="p-4 text-sm font-semibold text-gray-600">
                    Status
                  </th>
                  <th className="p-4 text-sm font-semibold text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {resorts.map((resort) => (
                  <tr key={resort.id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3 min-w-48">
                        {resort.image ? (
                          <img
                            src={resort.image}
                            alt={resort.name}
                            className="w-14 h-12 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-14 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                            <Building2 className="text-green-800" />
                          </div>
                        )}

                        <span className="font-medium text-gray-900">
                          {resort.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-gray-600">
                      {resort.location}
                    </td>

                    <td className="p-4 text-gray-700">
                      ₹{resort.price_per_night}
                    </td>

                    <td className="p-4 text-gray-700">
                      {resort.max_guests}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          resort.is_available
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {resort.is_available
                          ? 'Available'
                          : 'Unavailable'}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditForm(resort)}
                          title="Edit resort"
                          className="p-2 text-blue-700 hover:bg-blue-50 rounded-lg"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(resort.id)}
                          title="Delete resort"
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl shadow-xl">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-xl font-bold text-gray-900">
                {editingId ? 'Edit Resort' : 'Add New Resort'}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Resort Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Price per Night (₹)
                  </label>
                  <input
                    type="number"
                    name="price_per_night"
                    value={formData.price_per_night}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Maximum Guests
                  </label>
                  <input
                    type="number"
                    name="max_guests"
                    value={formData.max_guests}
                    onChange={handleChange}
                    min="1"
                    required
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Facilities
                </label>
                <textarea
                  name="facilities"
                  value={formData.facilities}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Swimming Pool, Wi-Fi, Restaurant"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Select Resort Image
                </label>

                <select
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                >
                  <option value="">Select an image</option>

                  {RESORT_IMAGES.map((imagePath) => (
                    <option key={imagePath} value={imagePath}>
                      {imagePath.split('/').pop()}
                    </option>
                  ))}
                </select>

                {formData.image && (
                  <div className="mt-3">
                    <p className="text-sm text-gray-500 mb-2">
                      Image Preview
                    </p>

                    <img
                      src={getImageUrl(formData.image)}
                      alt="Selected resort"
                      className="w-56 h-36 object-cover rounded-lg border"
                    />
                  </div>
                )}
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="is_available"
                  checked={formData.is_available}
                  onChange={handleChange}
                  className="w-4 h-4 accent-green-800"
                />
                Resort is available
              </label>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-green-800 hover:bg-green-900 text-white rounded-lg disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Resort'
                      : 'Add Resort'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Resorts
