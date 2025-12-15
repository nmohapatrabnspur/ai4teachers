# AI for Indian Teachers - React App

A React + Vite + TailwindCSS application that provides a comprehensive guide for Indian teachers to integrate AI tools in their classrooms.

## Features

- **Subject-wise AI guides** for Mathematics, Physics, Chemistry, Biology, History, Geography, Political Science, and Economics
- **Essential AI tools** with filtering by category (Content Creation, Assessment, Visual Aids)
- **Ready-to-use prompts** for ChatGPT and other AI tools
- **Best practices** for using AI in education
- **FAQ section** with common teacher questions
- **Responsive design** that works on all devices
- **Indian context** with CBSE/ICSE alignment

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx
│   ├── HeroSection.jsx
│   ├── AIToolsSection.jsx
│   ├── SubjectModal.jsx
│   └── FAQ.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Font Awesome** - Icons
- **Google Fonts** - Poppins font family

## Features Overview

### AI Tools Section
- Filterable grid of AI tools
- Categories: Content Creation, Assessment, Visual Aids
- Tool cards with descriptions and tags

### Subject Guides
- Modal-based detailed guides for each subject
- Specific AI use cases for each subject
- Recommended tools and sample prompts

### Interactive Elements
- Mobile-responsive navigation
- Accordion FAQ section
- Smooth scrolling between sections
- Copy-to-clipboard functionality for prompts

## Customization

The app uses TailwindCSS for styling, making it easy to customize colors, spacing, and layout. Key customizations are in:

- `tailwind.config.js` - Theme configuration
- `src/index.css` - Custom CSS and gradients
- Component files - Individual component styling

## Contributing

This project is designed to help Indian teachers adopt AI tools. Contributions for additional subjects, tools, or improvements are welcome.

## License

This project is open source and available under the MIT License.