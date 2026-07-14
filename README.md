# Balineni Yaswanth - Portfolio Website

A modern, responsive, and professional portfolio website built with HTML, CSS, and JavaScript.

## Features

- **Clean & Modern UI** - Professional design suitable for Software Engineer/DevOps Engineer
- **Fully Responsive** - Mobile-friendly design that works on all devices
- **Dark/Light Mode** - Toggle between dark and light themes with persistent preference
- **Smooth Animations** - Subtle animations including typing effect, scroll animations, and hover effects
- **SEO Optimized** - Proper meta tags and semantic HTML structure
- **Fast Loading** - Optimized performance with minimal dependencies

## Sections

1. **Hero Section** - Introduction with typing effect and call-to-action buttons
2. **About Me** - Personal background and career goals
3. **Skills** - Animated progress bars showcasing technical skills
4. **Certifications** - AWS and Python certifications
5. **Projects** - Featured projects with technology tags
6. **Education** - Academic background and internship experience
7. **Achievements** - Recognition and milestones
8. **Contact** - Contact form and social links

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid, Animations)
- JavaScript (ES6+)
- Font Awesome (Icons)
- Google Fonts (Poppins, Source Code Pro)

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (optional, for modifications)

### Running Locally

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process required.

### For Development

```bash
# Navigate to the portfolio directory
cd portfolio

# Open with a local server (optional, for live reload)
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

Then open `http://localhost:8000` in your browser.

## File Structure

```
portfolio/
├── index.html      # Main HTML file
├── styles.css      # All styles including dark/light mode
├── script.js       # JavaScript for interactions and animations
├── resume.pdf      # Downloadable resume (add your own)
└── README.md       # This file
```

## Customization

### Adding Your Photo

Replace the placeholder icons with your actual photos by modifying:
- `.image-placeholder` in the Hero section
- `.about-placeholder` in the About section

You can add `<img>` tags inside these divs:

```html
<div class="image-placeholder">
    <img src="your-photo.jpg" alt="Your Name">
</div>
```

### Updating Content

1. **Personal Information** - Update name, email, phone, and social links in `index.html`
2. **Skills** - Modify skill percentages in the skills section
3. **Projects** - Add or update project cards with your work
4. **Resume** - Replace `resume.pdf` with your actual resume file

### Changing Colors

Edit the CSS custom properties in `styles.css`:

```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --accent-color: #06b6d4;     /* Accent color */
    /* ... other variables */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features Explained

### Dark/Light Mode
The theme preference is saved in localStorage and persists across sessions.

### Typing Effect
The hero section features a typing animation that cycles through different professional titles.

### Scroll Animations
Elements fade in as they come into view using Intersection Observer API.

### Skill Bars
Progress bars animate when they come into view, showing proficiency levels.

### Contact Form
The form validates input and shows notifications. For production, connect to a backend service like Formspree or EmailJS.

### 3D Card Effects
Project cards have a subtle 3D tilt effect on mouse movement (desktop only).

## Deployment

### GitHub Pages

1. Create a new repository on GitHub
2. Push your code to the repository
3. Go to Settings > Pages
4. Select the main branch and save

### Netlify

1. Drag and drop your portfolio folder to Netlify
2. Or connect your Git repository for automatic deployments

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts

## Contributing

Feel free to fork this project and customize it for your own portfolio!

## License

This project is open source and available for personal and commercial use.

## Connect

- **LinkedIn**: [linkedin.com/in/balineni-yaswanth-90a919280](https://www.linkedin.com/in/balineni-yaswanth-90a919280)
- **GitHub**: [github.com/yaswanthbalineni](https://github.com/yaswanthbalineni)
- **Email**: balineniyaswanth@gmail.com

---

Built with ❤️ and lots of ☕