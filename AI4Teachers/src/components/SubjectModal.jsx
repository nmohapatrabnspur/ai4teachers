const SubjectModal = ({ isOpen, onClose, subject }) => {
  if (!isOpen || !subject) return null

  const subjectData = {
    math: {
      title: '🧮 Mathematics',
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-blue-500 p-4 rounded-full">
                <i className="fas fa-calculator text-white text-2xl"></i>
              </div>
            </div>
            <h3 className="text-center font-bold text-blue-800 mb-2">Mathematics + AI = Powerful Learning</h3>
            <p className="text-center text-blue-600 text-sm">Transform abstract concepts into engaging, visual experiences</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-blue-600">AI Use Cases for Math Teachers</h4>
            <ul className="space-y-2">
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate step-by-step solutions for complex problems</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create practice worksheets with varying difficulty levels</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Explain concepts using real-world Indian examples</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate visual representations of mathematical concepts</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create word problems based on Indian context</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Design interactive math games and puzzles</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate differentiated assignments for mixed-ability classes</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-purple-600">Recommended Tools</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Wolfram Alpha</strong> - Step solutions</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChatGPT</strong> - Explanations</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>GeoGebra</strong> - Visualizations</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Canva</strong> - Worksheets</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Desmos</strong> - Graphing</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Kahoot</strong> - Math Games</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-orange-600">Sample Prompts</h4>
            <div className="space-y-3">
              <div className="bg-orange-50 p-4 rounded-xl text-sm">
                <strong>Word Problems:</strong> "Create 5 word problems on quadratic equations for Class 10 CBSE students. Use Indian contexts like cricket scores, train speeds between Delhi-Mumbai, or mobile phone pricing. Include step-by-step solutions."
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-sm">
                <strong>Concept Explanation:</strong> "Explain the concept of probability to Class 9 students using examples from IPL cricket matches. Include tree diagrams and real match statistics."
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-sm">
                <strong>Visual Learning:</strong> "Create a step-by-step visual guide to solve linear equations in two variables using the substitution method. Use simple Indian examples like buying samosas and chai."
              </div>
            </div>
          </div>
        </div>
      )
    },
    physics: {
      title: '⚛️ Physics',
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-blue-500 p-4 rounded-full">
                <i className="fas fa-atom text-white text-2xl"></i>
              </div>
            </div>
            <h3 className="text-center font-bold text-blue-800 mb-2">Physics Made Simple with AI</h3>
            <p className="text-center text-blue-600 text-sm">Connect complex physics to everyday Indian experiences</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-blue-600">AI Use Cases for Physics Teachers</h4>
            <ul className="space-y-2">
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Explain complex physics concepts with everyday examples</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create virtual lab experiments and simulations</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate numerical problems with Indian units</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create animations for wave motion, electricity concepts</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Develop practical applications connecting to ISRO, Indian innovations</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Design interactive physics demonstrations</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create physics-based puzzles and brain teasers</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-purple-600">Recommended Tools</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 p-3 rounded-lg"><strong>PhET Simulations</strong> - Virtual labs</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChatGPT</strong> - Explanations</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Wolfram Alpha</strong> - Calculations</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Canva</strong> - Diagrams</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Loom</strong> - Video Lessons</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Mentimeter</strong> - Live Polls</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-orange-600">Sample Prompts</h4>
            <div className="space-y-3">
              <div className="bg-orange-50 p-4 rounded-xl text-sm">
                <strong>Concept with Examples:</strong> "Explain Newton's laws of motion to Class 11 students using examples from Indian cricket - batting, bowling, and fielding. Include how Dhoni's helicopter shot demonstrates circular motion principles."
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-sm">
                <strong>Practical Applications:</strong> "Create a lesson on electromagnetic induction for Class 12 students. Connect it to how transformers work in Indian power grids and include ISRO's satellite technology."
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-sm">
                <strong>Problem Solving:</strong> "Generate 10 numerical problems on projectile motion using Indian contexts like kicking a football in Maidan, throwing a cricket ball, or launching PSLV rockets."
              </div>
            </div>
          </div>
        </div>
      )
    },
    chemistry: {
      title: '🧪 Chemistry',
      content: (
        <div className="space-y-6">
          <div className="bg-green-50 p-4 rounded-xl mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-green-500 p-4 rounded-full">
                <i className="fas fa-flask text-white text-2xl"></i>
              </div>
            </div>
            <h3 className="text-center font-bold text-green-800 mb-2">Chemistry in Everyday Life</h3>
            <p className="text-center text-green-600 text-sm">From kitchen chemistry to industrial processes</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-blue-600">AI Use Cases for Chemistry Teachers</h4>
            <ul className="space-y-2">
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Explain chemical reactions using kitchen examples</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create virtual lab experiments for dangerous reactions</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate molecular structure diagrams and animations</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Connect chemistry to Indian industries and innovations</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Design interactive periodic table activities</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create chemistry-based environmental awareness content</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-purple-600">Recommended Tools</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChemSketch</strong> - Molecular structures</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChatGPT</strong> - Explanations</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Canva</strong> - Infographics</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>PhET</strong> - Simulations</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Quizizz</strong> - Formula Games</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Padlet</strong> - Collaboration</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-orange-600">Sample Prompts</h4>
            <div className="space-y-3">
              <div className="bg-orange-50 p-4 rounded-xl text-sm">
                <strong>Kitchen Chemistry:</strong> "Explain acid-base reactions to Class 10 students using examples from Indian cooking - making idli batter, curd formation, and baking soda in pakoras."
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-sm">
                <strong>Industrial Applications:</strong> "Create a lesson on organic chemistry connecting to Indian pharmaceutical industry. Include examples from companies like Cipla and Dr. Reddy's."
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-sm">
                <strong>Environmental Chemistry:</strong> "Design activities on air pollution chemistry for Class 11 students. Use Delhi's air quality data and explain PM2.5, NOx, and ozone formation."
              </div>
            </div>
          </div>
        </div>
      )
    },
    biology: {
      title: '🧬 Biology',
      content: (
        <div className="space-y-6">
          <div className="bg-pink-50 p-4 rounded-xl mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-pink-500 p-4 rounded-full">
                <i className="fas fa-dna text-white text-2xl"></i>
              </div>
            </div>
            <h3 className="text-center font-bold text-pink-800 mb-2">Life Sciences Made Interactive</h3>
            <p className="text-center text-pink-600 text-sm">Explore biodiversity and human biology with AI</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-blue-600">AI Use Cases for Biology Teachers</h4>
            <ul className="space-y-2">
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create virtual dissections and 3D anatomy models</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Explain evolution using Indian flora and fauna examples</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate interactive food webs and ecosystem diagrams</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Connect genetics to Indian agricultural practices</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Design health and nutrition awareness content</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create biodiversity conservation projects</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-purple-600">Recommended Tools</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 p-3 rounded-lg"><strong>BioDigital Human</strong> - 3D Anatomy</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChatGPT</strong> - Explanations</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Canva</strong> - Diagrams</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>iNaturalist</strong> - Species ID</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Kahoot</strong> - Bio Quizzes</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Loom</strong> - Process Videos</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-orange-600">Sample Prompts</h4>
            <div className="space-y-3">
              <div className="bg-orange-50 p-4 rounded-xl text-sm">
                <strong>Indian Biodiversity:</strong> "Create a lesson on adaptation for Class 10 students using examples from Indian animals - camel in Rajasthan, snow leopard in Himalayas, and mangrove trees in Sundarbans."
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-sm">
                <strong>Human Health:</strong> "Design an interactive lesson on digestive system for Class 11 students. Include Indian dietary habits, traditional foods, and common digestive issues."
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-sm">
                <strong>Genetics & Agriculture:</strong> "Explain Mendel's laws using examples from Indian crop varieties - different types of rice, wheat, and pulses. Include Green Revolution context."
              </div>
            </div>
          </div>
        </div>
      )
    },
    history: {
      title: '🏛️ History',
      content: (
        <div className="space-y-6">
          <div className="bg-amber-50 p-4 rounded-xl mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-amber-500 p-4 rounded-full">
                <i className="fas fa-landmark text-white text-2xl"></i>
              </div>
            </div>
            <h3 className="text-center font-bold text-amber-800 mb-2">Bringing History to Life</h3>
            <p className="text-center text-amber-600 text-sm">Interactive timelines and immersive storytelling</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-blue-600">AI Use Cases for History Teachers</h4>
            <ul className="space-y-2">
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create interactive timelines and historical narratives</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate role-play scenarios and historical debates</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Connect past events to current Indian context</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Design virtual museum tours and heritage walks</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create comparative studies across civilizations</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Develop historical mystery and detective activities</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-purple-600">Recommended Tools</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 p-3 rounded-lg"><strong>TimelineJS</strong> - Interactive timelines</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChatGPT</strong> - Historical narratives</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Canva</strong> - Historical infographics</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Google Earth</strong> - Historical sites</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Padlet</strong> - Collaborative research</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Mentimeter</strong> - Historical polls</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-orange-600">Sample Prompts</h4>
            <div className="space-y-3">
              <div className="bg-orange-50 p-4 rounded-xl text-sm">
                <strong>Freedom Struggle:</strong> "Create a role-play activity for Class 10 students on the Quit India Movement. Include different perspectives - British officials, Indian leaders, and common people."
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-sm">
                <strong>Ancient India:</strong> "Design an interactive lesson on Mauryan Empire for Class 6 students. Include Ashoka's edicts, trade routes, and daily life comparisons with modern India."
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-sm">
                <strong>World History:</strong> "Explain World War II to Class 9 students with focus on India's role. Include Subhash Chandra Bose, Indian National Army, and Bengal Famine."
              </div>
            </div>
          </div>
        </div>
      )
    },
    geography: {
      title: '🌍 Geography',
      content: (
        <div className="space-y-6">
          <div className="bg-teal-50 p-4 rounded-xl mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-teal-500 p-4 rounded-full">
                <i className="fas fa-globe-asia text-white text-2xl"></i>
              </div>
            </div>
            <h3 className="text-center font-bold text-teal-800 mb-2">Explore Our World</h3>
            <p className="text-center text-teal-600 text-sm">From local landscapes to global phenomena</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-blue-600">AI Use Cases for Geography Teachers</h4>
            <ul className="space-y-2">
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create interactive maps and virtual field trips</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Explain geographical phenomena with local examples</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate climate data visualizations and graphs</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Design comparative studies of Indian regions</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create disaster management and awareness content</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Develop sustainable development projects</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-purple-600">Recommended Tools</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Google Earth</strong> - Virtual exploration</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChatGPT</strong> - Explanations</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Canva</strong> - Maps & infographics</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Climate.gov</strong> - Weather data</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ArcGIS</strong> - GIS mapping</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Kahoot</strong> - Geography games</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-orange-600">Sample Prompts</h4>
            <div className="space-y-3">
              <div className="bg-orange-50 p-4 rounded-xl text-sm">
                <strong>Indian Monsoons:</strong> "Explain the Indian monsoon system to Class 9 students. Include why farmers wait for it, how it affects festivals like Onam, and the impact of climate change."
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-sm">
                <strong>Regional Geography:</strong> "Create a comparative study of Western Ghats and Eastern Ghats for Class 11 students. Include biodiversity, climate, and economic activities."
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-sm">
                <strong>Urban Geography:</strong> "Design a lesson on urbanization for Class 12 students using examples from Mumbai, Bangalore, and Delhi. Include smart city initiatives."
              </div>
            </div>
          </div>
        </div>
      )
    },
    polsci: {
      title: '⚖️ Political Science',
      content: (
        <div className="space-y-6">
          <div className="bg-indigo-50 p-4 rounded-xl mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-indigo-500 p-4 rounded-full">
                <i className="fas fa-balance-scale text-white text-2xl"></i>
              </div>
            </div>
            <h3 className="text-center font-bold text-indigo-800 mb-2">Democracy in Action</h3>
            <p className="text-center text-indigo-600 text-sm">Understanding governance and citizenship</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-blue-600">AI Use Cases for Political Science Teachers</h4>
            <ul className="space-y-2">
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Simplify constitutional articles with real-life examples</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create mock parliament and debate simulations</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate current affairs analysis and case studies</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Design interactive voting and election activities</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Compare Indian democracy with other systems</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create civic awareness and rights education content</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-purple-600">Recommended Tools</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChatGPT</strong> - Simplify concepts</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Perplexity</strong> - Current affairs</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Canva</strong> - Flowcharts</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Mentimeter</strong> - Live debates</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Padlet</strong> - Discussion boards</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Kahoot</strong> - Constitution quiz</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-orange-600">Sample Prompts</h4>
            <div className="space-y-3">
              <div className="bg-orange-50 p-4 rounded-xl text-sm">
                <strong>Fundamental Rights:</strong> "Explain Fundamental Rights (Articles 14-32) to Class 11 students using everyday examples - right to education, freedom of expression on social media, equality in their locality."
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-sm">
                <strong>Electoral Process:</strong> "Create a mock election activity for Class 9 students. Include candidate registration, campaigning, voting, and result declaration with EVM simulation."
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-sm">
                <strong>Federalism:</strong> "Design a lesson on Centre-State relations for Class 11 students using recent examples like GST implementation, COVID-19 management, and disaster relief."
              </div>
            </div>
          </div>
        </div>
      )
    },
    economics: {
      title: '📈 Economics',
      content: (
        <div className="space-y-6">
          <div className="bg-orange-50 p-4 rounded-xl mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-orange-500 p-4 rounded-full">
                <i className="fas fa-chart-line text-white text-2xl"></i>
              </div>
            </div>
            <h3 className="text-center font-bold text-orange-800 mb-2">Economics Everywhere</h3>
            <p className="text-center text-orange-600 text-sm">From household budgets to global markets</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-blue-600">AI Use Cases for Economics Teachers</h4>
            <ul className="space-y-2">
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Explain economic concepts using Indian market examples</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create case studies on Indian businesses and startups</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Generate graphs and data interpretation exercises</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Connect budget concepts to household economics</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Design financial literacy and investment awareness</li>
              <li className="flex items-start"><i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>Create economic policy analysis activities</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-purple-600">Recommended Tools</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-100 p-3 rounded-lg"><strong>ChatGPT</strong> - Case studies</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Perplexity</strong> - Economic data</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Canva</strong> - Economic graphs</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Google Sheets</strong> - Data analysis</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>TradingView</strong> - Market data</div>
              <div className="bg-gray-100 p-3 rounded-lg"><strong>Mentimeter</strong> - Economic surveys</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3 text-orange-600">Sample Prompts</h4>
            <div className="space-y-3">
              <div className="bg-orange-50 p-4 rounded-xl text-sm">
                <strong>Inflation Concepts:</strong> "Explain inflation to Class 12 students using examples from an Indian middle-class family's monthly expenses. Show how prices of dal, petrol, and vegetables have changed."
              </div>
              <div className="bg-green-50 p-4 rounded-xl text-sm">
                <strong>Business Studies:</strong> "Create a case study on Flipkart's business model for Class 11 students. Include e-commerce growth, competition with Amazon, and impact on traditional retail."
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-sm">
                <strong>Economic Development:</strong> "Design a lesson on economic reforms for Class 12 students. Compare pre-1991 and post-1991 India using examples from IT, telecom, and banking sectors."
              </div>
            </div>
          </div>
        </div>
      )
    }
  }

  const currentSubject = subjectData[subject]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">{currentSubject?.title}</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="p-6">
          {currentSubject?.content}
        </div>
      </div>
    </div>
  )
}

export default SubjectModal