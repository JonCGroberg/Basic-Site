# 🚀 Modern Web Design Course

[![LinkedIn][linkedin-shield]][linkedin-url]
[![HTML5][html5-shield]][html5-url]
[![CSS3][css3-shield]][css3-url]
[![JavaScript][js-shield]][js-url]

> A completely modernized web design course website showcasing contemporary web development practices and accessibility standards.

## ✨ Features

- 🎨 **Modern Design System** - Built with CSS custom properties and a cohesive design language
- 📱 **Fully Responsive** - Mobile-first design that works beautifully on all devices
- ♿ **Accessibility First** - WCAG 2.1 compliant with comprehensive screen reader support
- ⚡ **Performance Optimized** - Lazy loading, efficient animations, and optimized assets
- 🎯 **Progressive Enhancement** - Works without JavaScript, enhanced with it
- 🔧 **Modern Standards** - HTML5 semantic markup, CSS Grid/Flexbox, ES6+ JavaScript

## 🏗️ Architecture

### HTML Structure
- **Semantic HTML5** elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **Accessibility features** including ARIA landmarks, skip links, and proper heading hierarchy
- **Progressive enhancement** with graceful degradation

### CSS Architecture
- **CSS Custom Properties** for consistent theming and easy maintenance
- **Mobile-first responsive design** using CSS Grid and Flexbox
- **Component-based styling** with clear separation of concerns
- **Modern CSS features** including `backdrop-filter`, `clamp()`, and logical properties

### JavaScript Features
- **Mobile navigation** with keyboard and screen reader support
- **Smooth scrolling** with proper focus management
- **Intersection Observer** for performance-optimized animations
- **Accessibility enhancements** including live regions and focus management

## 📁 Project Structure

```
Basic-Site/
├── index.html          # Homepage with course overview
├── intro.html          # Module 2: Introduction
├── lesson.html         # Module 2: Lesson content
├── final.html          # Module 2: Summary
├── style.css           # Modern CSS architecture
├── script.js           # Progressive enhancement JavaScript
├── Images/             # Optimized course images
│   ├── html-cs-js.png
│   ├── websitedesign.png
│   └── ...
└── README.md           # This file
```

## 🎯 Course Modules

| Module | Title | Status | Description |
|--------|-------|--------|-------------|
| 01 | Research & Planning | 🚧 Coming Soon | Learn to research and plan web projects |
| 02 | Lights, Camera, Code! | ✅ Available | HTML structure and CSS styling fundamentals |
| 03 | Interactive Elements | 🚧 Coming Soon | Adding interactivity with JavaScript |
| 04 | Responsive Design | 🚧 Coming Soon | Creating layouts for all devices |
| 05 | Final Project | 🚧 Coming Soon | Build your complete website |

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Basic understanding of HTML and CSS (helpful but not required)

### Installation
1. Clone the repository
   ```bash
   git clone https://github.com/JonCGroberg/Basic-Site.git
   ```
2. Navigate to the project directory
   ```bash
   cd Basic-Site
   ```
3. Open `index.html` in your browser or serve with a local server
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (with http-server)
   npx http-server
   ```

## 🎨 Design System

### Color Palette
- **Primary**: `#2563eb` (Blue)
- **Secondary**: `#f59e0b` (Amber)
- **Accent**: `#10b981` (Emerald)
- **Background**: `#0f172a` (Slate 900)
- **Surface**: `#ffffff` (White)

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Monospace**: JetBrains Mono
- **Scale**: Modular scale from 12px to 60px

### Spacing
- **Base Unit**: 4px (0.25rem)
- **Scale**: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 80px, 96px, 128px

## ♿ Accessibility Features

- **Keyboard Navigation** - Full keyboard support for all interactive elements
- **Screen Reader Support** - Proper ARIA labels and live regions
- **Focus Management** - Visible focus indicators and logical tab order
- **Color Contrast** - WCAG AA compliant color combinations
- **Reduced Motion** - Respects `prefers-reduced-motion` setting
- **Skip Links** - Quick navigation for screen reader users

## 📱 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

## 🔧 Development

### CSS Architecture
The CSS follows a structured approach:
1. **Reset & Base Styles** - Normalize browser differences
2. **Custom Properties** - Design tokens and variables
3. **Typography** - Text styles and hierarchy
4. **Layout** - Grid system and containers
5. **Components** - Reusable UI components
6. **Utilities** - Helper classes
7. **Responsive** - Media queries and breakpoints
8. **Accessibility** - A11y specific styles
9. **Animations** - Motion and transitions

### JavaScript Modules
- **Navigation** - Mobile menu and keyboard support
- **Accessibility** - Focus management and announcements
- **Performance** - Lazy loading and optimizations
- **Progressive Enhancement** - Feature detection and graceful degradation

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines
1. Follow the existing code style and architecture
2. Ensure accessibility standards are maintained
3. Test across multiple browsers and devices
4. Update documentation as needed

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Inter Font](https://rsms.me/inter/) by Rasmus Andersson
- [JetBrains Mono](https://www.jetbrains.com/lp/mono/) by JetBrains
- [Heroicons](https://heroicons.com/) for icon inspiration
- [Tailwind CSS](https://tailwindcss.com/) for design system inspiration

## 📞 Contact

Jonathan Groberg - [@JonCGroberg](https://github.com/JonCGroberg) - [LinkedIn](https://www.linkedin.com/in/jonathan-groberg)

Project Link: [https://github.com/JonCGroberg/Basic-Site](https://github.com/JonCGroberg/Basic-Site)

---

<div align="center">
  <p>Built with ❤️ using modern web standards</p>
</div>

<!-- MARKDOWN LINKS & IMAGES -->
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/jonathan-groberg
[html5-shield]: https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white
[html5-url]: https://developer.mozilla.org/en-US/docs/Glossary/HTML5
[css3-shield]: https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white
[css3-url]: https://developer.mozilla.org/en-US/docs/Web/CSS
[js-shield]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[js-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript
