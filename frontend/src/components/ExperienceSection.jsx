
import { TreePine, TentTree, Compass } from 'lucide-react'

const experiences = [
  {
    icon: TreePine,
    title: 'Jungle Safaris',
    description: 'Explore the forest and experience exciting wildlife adventures.',
  },
  {
    icon: TentTree,
    title: 'Beautiful Resorts',
    description: 'Enjoy comfortable stays surrounded by natural beauty.',
  },
  {
    icon: Compass,
    title: 'Tour Packages',
    description: 'Choose convenient packages for your next Corbett trip.',
  },
]

function ExperienceSection() {
  return (
    <section className="bg-green-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Explore Our Experiences
          </h2>
          <p className="text-gray-600 mt-4">
            Everything you need for a memorable Corbett holiday.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition"
              >
                <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center">
                  <Icon size={28} className="text-green-700" />
                </div>

                <h3 className="text-xl font-bold mt-6 text-gray-900">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-3 leading-7">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
