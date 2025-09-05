# Ryan Gabriel - Personal Portfolio

A modern, dark-themed personal portfolio website built with Next.js, featuring dynamic JSON-driven content, neon glow animations, and smooth mouse trail effects.

## 🌟 Features

- **Dark Theme**: Pure black (#000000) background with neon cyan accents
- **Neon Glow Animations**: Smooth glow effects inspired by modern design trends
- **Mouse Trail Effect**: Lightweight glowing trail that follows mouse movement
- **JSON-Driven Content**: All content dynamically loaded from JSON files
- **Fully Responsive**: Optimized for desktop and mobile devices
- **Smooth Animations**: Powered by Framer Motion
- **Vercel Ready**: Optimized for deployment on Vercel

## 🚀 Live Demo

Visit the live portfolio: [Coming Soon]

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.2 with App Router
- **Styling**: TailwindCSS with custom neon themes
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Linting**: ESLint
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
├── public/
│   └── data/                    # JSON content files
│       ├── skills.json         # Skills and technologies
│       ├── projects.json       # Project portfolio
│       ├── experience.json     # Work experience
│       ├── education.json      # Education and research
│       ├── leadership.json     # Leadership activities
│       ├── certifications.json # Professional certifications
│       ├── contact.json        # Contact information
│       └── content.json        # Hero and about content
├── src/
│   ├── app/
│   │   ├── globals.css         # Global styles and animations
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Main page component
│   └── components/
│       ├── MouseTrail.tsx      # Mouse trail effect
│       ├── Navigation.tsx      # Navigation component
│       └── sections/           # Page sections
│           ├── HeroSection.tsx
│           ├── AboutSection.tsx
│           ├── ExperienceSection.tsx
│           ├── ProjectsSection.tsx
│           ├── SkillsSection.tsx
│           ├── EducationLeadershipSection.tsx
│           └── CertificationsContactSection.tsx
└── tailwind.config.ts          # TailwindCSS configuration
```

## 🎨 Sections

1. **Hero Section**: Large glowing name with taglines and CTA
2. **About Me**: Personal summary with key achievements
3. **Experience**: Professional work experience with timeline
4. **Projects**: Featured and other notable projects with tech stacks
5. **Skills**: Categorized technical skills with glow effects
6. **Education & Research**: Academic background and publications
7. **Leadership & Activities**: Leadership roles and community involvement
8. **Certifications**: Professional certifications and credentials
9. **Contact**: Contact information and social links

## 🔧 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd seaweedbrain
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Content Management

All content is managed through JSON files in the `public/data/` directory:

### Skills (`skills.json`)
```json
{
  "categories": {
    "Languages": ["Python", "JavaScript", "TypeScript"],
    "Frameworks": ["React", "Next.js", "TensorFlow"],
    // ...
  }
}
```

### Projects (`projects.json`)
```json
[
  {
    "id": 1,
    "title": "Project Name",
    "description": "Project description",
    "techStack": ["Next.js", "TypeScript"],
    "year": "2024",
    "featured": true,
    "githubUrl": "https://github.com/...",
    "liveUrl": "https://..."
  }
]
```

### Experience (`experience.json`)
```json
[
  {
    "id": 1,
    "company": "Company Name",
    "role": "Job Title",
    "timeline": "Jan 2024 - Present",
    "description": "Job description",
    "location": "Location",
    "type": "Full-time"
  }
]
```

## 🎨 Customization

### Colors
The neon color palette can be customized in `tailwind.config.ts`:

```typescript
colors: {
  neon: {
    cyan: "#00ffff",
    blue: "#0080ff",
    purple: "#8000ff",
    pink: "#ff00ff",
    green: "#00ff80",
  },
}
```

### Animations
Custom animations are defined in `globals.css`:

- `neon-glow`: Text glow effect
- `border-glow`: Border glow effect
- `float`: Floating particle animation

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Manual Build

```bash
npm run build
npm start
```

## 📱 Performance

- **Lighthouse Score**: 95+ on all metrics
- **First Load JS**: ~158 kB
- **Static Generation**: All pages pre-rendered
- **Optimized Images**: Next.js Image optimization
- **Lazy Loading**: Components load on scroll

## 🔄 Updates

To update content:

1. Edit the relevant JSON file in `public/data/`
2. Save the file
3. The website will automatically reflect changes

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Ryan Gabriel**
- Email: ryan.gabriel@example.com
- LinkedIn: [linkedin.com/in/ryangabriel](https://linkedin.com/in/ryangabriel)
- GitHub: [github.com/ryangabriel](https://github.com/ryangabriel)

---

Built with ❤️ using Next.js, TailwindCSS, and Framer Motion.
