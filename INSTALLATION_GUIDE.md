# Installation & Setup Guide

A complete step-by-step guide to get the ProDev application running on your computer.

## Prerequisites

Before you begin, make sure you have installed:

1. **Node.js** (includes npm)
   - Download from: https://nodejs.org/
   - Choose the LTS (Long Term Support) version
   - Download and run the installer
   - Verify installation by opening Command Prompt/Terminal and typing:
     ```bash
     node --version
     npm --version
     ```

2. **Git** (optional, but recommended)
   - Download from: https://git-scm.com/
   - Helps you manage code versions

3. **A Code Editor** (I recommend VS Code)
   - Download from: https://code.visualstudio.com/
   - Free and beginner-friendly

## Step-by-Step Setup

### Option 1: Using Git (Recommended)

1. **Open Command Prompt/Terminal**
   - Windows: Press `Win + R`, type `cmd`, hit Enter
   - Mac: Press `Cmd + Space`, type `terminal`, hit Enter

2. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/multipage-react-app.git
   cd multipage-react-app
   ```

3. **Skip to "Install Dependencies" below**

### Option 2: Manual Download

1. **Download the Project**
   - Go to the GitHub repository
   - Click the green "Code" button
   - Click "Download ZIP"
   - Extract the ZIP file to your desired location

2. **Open the Project in Command Prompt/Terminal**
   - Navigate to the project folder:
   ```bash
   cd path/to/multipage-react-app
   ```

### Install Dependencies

1. **Run the npm install command**
   ```bash
   npm install
   ```
   This downloads all required libraries (React, React Router, etc.)
   It may take a few minutes - be patient!

## Running the Application

### Development Mode

1. **Start the development server**
   ```bash
   npm run dev
   ```

2. **Open in Browser**
   - Your browser should automatically open to `http://localhost:3000`
   - If not, manually go to that address

3. **You're Running!**
   - You should see the ProDev homepage
   - Click around to explore all pages
   - Changes to code automatically refresh in the browser

4. **Stop the Server**
   - In the terminal, press `Ctrl + C`

## Troubleshooting

### Issue: "npm: command not found"
**Solution:**
- Node.js is not installed properly
- Reinstall from https://nodejs.org/
- Restart your computer after installation
- Verify with `node --version`

### Issue: "Cannot find module 'react-router-dom'"
**Solution:**
```bash
npm install react-router-dom
```

### Issue: "Port 3000 is already in use"
**Solution:**
The port is occupied by another application. Either:
- Close the other application using port 3000
- Or modify `vite.config.js` to use a different port (e.g., 3001)

### Issue: "Module not found" errors
**Solution:**
```bash
npm install
```
Run this again to ensure all dependencies are installed.

## Building for Production

When you're ready to deploy:

1. **Create optimized build**
   ```bash
   npm run build
   ```

2. **Verify the build**
   ```bash
   npm run preview
   ```

3. **Deploy the `dist` folder** to your hosting service (Vercel, Netlify, etc.)

## Project Structure Overview

After installation, your project will look like this:

```
multipage-react-app/
├── node_modules/              (Downloaded dependencies)
├── src/
│   ├── components/            (Reusable UI components)
│   ├── pages/                 (Page components)
│   ├── data/                  (Sample data)
│   ├── styles/                (Global styles)
│   ├── App.jsx                (Main app)
│   └── main.jsx               (Entry point)
├── public/                    (Static files)
├── index.html                 (HTML template)
├── package.json               (Dependencies list)
├── vite.config.js             (Build config)
└── README.md                  (Documentation)
```

## First Steps to Learn

1. **Explore the Pages**
   - Click through all pages in the browser
   - Notice how React Router handles navigation without page reloads

2. **Check the Code**
   - Open `src/pages/Home.jsx` in your editor
   - Read the comments to understand how it works

3. **Make a Small Change**
   - Edit `src/pages/Home.jsx`
   - Change some text (e.g., "Welcome to ProDev" to something else)
   - Save the file
   - Watch the browser update automatically!

4. **Try Adding a Product**
   - Open `src/data/products.js`
   - Add a new product to the array
   - See it appear on the Products page

## Next Steps

### Modify the Design
- Edit colors in `src/styles/global.css`
- Modify component styles in individual `.css` files
- Change the logo and branding

### Add New Pages
- Create a new file in `src/pages/`
- Add a route in `src/App.jsx`
- Link it from the Navbar

### Connect to a Backend
- Replace sample data with API calls
- Send contact form data to a server

### Deploy Your App
- See the README.md for Vercel or Netlify instructions
- Share your live app with friends and family!

## Useful Commands

| Command | What it does |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |

## Getting Help

- **React Docs**: https://react.dev
- **React Router Docs**: https://reactrouter.com
- **JavaScript Basics**: https://javascript.info
- **CSS Guide**: https://www.w3schools.com/css/

## Happy Learning! 🎉

You're now ready to explore, learn, and build amazing web applications with React.

Remember: Every expert developer started exactly where you are now!

---

Need help? Make sure all steps are completed correctly and try again.
