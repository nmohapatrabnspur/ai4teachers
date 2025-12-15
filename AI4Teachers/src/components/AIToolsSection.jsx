import { useState } from 'react'

const AIToolsSection = () => {
  const [activeTab, setActiveTab] = useState('all')

  const tools = [
    {
      name: 'ChatGPT / Claude',
      category: ['content', 'assessment'],
      color: 'green',
      icon: 'fas fa-comment-dots',
      price: 'Free + Paid',
      description: 'Best for: Lesson plans, explanations, question papers, simplifying concepts in Hindi/English',
      tags: ['Lesson Plans', 'Q&A', 'Explanations']
    },
    {
      name: 'Canva AI',
      category: ['visual', 'content'],
      color: 'purple',
      icon: 'fas fa-palette',
      price: 'Free for Teachers',
      description: 'Best for: Presentations, posters, infographics, worksheets with Indian themes',
      tags: ['Presentations', 'Posters', 'Worksheets']
    },
    {
      name: 'Quizizz',
      category: ['assessment'],
      color: 'yellow',
      icon: 'fas fa-gamepad',
      price: 'Free',
      description: 'Best for: Interactive quizzes, gamified assessments, homework - works on mobile!',
      tags: ['Quizzes', 'Games', 'Reports']
    },
    {
      name: 'Gamma AI',
      category: ['visual', 'content'],
      color: 'blue',
      icon: 'fas fa-presentation',
      price: 'Free',
      description: 'Best for: Auto-generate beautiful presentations from just a topic name!',
      tags: ['Auto PPT', 'Beautiful', 'Fast']
    },
    {
      name: 'Perplexity AI',
      category: ['content'],
      color: 'teal',
      icon: 'fas fa-search',
      price: 'Free',
      description: 'Best for: Research with sources, fact-checking, finding latest information with citations',
      tags: ['Research', 'Sources', 'Current']
    },
    {
      name: 'Wolfram Alpha',
      category: ['content', 'assessment'],
      color: 'red',
      icon: 'fas fa-square-root-alt',
      price: 'Free + Paid',
      description: 'Best for: Math problem solving, step-by-step solutions, graphs, scientific calculations',
      tags: ['Math', 'Science', 'Steps']
    },
    {
      name: 'Gemini',
      category: ['content', 'assessment'],
      color: 'indigo',
      icon: 'fas fa-brain',
      price: 'Free',
      description: 'Google\'s AI for lesson planning, content creation, and multilingual support',
      tags: ['Multilingual', 'Creative', 'Free']
    },
    {
      name: 'Kahoot',
      category: ['assessment'],
      color: 'pink',
      icon: 'fas fa-trophy',
      price: 'Free + Paid',
      description: 'Interactive learning games, live quizzes, and student engagement platform',
      tags: ['Live Quiz', 'Engagement', 'Competition']
    },
    {
      name: 'Padlet',
      category: ['visual', 'content'],
      color: 'orange',
      icon: 'fas fa-sticky-note',
      price: 'Free + Paid',
      description: 'Digital bulletin boards, collaborative walls, and interactive displays',
      tags: ['Collaboration', 'Digital Board', 'Interactive']
    },
    {
      name: 'Mentimeter',
      category: ['assessment', 'visual'],
      color: 'cyan',
      icon: 'fas fa-poll',
      price: 'Free + Paid',
      description: 'Live polls, word clouds, Q&A sessions for interactive classroom engagement',
      tags: ['Live Polls', 'Word Cloud', 'Feedback']
    },
    {
      name: 'Grammarly',
      category: ['content'],
      color: 'emerald',
      icon: 'fas fa-spell-check',
      price: 'Free + Paid',
      description: 'AI writing assistant for error-free lesson plans, emails, and educational content',
      tags: ['Grammar', 'Writing', 'Proofreading']
    },
    {
      name: 'Loom',
      category: ['visual', 'content'],
      color: 'violet',
      icon: 'fas fa-video',
      price: 'Free + Paid',
      description: 'Screen recording for creating video lessons, tutorials, and explanations',
      tags: ['Video', 'Screen Record', 'Tutorials']
    }
  ]

  const filteredTools = activeTab === 'all' 
    ? tools 
    : tools.filter(tool => tool.category.includes(activeTab))

  return (
    <section id="tools" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Essential AI Tools for Teachers</h2>
          <p className="text-gray-600">Start with these beginner-friendly tools - most are free!</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
            { id: 'all', label: 'All Tools' },
            { id: 'content', label: 'Content Creation' },
            { id: 'assessment', label: 'Assessment' },
            { id: 'visual', label: 'Visual Aids' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-full border-2 border-blue-600 font-medium transition ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool, index) => (
            <div key={index} className={`bg-gradient-to-br from-${tool.color}-50 to-${tool.color}-100 rounded-2xl p-6 border border-${tool.color}-200`}>
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-${tool.color}-500 rounded-xl flex items-center justify-center mr-4`}>
                  <i className={`${tool.icon} text-white text-xl`}></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{tool.name}</h3>
                  <span className={`text-sm text-${tool.color}-600`}>{tool.price}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className={`bg-${tool.color}-200 text-${tool.color}-800 px-3 py-1 rounded-full text-xs`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AIToolsSection