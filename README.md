# Portfolio

My personal site, live at [thecyberatom.netlify.app](https://thecyberatom.netlify.app/). Built with React, Vite and Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

The contact form uses [EmailJS](https://www.emailjs.com/) and reads these variables from `.env`:

```
VITE_APP_EMAILJS_SERVICE_ID
VITE_APP_EMAILJS_TEMPLATE_ID
VITE_APP_EMAILJS_USER_ID
```

## Where things are

- `src/constants/userData.js`: all text, jobs, skills, projects and links
- `src/theme/theme.js`: theme colours and contrast rules
- `src/components/`: one folder per page section
- `public/Resume_Portfolio.pdf`: the downloadable resume
