const HeroSection = () => {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero-gradient text-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Empowering Indian Teachers with <span className="text-yellow-400">AI Technology</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              A complete guide for teachers of Mathematics, Science, Social Studies, and more to integrate AI tools in their classrooms - No technical background needed!
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('subjects')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
              >
                <i className="fas fa-book-open mr-2"></i>Explore by Subject
              </button>
              <button 
                onClick={() => scrollToSection('tools')}
                className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105"
              >
                <i className="fas fa-tools mr-2"></i>View AI Tools
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="animate-floating">
                <div className="w-80 h-80 bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/20">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-red-500/80 rounded-xl p-4 text-center">
                      <i className="fas fa-calculator text-2xl mb-2"></i>
                      <p className="text-xs">Math</p>
                    </div>
                    <div className="bg-blue-500/80 rounded-xl p-4 text-center">
                      <i className="fas fa-flask text-2xl mb-2"></i>
                      <p className="text-xs">Science</p>
                    </div>
                    <div className="bg-green-500/80 rounded-xl p-4 text-center">
                      <i className="fas fa-globe-asia text-2xl mb-2"></i>
                      <p className="text-xs">Geography</p>
                    </div>
                    <div className="bg-purple-500/80 rounded-xl p-4 text-center">
                      <i className="fas fa-landmark text-2xl mb-2"></i>
                      <p className="text-xs">History</p>
                    </div>
                    <div className="bg-yellow-500/80 rounded-xl p-4 text-center">
                      <i className="fas fa-robot text-2xl mb-2"></i>
                      <p className="text-xs">AI</p>
                    </div>
                    <div className="bg-pink-500/80 rounded-xl p-4 text-center">
                      <i className="fas fa-dna text-2xl mb-2"></i>
                      <p className="text-xs">Biology</p>
                    </div>
                  </div>
                  <div className="mt-6 text-center">
                    <p className="text-lg font-semibold">🇮🇳 Made for India</p>
                    <p className="text-sm text-gray-200">CBSE | ICSE | State Boards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection