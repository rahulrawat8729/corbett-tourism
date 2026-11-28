
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xl font-bold mb-2">Corbett Tourism</h2>
        <p className="text-gray-400">
          Explore the wild beauty of Jim Corbett National Park.
        </p>
        <p className="text-gray-500 text-sm mt-5">
          © {new Date().getFullYear()} Corbett Tourism. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
