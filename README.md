# WAFFLZOR website

Responsive company website built with React, Vite, Tailwind CSS, and Lucide icons.

## Included fixes
- Working mobile navigation menu with open/close state and accessible labels.
- Privacy and Terms footer links now jump to explanatory sections.
- Updated official email, Instagram, Threads, and YouTube links.
- Responsive layouts for mobile and desktop.

## Run locally
1. Install Node.js.
2. Run `npm install`.
3. Run `npm run dev`.

## Deploy to Vercel
1. Upload the contents of this folder to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

No API keys are required for this static website.

## Add your original logo
The exact uploaded WAFFLZOR logo image was not available as a file in the project archive. Add the original image to `public/` and name it `wafflzor-logo.png`. The header and footer are configured to use that exact file. Do not redraw or alter the logo.

## Contact form limitation
Contact actions currently open the visitor's email app using `mailto:`. There is no server-backed form or database in this project. A real web form requires a form service or backend.

## Official links
- Email: wafflzor@gmail.com
- Instagram: https://www.instagram.com/wafflzor
- Threads: https://www.threads.com/@wafflzor
- YouTube: https://youtube.com/@wafflzor_ai
