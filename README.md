# Coding Ninjas Website Clone

A complete clone of the Coding Ninjas website built with React and Tailwind CSS. This project replicates the original website's design, functionality, and user experience.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Clean, professional design with smooth animations
- **Interactive Components**: 
  - Dynamic course filtering
  - Testimonial carousel
  - Interactive forms
  - Hover effects and transitions
- **Complete Sections**:
  - Header with navigation
  - Hero section with course finder form
  - Courses showcase with filtering
  - Statistics display
  - Features and advantages
  - Testimonials carousel
  - Faculty profiles
  - Comprehensive footer

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Responsive Design** - Mobile-first approach

## 📦 Installation

### Option 1: Clone from GitHub
1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/coding-ninjas-clone.git
   cd coding-ninjas-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Option 2: Quick Setup (Windows)
1. **Run the installation script**
   ```bash
   install.bat
   ```

2. **Start the development server**
   ```bash
   npm start
   ```

## 🚀 Adding to GitHub

### Quick Setup (Windows)
1. **Initialize Git repository**
   ```bash
   setup-git.bat
   ```

2. **Create GitHub repository** at [github.com](https://github.com/new)
   - Repository name: `coding-ninjas-clone`
   - Make it public
   - Don't initialize with README

3. **Connect to GitHub**
   ```bash
   setup-github.bat
   ```

### Manual Setup
1. **Initialize Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Coding Ninjas Clone"
   ```

2. **Create GitHub repository** and get the URL

3. **Connect and push**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/coding-ninjas-clone.git
   git branch -M main
   git push -u origin main
   ```

### Deploy to GitHub Pages
1. Go to repository **Settings**
2. Scroll to **Pages** section
3. Select **Deploy from a branch**
4. Choose **main** branch and **/ (root)** folder
5. Your site will be live at: `https://YOUR_USERNAME.github.io/coding-ninjas-clone`

## 🎨 Design System

### Colors
- **Primary Orange**: `#FF6B35` - Main brand color
- **Blue Accent**: `#1E40AF` - Secondary color
- **Dark Gray**: `#1F2937` - Text color
- **Light Gray**: `#F3F4F6` - Background color

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- **Buttons**: Primary, secondary, and outline variants
- **Cards**: Consistent shadow and border radius
- **Forms**: Styled inputs with focus states
- **Navigation**: Responsive header with dropdown menus

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧩 Component Structure

```
src/
├── components/
│   ├── Header.js          # Navigation and header
│   ├── Hero.js            # Hero section with form
│   ├── Courses.js         # Course showcase
│   ├── Stats.js           # Statistics display
│   ├── Features.js        # Features and advantages
│   ├── Testimonials.js    # Testimonials carousel
│   ├── Faculty.js         # Faculty profiles
│   └── Footer.js          # Footer with links
├── App.js                 # Main application component
├── index.js              # Application entry point
└── index.css             # Global styles and Tailwind imports
```

## 🎯 Key Features Implemented

### 1. Header Component
- Responsive navigation with mobile menu
- Dropdown menus for course categories
- CTA buttons for login and signup

### 2. Hero Section
- Eye-catching gradient background
- Course finder form with validation
- Statistics display
- Call-to-action buttons

### 3. Courses Section
- Tabbed interface for different user types
- Course cards with ratings and details
- Filtering and search functionality
- Responsive grid layout

### 4. Features Section
- Coding Ninjas advantages
- 3-stage learning model
- Support features
- Mentorship information

### 5. Testimonials
- Interactive carousel
- Category filtering
- Star ratings
- Success stories

### 6. Faculty Section
- Instructor profiles
- LinkedIn integration
- Course information
- Professional photos

### 7. Footer
- Comprehensive link organization
- Contact information
- Important links section
- Payment information

## 🎨 Customization

### Adding New Courses
Edit the `Courses.js` component to add new course data:

```javascript
const newCourse = {
  id: 7,
  title: "Your Course Title",
  institution: "Institution Name",
  type: "Certification",
  duration: "6 months",
  image: "course-image-url",
  rating: 4.8,
  students: 1000
};
```

### Modifying Colors
Update the Tailwind config in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'cn-orange': '#FF6B35',  // Change primary color
      'cn-blue': '#1E40AF',    // Change accent color
    }
  }
}
```

### Adding New Sections
Create new components in the `src/components/` directory and import them in `App.js`.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Build the project
2. Upload the `build` folder to Netlify
3. Configure redirects for React Router

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 📄 License

This project is for educational purposes only. All rights to the original Coding Ninjas design belong to Coding Ninjas.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support or questions, please open an issue in the repository.

---

**Note**: This is a clone project created for educational purposes. All design elements and content are inspired by the original Coding Ninjas website.
