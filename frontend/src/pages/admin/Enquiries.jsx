
import { useEffect, useState } from 'react'
import { ClipboardList, Eye, X, Trash2 } from 'lucide-react'
import api from '../../services/api'

function Enquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [selectedEnquiry, setSelectedEnquiry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const token = localStorage.getItem('accessToken')

        const response = await api.get('enquiries/manage/', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        setEnquiries(response.data)
      } catch {
        setError('Unable to load enquiries. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchEnquiries()
  }, [])

  const getStatusStyle = (status) => {
    const styles = {
      pending: 'bg-yellow-50 text-yellow-700',
      contacted: 'bg-blue-50 text-blue-700',
      confirmed: 'bg-green-50 text-green-700',
      cancelled: 'bg-red-50 text-red-700',
    }

    return styles[status?.toLowerCase()] || 'bg-gray-100 text-gray-700'
  }

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id)
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('accessToken')

      const response = await api.patch(
        `enquiries/manage/${id}/`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setEnquiries((previous) =>
        previous.map((enquiry) =>
          enquiry.id === id ? response.data : enquiry
        )
      )

      setSelectedEnquiry((previous) =>
        previous?.id === id ? response.data : previous
      )

      setSuccess('Enquiry status updated successfully.')
    } catch {
      setError('Unable to update enquiry status. Please try again.')
    } finally {
      setUpdatingId(null)
    }
  }

  const handleDelete = async (enquiry) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the enquiry from ${enquiry.customer_name}?`
    )

    if (!confirmed) return

    setDeletingId(enquiry.id)
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('accessToken')

      await api.delete(`enquiries/manage/${enquiry.id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setEnquiries((previous) =>
        previous.filter((item) => item.id !== enquiry.id)
      )

      if (selectedEnquiry?.id === enquiry.id) {
        setSelectedEnquiry(null)
      }

      setSuccess('Enquiry deleted successfully.')
    } catch {
      setError('Unable to delete enquiry. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  const detailItems = selectedEnquiry
    ? [
        { label: 'Customer Name', value: selectedEnquiry.customer_name },
        { label: 'Email', value: selectedEnquiry.email },
        { label: 'Phone', value: selectedEnquiry.phone },
        { label: 'Enquiry Type', value: selectedEnquiry.enquiry_type },
        { label: 'Travel Date', value: selectedEnquiry.travel_date },
        { label: 'Number of Guests', value: selectedEnquiry.number_of_guests },
      ]
    : []

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Customer Enquiries
        </h1>

        <p className="text-gray-500 mt-1">
          View and manage customer travel enquiries.
        </p>
      </div>

      {error && (
        <p className="bg-red-50 text-red-700 p-4 rounded-lg mb-5">
          {error}
        </p>
      )}

      {success && (
        <p className="bg-green-50 text-green-800 p-4 rounded-lg mb-5">
          {success}
        </p>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b flex items-center gap-3">
          <ClipboardList className="text-green-800" size={22} />

          <div>
            <h2 className="font-bold text-gray-900">All Enquiries</h2>
            <p className="text-sm text-gray-500">
              {enquiries.length} enquiries received
            </p>
          </div>
        </div>

        {loading && (
          <p className="p-6 text-gray-500">Loading enquiries...</p>
        )}

        {!loading && enquiries.length === 0 && !error && (
          <p className="p-6 text-gray-500">No enquiries found.</p>
        )}

        {!loading && enquiries.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Travel Date</th>
                  <th className="px-6 py-4">Guests</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {enquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {enquiry.customer_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {enquiry.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-gray-700">
                      {enquiry.phone}
                    </td>

                    <td className="px-6 py-4 capitalize">
                      {enquiry.enquiry_type}
                    </td>

                    <td className="px-6 py-4 text-gray-700">
                      {enquiry.travel_date}
                    </td>

                    <td className="px-6 py-4 text-gray-700">
                      {enquiry.number_of_guests}
                    </td>

                    <td className="px-6 py-4">
                      <select
                        value={enquiry.status}
                        disabled={updatingId === enquiry.id}
                        onChange={(e) =>
                          handleStatusChange(enquiry.id, e.target.value)
                        }
                        className={`px-3 py-2 rounded-lg text-sm font-medium border-0 outline-none cursor-pointer disabled:opacity-50 ${getStatusStyle(enquiry.status)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedEnquiry(enquiry)}
                          className="flex items-center gap-2 bg-green-50 hover:bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-medium transition"
                        >
                          <Eye size={16} />
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(enquiry)}
                          disabled={deletingId === enquiry.id}
                          className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 px-3 py-2 rounded-lg text-sm font-medium transition disabled:opacity-50"
                        >
                          <Trash2 size={16} />
                          {deletingId === enquiry.id ? 'Deleting...' : 'Delete'}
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

      {/* Enquiry Details Popup */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Enquiry Details
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Enquiry ID: #{selectedEnquiry.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="text-gray-500 hover:text-gray-900"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {detailItems.map((item) => (
                  <div key={item.label}>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="font-medium text-gray-900 mt-1 capitalize break-words">
                      {item.value || 'Not provided'}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Status</p>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusStyle(selectedEnquiry.status)}`}
                >
                  {selectedEnquiry.status}
                </span>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">
                  Customer Message
                </p>
                <div className="bg-gray-50 rounded-lg p-4 text-gray-700 whitespace-pre-wrap">
                  {selectedEnquiry.message || 'No additional message.'}
                </div>
              </div>
            </div>

            <div className="p-6 border-t">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="w-full bg-green-900 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Enquiries
