import { useState } from 'react'

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-full flex items-center justify-center">
              <i className="fas fa-chalkboard-teacher text-blue-900"></i>
            </div>
            <span className="text-xl font-bold text-gray-800">AI Shiksha</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <button onClick={() => scrollToSection('home')} className="text-gray-600 hover:text-blue-600 transition">Home</button>
            <button onClick={() => scrollToSection('tools')} className="text-gray-600 hover:text-blue-600 transition">AI Tools</button>
            <button onClick={() => scrollToSection('subjects')} className="text-gray-600 hover:text-blue-600 transition">Subjects</button>
            <button onClick={() => scrollToSection('tips')} className="text-gray-600 hover:text-blue-600 transition">Tips</button>
            <button onClick={() => scrollToSection('faq')} className="text-gray-600 hover:text-blue-600 transition">FAQ</button>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-600"
          >
            <i className="fas fa-bars text-2xl"></i>
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-100">Home</button>
          <button onClick={() => scrollToSection('tools')} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-100">AI Tools</button>
          <button onClick={() => scrollToSection('subjects')} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-100">Subjects</button>
          <button onClick={() => scrollToSection('tips')} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-100">Tips</button>
          <button onClick={() => scrollToSection('faq')} className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-100">FAQ</button>
        </div>
      )}
    </nav>
  )
}

export default Navigation