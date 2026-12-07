
import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Package } from 'lucide-react'
import api from '../../services/api'

const initialForm = {
  name: '',
  description: '',
  duration: '',
  price_per_person: '',
  inclusions: '',
  image: '',
  is_available: true,
}

const packageImages = [
  { value: 'images/packages/package-1.jpeg', label: 'package-1.jpeg' },
  { value: 'images/packages/package-2.jpeg', label: 'package-2.jpeg' },
  { value: 'images/packages/package-3.jpeg', label: 'package-3.jpeg' },
  { value: 'images/packages/package-4.jpeg', label: 'package-4.jpeg' },
  { value: 'images/packages/package-5.jpeg', label: 'package-5.jpeg' },
]

function Packages() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingPackage, setEditingPackage] = useState(null)
  const [formData, setFormData] = useState(initialForm)
  const [saving, setSaving] = useState(false)

  const fetchPackages = async () => {
    try {
      setLoading(true)
      const response = await api.get('packages/manage/')
      setPackages(response.data)
      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to load packages.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPackages()
  }, [])

  const openAddModal = () => {
    setEditingPackage(null)
    setFormData(initialForm)
    setShowModal(true)
  }

  const openEditModal = (item) => {
    setEditingPackage(item)

    setFormData({
      name: item.name || '',
      description: item.description || '',
      duration: item.duration || '',
      price_per_person: item.price_per_person || '',
      inclusions: item.inclusions || '',
      image: item.image || '',
      is_available: item.is_available,
    })

    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingPackage(null)
    setFormData(initialForm)
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editingPackage) {
        await api.patch(
          `packages/manage/${editingPackage.id}/`,
          formData
        )
      } else {
        await api.post('packages/manage/', formData)
      }

      closeModal()
      await fetchPackages()
    } catch (err) {
      console.error(err)
      setError('Unable to save package. Please check your details and try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this package?'
    )

    if (!confirmed) return

    try {
      await api.delete(`packages/manage/${id}/`)
      await fetchPackages()
    } catch (err) {
      console.error(err)
      setError('Unable to delete package.')
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Packages</h1>
          <p className="text-gray-500 mt-1">
            Manage your tourism packages.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800 transition"
        >
          <Plus size={18} />
          Add Package
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-5">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-gray-500">Loading packages...</p>
      ) : packages.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center shadow-sm">
          <Package size={40} className="mx-auto text-gray-400 mb-3" />
          <p className="text-gray-600">No packages found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="px-6 py-4">Package</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Price / Person</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {packages.map((item) => (
                  <tr key={item.id} className="text-sm">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 min-w-52">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                            <Package className="text-gray-400" size={20} />
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-gray-800">
                            {item.name}
                          </p>
                          <p className="text-gray-500 text-xs mt-1 line-clamp-1 max-w-52">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {item.duration}
                    </td>

                    <td className="px-6 py-4 font-medium text-gray-800">
                      ₹{Number(item.price_per_person).toLocaleString('en-IN')}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.is_available
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {item.is_available ? 'Available' : 'Unavailable'}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => openEditModal(item)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete"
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
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-gray-800">
                {editingPackage ? 'Edit Package' : 'Add New Package'}
              </h2>

              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Package Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="Example: Jungle Adventure Package"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="Describe the package..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration
                  </label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="2 Nights / 3 Days"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Per Person (₹)
                  </label>
                  <input
                    type="number"
                    name="price_per_person"
                    value={formData.price_per_person}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="5000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Inclusions
                </label>
                <textarea
                  name="inclusions"
                  value={formData.inclusions}
                  onChange={handleChange}
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="Example: Hotel stay, Breakfast, Jeep Safari"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Separate each inclusion with a comma.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Package Image
                </label>

                <select
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
                >
                  <option value="">Select an image</option>
                  {packageImages.map((image) => (
                    <option key={image.value} value={image.value}>
                      {image.label}
                    </option>
                  ))}
                </select>

                {formData.image && (
                  <p className="text-xs text-gray-500 mt-2">
                    Selected: {formData.image.split('/').pop()}
                  </p>
                )}
              </div>

              <label className="flex items-center gap-3 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="is_available"
                  checked={formData.is_available}
                  onChange={handleChange}
                  className="w-4 h-4 accent-green-700"
                />
                Package is available
              </label>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 bg-green-700 text-white rounded-lg hover:bg-green-800 disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingPackage
                      ? 'Update Package'
                      : 'Save Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Packages
