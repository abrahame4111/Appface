# Appface Technologies Website - PRD

## Original Problem Statement
Build a website for Appface Technologies Pvt Ltd IT company designed like apple.com. Multi-page website showcasing services: Linux & Infrastructure Support, HPC Support, AI Enablement, Digital Transformation, App Development, Cloud & DevOps. Also includes Mandi Trades product section, Videos section, About section, and Contact form.

## User Choices
- Dark theme (sleek, modern tech feel)
- Apple-inspired neutral palette (white, black, grays)
- Subtle, minimal animations (Apple-style)
- Placeholder videos
- Contact form stores to database (no email integration)

## User Personas
1. **Enterprise CTO/IT Decision Maker** - Looking for Linux/HPC/AI/Cloud services
2. **Tech Lead** - Evaluating service providers for infrastructure support
3. **Mandi/Agriculture Business Owner** - Interested in Mandi Trades product

## Architecture
- **Frontend**: React 19 with React Router, Framer Motion for animations
- **Backend**: FastAPI with MongoDB
- **Styling**: Tailwind CSS with Apple-inspired dark theme
- **Database**: MongoDB for contact form submissions

## What's Been Implemented (December 2025)
- [x] Multi-page website structure (7 pages)
- [x] Home page with hero section and service highlights
- [x] Services page with 6 services (Linux, HPC, AI, Digital Transformation, App Dev, Cloud)
- [x] Solutions page with use cases and "How we work" process
- [x] Mandi Trades product page
- [x] Videos page with placeholders
- [x] About page with company info and stats
- [x] Contact page with form (saves to MongoDB)
- [x] Responsive navigation with mobile menu
- [x] Apple-inspired dark theme with glassmorphism effects
- [x] Smooth animations with Framer Motion
- [x] Footer with links

## Core Pages
1. `/` - Home
2. `/services` - Services
3. `/solutions` - Solutions
4. `/mandi-trades` - Mandi Trades
5. `/videos` - Videos
6. `/about` - About
7. `/contact` - Contact

## API Endpoints
- `GET /api/` - Health check
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all submissions (admin)

## Prioritized Backlog

### P0 (Critical) - COMPLETED
- Multi-page navigation
- All content pages
- Contact form functionality

### P1 (High Priority)
- Add actual video embeds when URLs are available
- SEO meta tags for each page
- Analytics integration

### P2 (Medium Priority)
- Blog/News section
- Client testimonials/case studies
- Career page
- Newsletter subscription

### P3 (Nice to Have)
- Dark/Light theme toggle
- Multi-language support
- Admin dashboard for contact submissions
- Live chat integration

## Next Tasks (Phase 1 - Pre-deployment)
1. **Custom Domain**: Configure custom GoDaddy URL
2. **Email Integration**: Enable email API for contact form notifications
3. **Remove Branding**: Remove "Made with Emergent" tag (requires platform support)

## Phase 2 (Before deployment)
1. Replace placeholder video URLs with actual content
2. Add SEO metadata to all pages
3. Add Google Analytics integration
