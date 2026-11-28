
import { useEffect, useState } from 'react'
import {
  Building2,
  Trees,
  Package,
  ClipboardList,
  Clock,
} from 'lucide-react'
import api from '../../services/api'

function Dashboard() {
  const [stats, setStats] = useState({
    resorts: 0,
    safaris: 0,
    packages: 0,
    enquiries: 0,
  })

  const [recentEnquiries, setRecentEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('accessToken')

        const headers = {
          Authorization: `Bearer ${token}`,
        }

        const [resortsRes, safarisRes, packagesRes, enquiriesRes] =
          await Promise.all([
            api.get('resorts/'),
            api.get('safaris/'),
            api.get('packages/'),
            api.get('enquiries/manage/', { headers }),
          ])

        setStats({
          resorts: resortsRes.data.length,
          safaris: safarisRes.data.length,
          packages: packagesRes.data.length,
          enquiries: enquiriesRes.data.length,
        })

        setRecentEnquiries(enquiriesRes.data.slice(0, 5))
      } catch {
        setError('Unable to load dashboard data. Please login again.')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const cards = [
    {
      title: 'Total Resorts',
      value: stats.resorts,
      icon: Building2,
    },
    {
      title: 'Total Safaris',
      value: stats.safaris,
      icon: Trees,
    },
    {
      title: 'Total Packages',
      value: stats.packages,
      icon: Package,
    },
    {
      title: 'Total Enquiries',
      value: stats.enquiries,
      icon: ClipboardList,
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 mt-1">
          Welcome to your Corbett Tourism admin panel.
        </p>
      </div>

      {error && (
        <p className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{card.title}</p>
                  <h2 className="text-3xl font-bold text-gray-900 mt-2">
                    {loading ? '...' : card.value}
                  </h2>
                </div>

                <div className="bg-green-50 p-3 rounded-lg">
                  <Icon className="text-green-800" size={25} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mt-8">
        <div className="p-6 border-b flex items-center gap-2">
          <Clock className="text-green-800" size={20} />
          <h2 className="text-lg font-bold text-gray-900">
            Recent Enquiries
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-gray-500">Loading enquiries...</p>
        ) : recentEnquiries.length === 0 ? (
          <p className="p-6 text-gray-500">No enquiries found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Travel Date</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentEnquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="border-t">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {enquiry.customer_name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {enquiry.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 capitalize">
                      {enquiry.enquiry_type}
                    </td>

                    <td className="px-6 py-4">
                      {enquiry.travel_date}
                    </td>

                    <td className="px-6 py-4">
                      <span className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-xs font-medium capitalize">
                        {enquiry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
