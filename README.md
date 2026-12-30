# GHOST_PROTOCOL
Portfolio built with Next.js 15, React 19, TypeScript, Tailwind 4 and Motion. Needs Node 20+.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Edit
- All content: `config.ts` (empty links stay hidden).
- `public/cv.pdf`: your CV. It is public once deployed.
- `public/photo.png`: profile photo (square works best).
- Screenshots: put in `public/`, set `image: "/name.png"`.

## Publish
Create an empty repository on github.com, then:

    git init && git add . && git commit -m "Portfolio"
    git branch -M main
    git remote add origin https://github.com/<user>/<repo>.git
    git push -u origin main

## Deploy
On vercel.com: Add New, Project, import the repository, Deploy.
