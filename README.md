# DevFolio - React + Material UI Portfolio App

A modern, responsive portfolio website built with React and Material UI. Features a complete contact form integrated with Google Apps Script for form submissions and seamless payment integration.

## Features

✨ **Responsive Design** - Mobile-first approach with Material UI breakpoints
🎨 **Beautiful UI** - Modern dark theme with gradient accents
📱 **Mobile Optimized** - Works seamlessly on all devices
📧 **Form Integration** - Google Apps Script backend for form submissions
💳 **Payment Integration** - Cashfree payment gateway integration
🚀 **Performance Optimized** - Fast load times and smooth interactions
📊 **Section Layout** - Multiple sections for showcase (Hero, Services, Projects, Tech Stack, etc.)

## Project Structure

```
portfolio-app/
├── public/
│   └── index.html
├── src/
│   ├── sections/
│   │   ├── Navigation.js
│   │   ├── HeroSection.js
│   │   ├── AchievementsSection.js
│   │   ├── ServicesSection.js
│   │   ├── ProjectsSection.js
│   │   ├── TechStackSection.js
│   │   ├── ConsultationSection.js
│   │   ├── ContactFormSection.js
│   │   ├── FAQSection.js
│   │   └── Footer.js
│   ├── App.js
│   └── index.js
├── package.json
├── .gitignore
└── README.md
```

## Installation

1. **Clone or extract the project**
```bash
cd portfolio-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## Customization

### Update Form Submission URL
In `src/sections/ContactFormSection.js`, update the `APPSCRIPT_URL` constant:
```javascript
const APPSCRIPT_URL = 'YOUR_APPSCRIPT_DEPLOYMENT_URL';
```

### Modify Colors & Theme
Edit the theme in `src/App.js`:
```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#adc6ff', // Change primary color
    },
    secondary: {
      main: '#4cd7f6', // Change secondary color
    },
    // ... more customization
  },
});
```

### Update Payment Link
In `src/sections/ConsultationSection.js`, change the payment URL:
```javascript
const handlePayment = () => {
  window.location.href = 'YOUR_PAYMENT_URL';
};
```

### Customize Content
Edit text and content in each section file located in `src/sections/`

## Form Integration Details

The contact form submits data to a Google Apps Script backend with the following parameters:
- `name` - Full Name (required)
- `email` - Email Address (required)
- `phone` - Phone Number (required)
- `message` - Project Details (optional, not submitted to sheet)

The form uses `GET` request with `no-cors` mode to avoid CORS issues.

## Deployment

### Using Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Using Netlify
```bash
npm run build
# Then drag and drop the build folder to Netlify
```

### Using GitHub Pages
```bash
npm install --save-dev gh-pages
# Update package.json with "homepage": "https://yourusername.github.io/portfolio-app"
npm run build
npm run deploy
```

## Technologies Used

- **React 18** - UI Framework
- **Material UI (MUI)** - Component Library
- **Emotion** - CSS-in-JS Solution
- **Axios** - HTTP Client (optional)
- **Google Apps Script** - Backend Form Handler

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Tips

- Images are lazy loaded
- CSS is optimized with Material UI's built-in solutions
- Responsive images for different screen sizes
- Minimal JavaScript bundle size

## Troubleshooting

### Form not submitting?
1. Check if AppScript URL is correct
2. Ensure AppScript is deployed as a web app with "Anyone" access
3. Check browser console for errors

### Styling issues?
1. Clear browser cache
2. Ensure Material UI fonts are loaded
3. Check theme configuration in App.js

### Payment button not working?
1. Verify payment URL is correct
2. Test URL in new browser tab
3. Check for popup blockers

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or customization requests, please reach out during a consultation call.

---

**Built with ❤️ using React & Material UI**
