export default function Footer() {
  return (
    <footer className="bg-earth-900 text-earth-100 py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} Climate-Driven Infectious Disease Prediction Platform
          </p>
          <p className="text-xs mt-2 text-earth-300">
            Empowering health authorities with early predictions of infectious disease spread
          </p>
        </div>
      </div>
    </footer>
  )
}


