# Amma Designs - Interior Design Portfolio

A professional, elegant portfolio website designed for an interior designer. Built with Vite and Vanilla JavaScript.

## Features
- **Responsive Design**: Looks great on mobile, tablet, and desktop.
- **Smooth Animations**: Fade-in effects and smooth scrolling.
- **Fast Performance**: Optimized for speed.
- **Easy Customization**: Simple structure to update text and images.

## Project Structure
- `index.html`: The main structure of the website.
- `src/style.css`: All the styling (colors, fonts, layout).
- `src/main.js`: The logic for animations and the mobile menu.

## How to Customize

### 1. Changing Images
The site currently uses placeholder images. To use your own:
1.  Place your images in the `public` folder (e.g., `project1.jpg`, `portrait.jpg`).
2.  Open `index.html` and find the `<img>` tags.
3.  Change the `src` attribute to point to your image (e.g., `src="/project1.jpg"`).

### 2. Changing Text
Open `index.html` and simply edit the text inside the tags (e.g., change "Timeless Interiors..." to your preferred slogan).

### 3. Changing Colors
Open `src/style.css` and modify the variables at the top:
```css
:root {
  --primary-color: #333333; /* Change this */
  --secondary-color: #C5A059; /* Change this */
}
```

## How to Deploy

### Option 1: Netlify Drop (Easiest)
1.  Run `npm run build` in your terminal. This creates a `dist` folder.
2.  Go to [Netlify Drop](https://app.netlify.com/drop).
3.  Drag and drop the `dist` folder onto the page.
4.  Your site is live!

### Option 2: Vercel
1.  Install Vercel CLI: `npm i -g vercel`
2.  Run `vercel` in the project root.
3.  Follow the prompts.

## Development
To run the site locally:
```bash
npm install
npm run dev
```
