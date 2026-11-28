
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import api from '../services/api'

function EnquiryForm() {
  const location = useLocation()

  const selectedType = location.state?.enquiryType || 'resort'
  const selectedItem = location.state?.itemName || ''

  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    phone: '',
    enquiry_type: selectedType,
    travel_date: '',
    number_of_guests: 1,
    message: '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: name === 'number_of_guests' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setSuccess('')
    setError('')

    const finalMessage = selectedItem
      ? `Interested in: ${selectedItem}\n\n${formData.message}`
      : formData.message

    try {
      await api.post('enquiries/', {
        ...formData,
        message: finalMessage,
      })

      setSuccess('Thank you! Your enquiry has been submitted successfully.')

      setFormData({
        customer_name: '',
        email: '',
        phone: '',
        enquiry_type: selectedType,
        travel_date: '',
        number_of_guests: 1,
        message: '',
      })
    } catch (err) {
      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : 'Unable to submit your enquiry. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Send an Enquiry
      </h2>

      <p className="text-gray-600 mb-6">
        Share your trip details and we'll get in touch with you.
      </p>

      {selectedItem && (
        <div className="bg-green-50 border border-green-100 rounded-lg p-4 mb-5">
          <p className="text-sm text-green-700">Your selected option</p>
          <p className="font-semibold text-green-900">{selectedItem}</p>
        </div>
      )}

      {success && (
        <p className="bg-green-50 text-green-800 p-4 rounded-lg mb-5">
          {success}
        </p>
      )}

      {error && (
        <p className="bg-red-50 text-red-700 p-4 rounded-lg mb-5">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-medium mb-2">Full Name</label>
          <input
            type="text"
            name="customer_name"
            value={formData.customer_name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            placeholder="Enter your phone number"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Enquiry Type</label>
          <select
            name="enquiry_type"
            value={formData.enquiry_type}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
          >
            <option value="resort">Resort</option>
            <option value="safari">Safari</option>
            <option value="package">Package</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">Travel Date</label>
          <input
            type="date"
            name="travel_date"
            value={formData.travel_date}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Number of Guests</label>
          <input
            type="number"
            name="number_of_guests"
            value={formData.number_of_guests}
            onChange={handleChange}
            min="1"
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Additional Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            placeholder="Tell us about your requirements..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-900 hover:bg-green-800 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
        >
          {loading ? 'Submitting...' : 'Submit Enquiry'}
        </button>
      </form>
    </div>
  )
}

export default EnquiryForm
