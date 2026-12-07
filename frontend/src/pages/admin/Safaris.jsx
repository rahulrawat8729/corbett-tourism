
import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Trees } from 'lucide-react'
import api from '../../services/api'

const initialForm = {
  name: '',
  safari_type: 'jeep',
  zone: '',
  description: '',
  price: '',
  duration: '',
  image_path: '',
  is_available: true,
}

const safariImages = [
  { value: 'images/safaris/safari-1.jpeg', label: 'safari-1.jpeg' },
  { value: 'images/safaris/safari-2.jpeg', label: 'safari-2.jpeg' },
  { value: 'images/safaris/safari-3.jpeg', label: 'safari-3.jpeg' },
  { value: 'images/safaris/safari-4.jpeg', label: 'safari-4.jpeg' },
  { value: 'images/safaris/safari-5.jpeg', label: 'safari-5.jpeg' },
]

function Safaris() {
  const [safaris, setSafaris] = useState([])
  const [formData, setFormData] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const fetchSafaris = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await api.get('safaris/manage/')
      setSafaris(response.data)
    } catch (err) {
      console.error(err)
      setError('Unable to load safaris. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSafaris()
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

  const openEditForm = (safari) => {
    setEditingId(safari.id)

    setFormData({
      name: safari.name || '',
      safari_type: safari.safari_type || 'jeep',
      zone: safari.zone || '',
      description: safari.description || '',
      price: safari.price || '',
      duration: safari.duration || '',
      image_path: safari.image_path || '',
      is_available: safari.is_available,
    })

    setError('')
    setSuccess('')
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData(initialForm)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      if (editingId) {
        await api.patch(
          `safaris/manage/${editingId}/`,
          formData
        )
        setSuccess('Safari updated successfully.')
      } else {
        await api.post('safaris/manage/', formData)
        setSuccess('Safari added successfully.')
      }

      closeForm()
      await fetchSafaris()
    } catch (err) {
      console.error(err)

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
      'Are you sure you want to delete this safari?'
    )

    if (!confirmed) return

    try {
      setError('')
      await api.delete(`safaris/manage/${id}/`)
      setSuccess('Safari deleted successfully.')
      await fetchSafaris()
    } catch (err) {
      console.error(err)
      setError('Unable to delete safari. Please try again.')
    }
  }

  const getSafariType = (type) => {
    return type === 'jeep' ? 'Jeep Safari' : 'Canter Safari'
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Safaris</h1>
          <p className="text-gray-500 mt-1">
            Manage your safari listings.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-green-800 hover:bg-green-900 text-white px-5 py-3 rounded-lg transition"
        >
          <Plus size={19} />
          Add Safari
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
            Loading safaris...
          </p>
        ) : safaris.length === 0 ? (
          <div className="p-10 text-center">
            <Trees size={40} className="mx-auto text-gray-400 mb-3" />
            <p className="text-gray-600">No safaris found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-4 text-sm font-semibold text-gray-600">Safari</th>
                  <th className="p-4 text-sm font-semibold text-gray-600">Type</th>
                  <th className="p-4 text-sm font-semibold text-gray-600">Zone</th>
                  <th className="p-4 text-sm font-semibold text-gray-600">Price</th>
                  <th className="p-4 text-sm font-semibold text-gray-600">Duration</th>
                  <th className="p-4 text-sm font-semibold text-gray-600">Status</th>
                  <th className="p-4 text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {safaris.map((safari) => (
                  <tr key={safari.id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3 min-w-48">
                        {safari.image ? (
                          <img
                            src={safari.image}
                            alt={safari.name}
                            className="w-14 h-12 object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-14 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                            <Trees className="text-green-800" />
                          </div>
                        )}

                        <span className="font-medium text-gray-900">
                          {safari.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-gray-600">
                      {getSafariType(safari.safari_type)}
                    </td>

                    <td className="p-4 text-gray-600">{safari.zone}</td>

                    <td className="p-4 text-gray-700">₹{safari.price}</td>

                    <td className="p-4 text-gray-700">{safari.duration}</td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          safari.is_available
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {safari.is_available ? 'Available' : 'Unavailable'}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditForm(safari)}
                          title="Edit safari"
                          className="p-2 text-blue-700 hover:bg-blue-50 rounded-lg"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(safari.id)}
                          title="Delete safari"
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
                {editingId ? 'Edit Safari' : 'Add New Safari'}
              </h2>

              <button
                onClick={closeForm}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Safari Name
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Safari Type
                  </label>
                  <select
                    name="safari_type"
                    value={formData.safari_type}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                  >
                    <option value="jeep">Jeep Safari</option>
                    <option value="canter">Canter Safari</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Zone
                  </label>
                  <input
                    type="text"
                    name="zone"
                    value={formData.zone}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                  />
                </div>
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
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g. 3-4 hours"
                    required
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Select Safari Image
                </label>

                <select
                  name="image_path"
                  value={formData.image_path}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-700"
                >
                  <option value="">Select an image</option>
                  {safariImages.map((image) => (
                    <option key={image.value} value={image.value}>
                      {image.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="is_available"
                  checked={formData.is_available}
                  onChange={handleChange}
                  className="w-4 h-4 accent-green-800"
                />
                Safari is available
              </label>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={closeForm}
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
                      ? 'Update Safari'
                      : 'Add Safari'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Safaris
