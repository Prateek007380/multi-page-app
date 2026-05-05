# Customization Guide

Make ProDev your own! This guide shows how to personalize every aspect of the application.

## Table of Contents
1. [Branding](#branding)
2. [Colors](#colors)
3. [Content](#content)
4. [Products](#products)
5. [Pages](#pages)
6. [Components](#components)

---

## Branding

### Change the App Name

**In `index.html`:**
```html
<title>Your App Name - Awesome Dev App</title>
```

**In `src/components/Navbar.jsx`:**
```jsx
<Link to="/" className="navbar-logo">
    <span className="logo-icon">✨</span>
    Your App Name  {/* Change this */}
</Link>
```

**In `src/components/Footer.jsx`:**
```jsx
<h4>Your App Name</h4>
```

### Change the Logo Icon

In `Navbar.jsx` and Footer, replace the emoji:
```jsx
<span className="logo-icon">✨</span>  {/* Change ✨ to any emoji you like */}
```

Popular emoji ideas:
- 🚀 (rocket)
- 💻 (computer)
- 🎨 (palette)
- ⚡ (lightning)
- 🌟 (star)

---

## Colors

### Change the Color Scheme

Edit `src/styles/global.css`:

```css
:root {
    /* Change these colors */
    --primary-color: #6366f1;      /* Main color */
    --primary-light: #818cf8;      /* Lighter version */
    --primary-dark: #4f46e5;       /* Darker version */
    --accent-color: #ec4899;       /* Accent/highlight color */
    
    /* Neutral colors (grayscale) */
    --neutral-50: #f9fafb;
    --neutral-100: #f3f4f6;
    --neutral-200: #e5e7eb;
    --neutral-300: #d1d5db;
    --neutral-600: #4b5563;
    --neutral-800: #1f2937;
    --neutral-900: #111827;
}
```

### Color Palette Ideas

**Modern Blue:**
```css
--primary-color: #3b82f6;
--primary-light: #60a5fa;
--primary-dark: #1e40af;
```

**Vibrant Purple:**
```css
--primary-color: #a855f7;
--primary-light: #c084fc;
--primary-dark: #7e22ce;
```

**Fresh Green:**
```css
--primary-color: #10b981;
--primary-light: #6ee7b7;
--primary-dark: #047857;
```

**Coral Sunset:**
```css
--primary-color: #ff6b6b;
--primary-light: #ff8c8c;
--primary-dark: #ee5a52;
```

### Where Colors are Used

- Links and buttons
- Headings on gradients
- Icons and badges
- Hover effects
- Navigation highlights

---

## Content

### Change Home Page Content

**Edit `src/pages/Home.jsx`:**

```jsx
// Change the main heading
<h1>Welcome to ProDev</h1>

// Change the subtitle
<p className="hero-subtitle">
    Your new tagline here
</p>

// Change button text
<Link to="/products" className="btn btn-primary btn-large">
    Your Button Text
</Link>
```

### Change Feature Cards

In the same Home.jsx file, find the Features section:

```jsx
<div className="feature-card">
    <div className="feature-icon">📚</div>  {/* Change emoji */}
    <h3>Feature Title</h3>
    <p>Your feature description here</p>
</div>
```

### Change CTA Section

```jsx
<section className="cta-section">
    <div className="container">
        <div className="cta-content">
            <h2>Your Headline</h2>
            <p>Your description</p>
            <Link to="/contact" className="btn btn-primary btn-large">
                Your CTA Text
            </Link>
        </div>
    </div>
</section>
```

---

## Products

### Add a New Product

**Edit `src/data/products.js`:**

```javascript
{
    id: 7,  // Unique ID
    name: 'Your Product Name',
    category: 'Your Category',
    price: 99.99,
    image: 'https://your-image-url.jpg',  // External URL or local path
    description: 'Short description for product cards',
    fullDescription: 'Detailed description for product detail page',
    features: [
        'Feature 1',
        'Feature 2',
        'Feature 3',
        'Feature 4',
        'Feature 5',
        'Feature 6'
    ]
}
```

### Edit Product Details

In the same products array, modify any existing product:

```javascript
{
    id: 1,
    name: 'New Name',  // Change this
    category: 'New Category',  // Or this
    price: 199.99,  // Or this
    // ... etc
}
```

### Use Local Images

Instead of external URLs, use local images:

1. Create a `public/images/` folder
2. Add your image file
3. Reference it:
   ```javascript
   image: '/images/my-product.jpg'
   ```

### Get Free Images

- Unsplash: https://unsplash.com
- Pexels: https://www.pexels.com
- Pixabay: https://pixabay.com
- Placeholder: https://via.placeholder.com/500x300

---

## Pages

### Customize About Page

**Edit `src/pages/About.jsx`:**

Change mission statement:
```jsx
<h2>Our Mission</h2>
<p>
    Your mission statement here
</p>
```

Update team members:
```jsx
<div className="team-member">
    <div className="member-avatar">👨‍💼</div>  {/* Change emoji */}
    <h3>Your Name</h3>
    <p className="member-role">Your Title</p>
    <p className="member-bio">Your bio</p>
</div>
```

Change stats:
```jsx
<div className="stat-card">
    <h3 className="stat-number">1000+</h3>
    <p className="stat-label">Your Stat</p>
</div>
```

### Customize Products Page

The Products page automatically updates when you modify products.js:
- New products appear in the list
- New categories appear in the filter
- Sorting always works

### Customize Contact Page

**Edit `src/pages/Contact.jsx`:**

Change contact information:
```jsx
<p>
    Your Address<br />
    Your City, State ZIP<br />
    Your Country
</p>
```

Update phone and email:
```jsx
<a href="mailto:your@email.com">your@email.com</a>
<a href="tel:+1234567890">+1 (234) 567-890</a>
```

Change business hours:
```jsx
<p>
    Monday - Friday: 9:00 AM - 6:00 PM<br />
    Saturday: 10:00 AM - 4:00 PM<br />
    Sunday: Closed
</p>
```

### Add Social Links

In Contact.jsx:
```jsx
<div className="social-links">
    <a href="https://twitter.com/yourprofile" title="Twitter">𝕏</a>
    <a href="https://linkedin.com/in/yourprofile" title="LinkedIn">in</a>
    <a href="https://github.com/yourprofile" title="GitHub">⚙</a>
    <a href="https://facebook.com/yourprofile" title="Facebook">f</a>
</div>
```

---

## Components

### Customize Navigation Bar

**Edit `src/components/Navbar.jsx`:**

Change navbar links:
```jsx
<ul className="nav-menu">
    <li><Link to="/">Home</Link></li>
    <li><Link to="/about">About</Link></li>
    <li><Link to="/products">Products</Link></li>
    <li><Link to="/contact" className="nav-cta">Contact</Link></li>
    {/* Add more links as needed */}
</ul>
```

### Customize Footer

**Edit `src/components/Footer.jsx`:**

Add your business links:
```jsx
<div className="footer-section">
    <h5>Company</h5>
    <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/blog">Blog</a></li>
    </ul>
</div>
```

Update contact info:
```jsx
<li><a href="mailto:your@email.com">your@email.com</a></li>
<li><a href="tel:+1234567890">Your Phone</a></li>
```

---

## Styling Customization

### Change Font

Edit `src/styles/global.css`:

```css
body {
    font-family: 'Your Font Name', sans-serif;
}
```

Font options:
- Google Fonts: https://fonts.google.com
- Default: System fonts (currently used)

### Change Border Radius

Make corners more/less rounded:

```css
:root {
    --radius-sm: 0.5rem;   /* Small radius */
    --radius-md: 0.75rem;  /* Medium radius */
    --radius-lg: 1rem;     /* Large radius */
}
```

### Change Spacing

Adjust padding and margins:

```css
section {
    padding: 4rem 0;  /* Change this number */
}

.container {
    padding: 0 1.5rem;  /* Change this number */
}
```

### Change Shadow Effects

Adjust box shadows:

```css
:root {
    --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
```

---

## Advanced Customization

### Create a New Page

1. Create `src/pages/YourPage.jsx`:
```jsx
import React from 'react';
import './YourPage.css';

const YourPage = () => {
    return (
        <div className="your-page">
            {/* Your content */}
        </div>
    );
};

export default YourPage;
```

2. Create `src/pages/YourPage.css`:
```css
.your-page {
    padding: 4rem 0;
}
```

3. Add route in `src/App.jsx`:
```jsx
import YourPage from './pages/YourPage';

// In Routes:
<Route path="/yourpage" element={<YourPage />} />
```

4. Add link in `src/components/Navbar.jsx`:
```jsx
<li><Link to="/yourpage">Your Page</Link></li>
```

### Add a Form

Example: Newsletter signup

```jsx
const [email, setEmail] = useState('');
const [submitted, setSubmitted] = useState(false);

const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    setSubmitted(true);
};

return (
    <form onSubmit={handleSubmit}>
        <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
        />
        <button type="submit" className="btn btn-primary">
            Subscribe
        </button>
    </form>
);
```

---

## Tips for Customization

1. **Make one change at a time** - easier to debug
2. **Test in browser** - see changes immediately
3. **Save regularly** - don't lose your work
4. **Keep backups** - version control with Git
5. **Check mobile** - always test responsive design
6. **Validate HTML** - use https://validator.w3.org

## Common Customization Patterns

### Add Animation
```css
.element {
    animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
    from { transform: translateX(-20px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
```

### Add Hover Effect
```css
.button:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

### Add Conditional Styling
```jsx
<div className={isActive ? 'active' : 'inactive'}>
    Content
</div>
```

---

## Before & After Checklist

- [ ] Changed app name
- [ ] Updated logo/emoji
- [ ] Modified color scheme
- [ ] Updated all contact information
- [ ] Customized home page content
- [ ] Modified about page
- [ ] Updated product data
- [ ] Changed fonts or spacing
- [ ] Tested all pages
- [ ] Verified mobile responsiveness
- [ ] Ready to deploy!

---

## Need Help?

- Check React documentation: https://react.dev
- CSS tips: https://css-tricks.com
- Troubleshoot errors: Check browser console (F12)

---

**Happy Customizing!** 🎨

Your app should reflect your unique style and content.
