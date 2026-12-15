# My Restaurant: Fine Dining Website
![App Preview](https://imgix.cosmicjs.com/fa6dd1f0-a455-11ed-81f2-f50e185dd248-WJL4c7-eTlI.jpg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive restaurant website built with Next.js 16 and [Cosmic](https://www.cosmicjs.com/docs). It shows the menu, locations and reviews, and drives reservations.

## Features
- Home page with hero, featured menu items and featured reviews
- Menu page grouped by category, with prices, photos and dietary badges
- Locations page with address, hours, contact info and reservation button
- Reviews page with star ratings and an average score
- Server-side data fetching with draft preview support
- Responsive dark and gold design

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=6b20d5dbf55b0a6b48773017&clone_repository=6b20d839f55b0a6b4877306e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a restaurant website with menu items (including images, pricing, and dietary info), menu categories, locations, and customer reviews. User instructions: A fine dining steak restaurant site with menu items grouped by category, hours, locations, and reservation info"

### Code Generation Prompt

> Build a Next.js application for a company website called "My Restaurant". The content is managed in Cosmic CMS with the following object types: menu-categories, menu-items, locations, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: A restaurant website for "My Restaurant" that showcases the menu and drives reservations. Pages: a home page with a hero, featured menu items (menu-items where featured is true), and featured customer reviews; a full menu page grouped by menu categories, with prices, photos and dietary badges; a locations page with address, hours and contact details plus a reservation button; and a reviews page with ratings and review text. Use the existing content types and content. Make sure every imported component (Header, Footer, CosmicBadge, MenuItemCard, ReviewCard, LocationCard, PageHeader) is actually generated as its own file, and keep the code concise so the build completes within output limits.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
- [Next.js 16](https://nextjs.org) (App Router, Server Components)
- React 19, TypeScript (strict)
- Tailwind CSS 3
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites
- [Bun](https://bun.sh) installed
- A Cosmic bucket with the `menu-categories`, `menu-items`, `locations` and `reviews` object types

### Installation
```bash
bun install
# set COSMIC_BUCKET_SLUG, COSMIC_READ_KEY and COSMIC_WRITE_KEY in your environment
bun run dev
```

## Cosmic SDK Examples
```typescript
const { cosmic } = await getCosmic()
const { objects } = await cosmic.objects
  .find({ type: 'menu-items' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration
- `menu-items` link to `menu-categories` through the `category` object metafield (read with `depth(1)`)
- `reviews` link to `locations` through the `location` metafield
- Set `featured` to true on menu items and reviews to show them on the home page
- Locations use `reservation_url` for the reservation button and fall back to the phone number

## Deployment Options
- **Vercel**: import the repository and set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in the project's environment variables.
- **Netlify**: use the Next.js runtime and add the same environment variables in the site settings.
<!-- README_END -->