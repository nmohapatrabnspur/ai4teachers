import { useState } from 'react'

const FAQ = () => {
  const [openAccordion, setOpenAccordion] = useState(null)
  const [showAllFaqs, setShowAllFaqs] = useState(false)
  const [expandedAnswers, setExpandedAnswers] = useState({})

  const faqs = [
    {
      question: 'क्या AI का इस्तेमाल करने के लिए technical knowledge चाहिए?',
      answer: 'बिल्कुल नहीं! ChatGPT और Canva जैसे tools बहुत आसान हैं। आप बस अपने सवाल टाइप करें जैसे आप WhatsApp पर message करते हैं। कोई coding या technical skill नहीं चाहिए।',
      moreInfo: 'Most AI tools are designed with simple interfaces. You can start with voice input if typing is difficult. Many tools also have mobile apps that work just like any other app on your phone. The learning curve is similar to learning WhatsApp or YouTube - very manageable for any teacher.'
    },
    {
      question: 'Will AI replace teachers?',
      answer: 'No! AI is a tool to help teachers, not replace them. Students need human connection, emotional support, and mentorship that only teachers can provide. AI helps with repetitive tasks so teachers can focus on actual teaching.',
      moreInfo: 'Think of AI like a smart assistant that helps with paperwork, content creation, and planning. Just like calculators didn\'t replace math teachers but made calculations easier, AI won\'t replace teachers but will make teaching more effective. The human elements - understanding student emotions, cultural context, and individual needs - remain irreplaceable.'
    },
    {
      question: 'Are these AI tools free?',
      answer: 'Most tools mentioned have free versions that are sufficient for basic use. ChatGPT has a free tier, Canva offers free accounts for educators, and tools like Quizizz and Gamma are free. Paid versions offer more features but aren\'t necessary to start.',
      moreInfo: 'Free versions typically include: ChatGPT (20 messages/3 hours), Canva (unlimited designs with watermark), Quizizz (unlimited quizzes), Gamma (3 presentations/month). Paid versions cost ₹500-2000/month but offer unlimited usage, priority access, and advanced features. Start free, upgrade only if needed.'
    },
    {
      question: 'Can AI work in Hindi and other Indian languages?',
      answer: 'Yes! Most modern AI tools like ChatGPT, Claude, and Gemini support Hindi, Tamil, Telugu, Bengali, and other Indian languages. You can ask questions in Hindi and get responses in Hindi too.',
      moreInfo: 'Supported languages include: Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Urdu, and more. You can even ask AI to translate content between languages or create bilingual materials. The accuracy is quite good for major Indian languages, though English responses tend to be more detailed.'
    },
    {
      question: 'How do I start using AI tools in my classroom?',
      answer: 'Start small! Pick one tool like ChatGPT and try creating a simple lesson plan. Use the ready-made prompts from this guide. Practice with 2-3 prompts, then gradually explore more features. Remember to always verify AI outputs with your textbooks.',
      moreInfo: 'Week 1: Create one lesson plan using AI. Week 2: Generate a simple quiz. Week 3: Try making a visual aid with Canva. Week 4: Experiment with explaining a difficult concept. Set aside 30 minutes weekly to practice. Join teacher WhatsApp groups to share experiences and learn from others.'
    },
    {
      question: 'What if my school doesn\'t have good internet connectivity?',
      answer: 'Many AI tools work on mobile data too. You can prepare content at home using AI, then bring printed materials to class. Tools like Canva allow offline editing once templates are downloaded. Focus on preparation rather than live usage.',
      moreInfo: 'Offline strategies: Download Canva templates at home, use AI to create printable worksheets, generate lesson plans in advance, create question banks offline. Many tools work with 2G/3G speeds. Consider using AI during off-peak hours when internet is faster. Collaborate with nearby schools for shared internet resources.'
    },
    {
      question: 'How accurate is AI-generated educational content?',
      answer: 'AI is generally accurate for basic educational content but can make mistakes. Always cross-check with NCERT textbooks and official curriculum. Use AI as a starting point, then add your expertise and local context to make it perfect for your students.',
      moreInfo: 'Accuracy rates: Math/Science concepts (95%+), Historical facts (90%+), Current events (80%+), Cultural contexts (70%+). Common errors include outdated information, cultural misunderstandings, and oversimplification. Always verify dates, statistics, and cultural references. Use multiple sources for important content.'
    },
    {
      question: 'Can I use AI to grade student assignments?',
      answer: 'AI can help with objective questions (MCQs, fill-in-blanks) but subjective answers need human judgment. Use AI to generate answer keys and rubrics, but final evaluation should consider student creativity, effort, and individual progress.',
      moreInfo: 'AI grading works well for: Multiple choice, true/false, mathematical calculations, grammar checks. Needs human review for: Creative writing, critical thinking, cultural understanding, effort assessment. Use AI to create detailed rubrics and suggested grades, but make final decisions yourself considering each student\'s journey.'
    },
    {
      question: 'What about student data privacy and safety?',
      answer: 'Never share student names, photos, or personal information with AI tools. Use generic examples like "Student A" or "Class 10 student". Most educational AI tools are safe, but always read their privacy policies before use.',
      moreInfo: 'Safe practices: Use initials instead of full names, avoid sharing test scores or personal details, don\'t upload student photos, use school-provided accounts when available. Most AI companies don\'t store educational conversations permanently. Check if your school has approved AI tool policies before starting.'
    },
    {
      question: 'How can I convince my principal/colleagues to use AI?',
      answer: 'Start by showing results! Create one impressive lesson plan or visual aid using AI, then share it. Demonstrate time savings and improved student engagement. Offer to conduct a small workshop for interested colleagues.',
      moreInfo: 'Success strategies: Create before/after examples of your teaching materials, track time saved (e.g., "Lesson planning now takes 15 minutes instead of 1 hour"), share positive student feedback, start with one willing colleague as a pilot, address concerns about job security by emphasizing AI as a teaching assistant, not replacement.'
    },
    {
      question: 'What if AI gives wrong information about Indian history or culture?',
      answer: 'AI sometimes lacks nuanced understanding of Indian contexts. Always verify historical facts, cultural references, and local examples with authentic Indian sources. Use AI for structure and ideas, but add your cultural expertise.',
      moreInfo: 'Common AI mistakes: Oversimplified cultural explanations, Western-biased perspectives, outdated historical interpretations, generic festival descriptions. Always cross-reference with: NCERT textbooks, Archaeological Survey of India, local cultural experts, regional literature. Use AI for lesson structure, then enrich with authentic Indian perspectives.'
    },
    {
      question: 'Can AI help with parent-teacher communication?',
      answer: 'Yes! AI can help draft parent messages, create progress reports, and translate communications into regional languages. Use it to write clear, positive messages about student progress and homework instructions.',
      moreInfo: 'Practical uses: Draft WhatsApp messages for homework updates, create personalized progress reports, translate important notices into local languages, write positive reinforcement messages, prepare talking points for parent meetings. Always review messages for cultural sensitivity and school policy compliance before sending.'
    }
  ]

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index)
  }

  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600">Common questions from teachers about using AI</p>
        </div>

        <div className="space-y-4">
          {faqs.slice(0, showAllFaqs ? faqs.length : 6).map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
              <button 
                className="w-full flex justify-between items-center p-6 text-left"
                onClick={() => toggleAccordion(index)}
              >
                <span className="font-semibold text-gray-800">{faq.question}</span>
                <i className={`fas fa-chevron-down text-gray-400 transition-transform ${
                  openAccordion === index ? 'rotate-180' : ''
                }`}></i>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${
                openAccordion === index ? 'max-h-96 pb-6' : 'max-h-0'
              }`}>
                <div className="px-6">
                  <p className="text-gray-600 mb-3">{faq.answer}</p>
                  <button 
                    onClick={() => setExpandedAnswers(prev => ({...prev, [index]: !prev[index]}))}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                  >
                    <i className="fas fa-info-circle mr-2"></i>
                    Know More
                  </button>
                  {expandedAnswers[index] && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                      <p className="text-gray-700 text-sm">{faq.moreInfo}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {faqs.length > 6 && (
            <div className="text-center mt-8">
              <button 
                onClick={() => setShowAllFaqs(!showAllFaqs)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition"
              >
                {showAllFaqs ? (
                  <><i className="fas fa-chevron-up mr-2"></i>Show Less</>
                ) : (
                  <><i className="fas fa-chevron-down mr-2"></i>Show More FAQs ({faqs.length - 6} more)</>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default FAQ