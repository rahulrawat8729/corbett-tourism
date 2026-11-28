
import { Mail, Phone, MapPin } from 'lucide-react'
import EnquiryForm from '../components/EnquiryForm'

function Contact() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-green-700 font-semibold uppercase tracking-widest">
            Get In Touch
          </p>

          <h1 className="text-4xl font-bold text-gray-900 mt-2">
            Plan Your Corbett Trip
          </h1>

          <p className="text-gray-600 mt-4">
            Tell us about your travel plans. We'll help you make your trip memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <Mail className="text-green-800" size={28} />
              <h3 className="font-bold text-lg mt-4">Email</h3>
              <p className="text-gray-600 mt-2">
                Contact us for travel enquiries.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <Phone className="text-green-800" size={28} />
              <h3 className="font-bold text-lg mt-4">Phone</h3>
              <p className="text-gray-600 mt-2">
                Get in touch with our team.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <MapPin className="text-green-800" size={28} />
              <h3 className="font-bold text-lg mt-4">Location</h3>
              <p className="text-gray-600 mt-2">
                Jim Corbett, Ramnagar, Uttarakhand.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <EnquiryForm />
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
