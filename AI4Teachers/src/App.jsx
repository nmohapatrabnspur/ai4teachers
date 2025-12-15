import { useState } from 'react'
import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'
import AIToolsSection from './components/AIToolsSection'
import SubjectModal from './components/SubjectModal'
import FAQ from './components/FAQ'

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [expandedSamples, setExpandedSamples] = useState({})

  const openModal = (subject) => {
    setSelectedSubject(subject)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setSelectedSubject(null)
  }

  const copyPrompt = (button) => {
    const promptText = button.parentElement.querySelector('.font-mono p').textContent
    navigator.clipboard.writeText(promptText)
    button.innerHTML = '<i class="fas fa-check mr-2"></i>Copied!'
    setTimeout(() => {
      button.innerHTML = '<i class="fas fa-copy mr-2"></i>Copy Prompt'
    }, 2000)
  }

  return (
    <div className="bg-gray-50 font-poppins">
      <Navigation />
      <HeroSection />
      
      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">60+</div>
              <p className="text-gray-600">AI Tools Covered</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">8+</div>
              <p className="text-gray-600">Subjects Included</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-orange-600 mb-2">100+</div>
              <p className="text-gray-600">Ready Prompts</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-600 mb-2">NEP</div>
              <p className="text-gray-600">2020 Aligned</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why AI Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Should Teachers Use AI?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">AI is not here to replace teachers - it's here to empower them and reduce their workload</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-clock text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Save Time</h3>
              <p className="text-gray-600">Automate repetitive tasks like creating question papers, grading, and preparing lesson plans. Spend more time actually teaching.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-users text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Personalized Learning</h3>
              <p className="text-gray-600">Create customized content for different learning levels. Help struggling students and challenge advanced learners simultaneously.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-lightbulb text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Better Engagement</h3>
              <p className="text-gray-600">Create interactive content, visual aids, and engaging activities that capture students' attention and make learning fun.</p>
            </div>
          </div>
        </div>
      </section>

      <AIToolsSection />

      {/* Subject-wise Guide */}
      <section id="subjects" className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Subject-Wise AI Guide</h2>
            <p className="text-blue-200">Click on your subject to see specific AI use cases and prompts</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: 'math', name: 'Mathematics', icon: 'fas fa-calculator', color: 'red', desc: 'Algebra, Geometry, Calculus, Statistics' },
              { id: 'physics', name: 'Physics', icon: 'fas fa-atom', color: 'blue', desc: 'Mechanics, Optics, Electricity, Modern Physics' },
              { id: 'chemistry', name: 'Chemistry', icon: 'fas fa-flask', color: 'green', desc: 'Organic, Inorganic, Physical Chemistry' },
              { id: 'biology', name: 'Biology', icon: 'fas fa-dna', color: 'pink', desc: 'Botany, Zoology, Human Biology, Ecology' },
              { id: 'history', name: 'History', icon: 'fas fa-landmark', color: 'amber', desc: 'Ancient, Medieval, Modern, World History' },
              { id: 'geography', name: 'Geography', icon: 'fas fa-globe-asia', color: 'teal', desc: 'Physical, Human, Indian Geography' },
              { id: 'polsci', name: 'Political Science', icon: 'fas fa-balance-scale', color: 'indigo', desc: 'Indian Polity, Constitution, Governance' },
              { id: 'economics', name: 'Economics', icon: 'fas fa-chart-line', color: 'orange', desc: 'Micro, Macro, Indian Economy' }
            ].map(subject => (
              <div 
                key={subject.id}
                className="bg-white/10 backdrop-blur rounded-2xl p-6 cursor-pointer border border-white/20 hover:scale-105 transition-transform"
                onClick={() => openModal(subject.id)}
              >
                <div className="text-center">
                  <div className={`w-20 h-20 bg-${subject.color}-500 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <i className={`${subject.icon} text-3xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
                  <p className="text-blue-200 text-sm">{subject.desc}</p>
                  <button className="mt-4 bg-white/20 px-4 py-2 rounded-full text-sm hover:bg-white/30 transition">
                    View Guide <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Prompts Section */}
      <section id="tips" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Ready-to-Use AI Prompts</h2>
            <p className="text-gray-600">Copy these prompts and use them directly with ChatGPT or Claude</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Create Lesson Plan',
                icon: 'fas fa-book',
                color: 'blue',
                prompt: 'Create a 45-minute lesson plan for Class 10 CBSE students on [topic]. Include: learning objectives, 5-minute warm-up activity, main teaching points, one interactive activity, assessment questions, and homework. Make it engaging for Indian students.'
              },
              {
                title: 'Generate Question Paper',
                icon: 'fas fa-file-alt',
                color: 'green',
                prompt: 'Create a question paper for Class [X] [Subject] covering [chapters]. Include: 5 MCQs (1 mark each), 5 short answer questions (2 marks each), 3 long answer questions (5 marks each). Follow CBSE pattern. Total marks: 30.'
              },
              {
                title: 'Simplify Concept',
                icon: 'fas fa-lightbulb',
                color: 'purple',
                prompt: 'Explain [concept] to a Class [X] student in simple Hindi-English mix. Use everyday Indian examples like cricket, festivals, or local food to explain. Include an analogy and a real-world application.'
              },
              {
                title: 'Classroom Activity',
                icon: 'fas fa-puzzle-piece',
                color: 'orange',
                prompt: 'Suggest 3 interactive classroom activities to teach [topic] to Class [X] students. Activities should require minimal materials available in Indian schools. Include group activities and individual tasks.'
              },
              {
                title: 'Create Visual Content',
                icon: 'fas fa-image',
                color: 'pink',
                prompt: 'Design a visual infographic for [topic] suitable for Class [X] students. Include key points, diagrams, and Indian examples. Make it colorful and easy to understand for classroom display.'
              },
              {
                title: 'Assessment Rubric',
                icon: 'fas fa-clipboard-check',
                color: 'indigo',
                prompt: 'Create a detailed assessment rubric for [subject] project on [topic] for Class [X]. Include criteria for content knowledge, presentation skills, creativity, and research quality. Use 4-point scale.'
              }
            ].map((item, index) => {
              const sampleOutputs = {
                'Create Lesson Plan': `<strong>Lesson Plan: Quadratic Equations (Class 10 CBSE)</strong><br><br>
                <strong>Learning Objectives:</strong><br>
                • Students will solve quadratic equations using factorization<br>
                • Apply quadratic equations to real-world problems<br><br>
                <strong>Warm-up (5 min):</strong> Quick mental math - perfect squares from 1² to 15²<br><br>
                <strong>Main Teaching:</strong><br>
                1. Introduction using cricket ball trajectory (10 min)<br>
                2. Factorization method with examples (15 min)<br>
                3. Real-world problem: Calculating field dimensions (10 min)<br><br>
                <strong>Interactive Activity:</strong> Students work in pairs to solve problems about train speeds between Delhi-Mumbai<br><br>
                <strong>Assessment:</strong> Exit ticket with 2 quick problems<br>
                <strong>Homework:</strong> Worksheet with 5 problems using Indian contexts`,
                'Generate Question Paper': `<strong>Class 10 Mathematics - Quadratic Equations (30 Marks)</strong><br><br>
                <strong>Section A: MCQs (1 mark each)</strong><br>
                1. The roots of x² - 5x + 6 = 0 are: (a) 2,3 (b) 1,6 (c) -2,-3 (d) 5,1<br>
                2. If discriminant = 0, the quadratic equation has: (a) No real roots (b) Two equal roots...<br><br>
                <strong>Section B: Short Answer (2 marks each)</strong><br>
                1. Solve: 2x² - 7x + 3 = 0 by factorization<br>
                2. Find the discriminant of 3x² + 2x - 1 = 0<br><br>
                <strong>Section C: Long Answer (5 marks each)</strong><br>
                1. A cricket ball is thrown upward. Its height h(t) = -5t² + 20t + 1.8 meters. Find when it hits the ground.<br>
                2. The area of a rectangular plot is 528 m². If length exceeds breadth by 23m, find dimensions.`,
                'Simplify Concept': `<strong>Photosynthesis Explained Simply</strong><br><br>
                <strong>Simple Explanation:</strong> Photosynthesis matlab plants ka khana banane ka process hai, bilkul jaise aapki mummy kitchen mein khana banati hai!<br><br>
                <strong>Analogy:</strong> Jaise aap breakfast ke liye bread, butter aur jam mix karte ho, waise hi plants sunlight, water aur CO₂ ko mix karke glucose (sugar) banate hain.<br><br>
                <strong>Indian Example:</strong> Neem tree, mango tree, ya ghar ke tulsi plant - sab yahi process karte hain. Subah ki sunlight mein chlorophyll (green color) sunlight capture karta hai.<br><br>
                <strong>Real Application:</strong> Isliye plants oxygen dete hain jo hum breathe karte hain. Agar photosynthesis na ho, toh no oxygen, no food, no life!`,
                'Classroom Activity': `<strong>Activities for Teaching Fractions (Class 6)</strong><br><br>
                <strong>Activity 1: Roti Division Game</strong><br>
                Materials: Paper circles (rotis), colored pencils<br>
                Students divide paper rotis into equal parts, color fractions. Group work: Make different fractions, compare sizes.<br><br>
                <strong>Activity 2: Cricket Score Fractions</strong><br>
                Materials: Blackboard, chalk<br>
                Individual: Convert cricket scores like 156/4 into mixed numbers. Understand runs per wicket as fractions.<br><br>
                <strong>Activity 3: Festival Sweet Distribution</strong><br>
                Materials: Cardboard pieces (sweets)<br>
                Group activity: Distribute 'ladoos' equally among family members. Practice equivalent fractions through sharing.`,
                'Create Visual Content': `<strong>Water Cycle Infographic Design</strong><br><br>
                <strong>Title:</strong> "Jal Chakra - The Water Cycle" (with Hindi-English mix)<br><br>
                <strong>Visual Elements:</strong><br>
                • Bright blue background with clouds<br>
                • Indian landscape: Ganges river, Himalayas, Arabian Sea<br>
                • Arrows showing evaporation from Dal Lake, condensation in monsoon clouds<br><br>
                <strong>Key Points in Boxes:</strong><br>
                1. Evaporation (Bhapikaran) - Sun heats water<br>
                2. Condensation - Clouds form<br>
                3. Precipitation - Monsoon rains<br>
                4. Collection - Rivers flow to sea<br><br>
                <strong>Indian Examples:</strong> Kerala monsoons, Rajasthan drought, Cherrapunji rainfall`,
                'Assessment Rubric': `<strong>Science Project Rubric: Solar System Model (Class 8)</strong><br><br>
                <strong>Content Knowledge (25 points)</strong><br>
                • Excellent (4): All planets accurate with detailed facts<br>
                • Good (3): Most planets correct with good facts<br>
                • Satisfactory (2): Basic planet info, some errors<br>
                • Needs Improvement (1): Limited/incorrect information<br><br>
                <strong>Presentation Skills (25 points)</strong><br>
                • Excellent (4): Clear, confident, engages audience<br>
                • Good (3): Clear presentation, some interaction<br><br>
                <strong>Creativity (25 points)</strong><br>
                • Use of local materials, innovative design, Indian space mission connections<br><br>
                <strong>Research Quality (25 points)</strong><br>
                • Multiple reliable sources, ISRO website references, current space news`
              }
              
              return (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className={`w-10 h-10 bg-${item.color}-100 rounded-lg flex items-center justify-center mr-3`}>
                      <i className={`${item.icon} text-${item.color}-600`}></i>
                    </div>
                    <h3 className="font-bold text-gray-800">{item.title}</h3>
                  </div>
                  <div className="bg-gray-100 rounded-xl p-4 text-sm text-gray-700 font-mono mb-4">
                    <p>"{item.prompt}"</p>
                  </div>
                  <div className="mb-4">
                    <button 
                      onClick={() => setExpandedSamples(prev => ({...prev, [index]: !prev[index]}))}
                      className="flex items-center justify-between w-full text-left font-semibold text-gray-700 mb-2 text-sm hover:text-blue-600 transition"
                    >
                      Sample Output:
                      <i className={`fas fa-chevron-${expandedSamples[index] ? 'up' : 'down'} text-xs`}></i>
                    </button>
                    {expandedSamples[index] && (
                      <div className="bg-blue-50 rounded-xl p-4 text-sm text-gray-700 border-l-4 border-blue-400">
                        <div dangerouslySetInnerHTML={{ __html: sampleOutputs[item.title] }} />
                      </div>
                    )}
                  </div>
                  <button 
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    onClick={(e) => copyPrompt(e.target)}
                  >
                    <i className="fas fa-copy mr-2"></i>Copy Prompt
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Best Practices for Using AI</h2>
            <p className="text-gray-600">Follow these tips to get the most out of AI tools</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: 'fas fa-check', color: 'green', title: 'Always Verify', desc: 'Always cross-check AI-generated content with textbooks. AI can make mistakes!' },
              { icon: 'fas fa-user-edit', color: 'blue', title: 'Personalize Output', desc: 'Add your own examples and modify AI content to suit your students\' needs.' },
              { icon: 'fas fa-language', color: 'purple', title: 'Use Regional Language', desc: 'Ask AI to explain in Hindi, Tamil, or any regional language for better understanding.' },
              { icon: 'fas fa-redo', color: 'orange', title: 'Iterate & Refine', desc: 'If the first response isn\'t perfect, ask AI to modify or improve it.' },
              { icon: 'fas fa-shield-alt', color: 'red', title: 'Student Privacy', desc: 'Never share student names or personal information with AI tools.' },
              { icon: 'fas fa-graduation-cap', color: 'teal', title: 'Teach AI Literacy', desc: 'Help students understand how to use AI responsibly and ethically.' }
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`w-12 h-12 bg-${item.color}-100 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <i className={`${item.icon} text-${item.color}-600 text-xl`}></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />

      <SubjectModal 
        isOpen={modalOpen}
        onClose={closeModal}
        subject={selectedSubject}
      />
    </div>
  )
}

export default App