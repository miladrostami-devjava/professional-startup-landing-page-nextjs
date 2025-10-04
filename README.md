# Modern Corporate Landing Page

A professional, responsive, and feature-rich landing page built with modern web technologies for a corporate website. Designed to showcase services, solutions, pricing, and support, this project is optimized for performance, accessibility, and user experience.

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contact Information](#contact-information)
- [License](#license)

## Overview
This corporate landing page is a modern, single-page application designed for businesses, startups, or portfolios. It includes a sleek design with a fully responsive layout, dark/light theme switching, and a powerful search functionality to explore site content. The project leverages Next.js 15.5.4 with Turbopack for blazing-fast builds and Tailwind CSS for styling, ensuring a professional look and feel.

## Features
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop devices, ensuring a seamless experience.
- **Dark/Light Theme**: Dynamic theme switching using `next-themes`, with smooth transitions for background, text, and images.
- **Search Functionality**: A modern search bar integrated into the navbar, capable of searching site-wide content (e.g., blogs, products).
- **Interactive Navbar**: Includes a hamburger menu for mobile, theme toggle, and navigation links to key sections.
- **Optimized Performance**: Built with Next.js 15.5.4 and Turbopack for fast builds and server-side rendering (SSR).
- **SEO-Friendly**: Comprehensive metadata (OpenGraph, Twitter, robots) for better search engine visibility.
- **Accessible Components**: Semantic HTML and Tailwind classes ensure accessibility for all users.
- **Modern UI/UX**: Clean animations (hover effects, scale transitions) and consistent design with corporate branding.
- **Customizable**: Easy to extend with additional sections or API integrations for dynamic content.

## Screenshots
Below are screenshots showcasing the key sections of the landing page. All images reflect the modern design and responsiveness of the site.

| **Section**          | **Description**                              | **Screenshot**                                                                 |
|----------------------|----------------------------------------------|-------------------------------------------------------------------------------|
| **Navbar**           | Responsive navbar with search bar and theme toggle | ![Navbar](/screenshots/img1.jpg)                                           |
| **Landing Intro**    | Hero section with engaging call-to-action     | ![Landing Intro](/screenshots/img2.jpg)                             |
| **Pricing**          | Pricing plans with clear tiers                | ![Pricing](/screenshots/img3.jpg)                                         |
| **Services**         | Showcase of company services                  | ![Services](/screenshots/img4.jpg)                                       |
| **Solutions**        | Custom solutions for businesses               | ![Solutions](/screenshots/img5.jpg)                                     |
| **Features**         | Highlight of key features                    | ![Features](/screenshots/img6.jpg)                                       |
| **Download**         | Call-to-action for app or resource download  | ![Download](/screenshots/img7.jpg)                                       |
| **Info Panel**       | Informational section for quick insights      | ![Info Panel](/screenshots/img8.jpg)                                   |
| **Help Center**      | Searchable FAQ and contact options            | ![Help Center](/screenshots/img9.jpg)                                 |

*Note*: Replace `/screenshots/*.png` with actual paths to your screenshots once they are added to the project repository.

## Technologies Used
- **Next.js 15.5.4**: React framework with Turbopack for fast builds and SSR.
- **Tailwind CSS 3.4.x**: Utility-first CSS framework for rapid and responsive styling.
- **next-themes**: Dynamic dark/light theme switching.
- **Heroicons**: Lightweight SVG icons for navbar and search bar.
- **React 18.x**: Core library for building interactive components.
- **JavaScript (ES Modules)**: Modern JavaScript for client-side interactivity.
- **Vercel**: Recommended for deployment (optional).

## Installation
To run this project locally, follow these steps:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/miladrostami-devjava/professional-startup-landing-page-nextjs.git
   cd corporate-landing-page
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

4. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

*Note*: If you encounter Turbopack errors, try disabling it in `next.config.js`:
```js
module.exports = {
  experimental: {
    turbo: false,
  },
};
```

## Usage
- **Theme Switching**: Click the theme toggle (sun/moon icon) in the navbar to switch between light and dark modes.
- **Search Functionality**: Use the search bar in the navbar to filter site content (e.g., blogs, products). Extend the `onSearch` callback in `SearchBar.jsx` to integrate with an API.
- **Navigation**: Use the navbar links to jump to sections like Features, Pricing, Services, and Help Center.
- **Customization**: Modify `tailwind.config.js` to adjust colors, fonts, or container sizes to match your branding.

## Project Structure
```
corporate-landing-page/
├── src/
│   ├── app/
│   │   ├── globals.css           # Global Tailwind styles
│   │   ├── layout.jsx           # Root layout with ThemeProvider
│   │   ├── page.jsx             # Main landing page
│   ├── components/
│   │   ├── Navbar.jsx           # Responsive navbar with search bar
│   │   ├── SearchBar.jsx        # Search bar component
│   │   ├── HelpCenter.jsx       # FAQ and contact section
│   │   ├── LandingIntro.jsx     # Hero section
│   │   ├── Pricing.jsx          # Pricing plans
│   │   ├── ServicesSection.jsx  # Services showcase
│   │   ├── SolutionsSection.jsx # Solutions showcase
│   │   ├── Features.jsx         # Feature highlights
│   │   ├── Download.jsx         # Download CTA
│   │   ├── InfoPanel.jsx        # Informational panel
│   │   ├── Contact.jsx          # Contact form
│   │   ├── Footer.jsx           # Footer section
│   │   ├── darkpage/
│   │   │   ├── IocnLightAndDark.jsx # Theme toggle component
│   ├── screenshots/             # Folder for screenshots (add images here)
├── public/
│   ├── img/                     # Images (logos, icons, etc.)
├── tailwind.config.js           # Tailwind configuration
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies and scripts
├── README.md                    # This file
```

## Contact Information
📞 **Contact / Hire Me**  
I am available for freelance projects and professional collaborations. You can reach me through any of the following channels:

- **Email**: [miladrostami24@gmail.com](mailto:miladrostami24@gmail.com)
- **LinkedIn**: [Milad Rostami](https://www.linkedin.com/in/milad-rostami-07798484/)
- **Telegram**: [armin7192](https://t.me/armin7192)

Feel free to get in touch for project inquiries, collaborations, or feedback!

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.