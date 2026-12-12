SANDRIA SHIJO PORTFOLIO - HOW TO EDIT AND PUBLISH
=================================================

WHAT IS INSIDE
  index.html          the main portfolio page
  resume.html         the separate resume page (share it as yoursite/resume.html)
  js/data.js          ALL the text on the portfolio page (edit this to update it)
  js/resume-data.js   ALL the text on the resume page
  js/sanjo.js         Sanjo the mascot
  js/main.js          page effects and the contact form
  css/                colors and layout

TRY IT ON YOUR COMPUTER
  Double-click index.html. It opens in your browser.

1) MAKE THE CONTACT BOX SEND EMAILS TO YOU (2 minutes, free)
  - Go to https://web3forms.com and enter sandriashijo@karunya.edu.in
  - They email you an "access key". Check spam if it does not arrive.
  - Open js/data.js and replace YOUR_WEB3FORMS_ACCESS_KEY with that key.
  - Until you do this, the form runs in demo mode: Sanjo and the plane
    still play, but no email is sent.

2) PUBLISH IT FREE ON GITHUB PAGES
  - Your existing repo sandriashijo.github.io already publishes your old site.
  - Open that repo on github.com, delete or replace the old files, and upload
    ALL files and folders from this project (keep the css and js folders).
  - Settings > Pages: choose "Deploy from a branch", branch main, folder /root.
  - After about a minute your site is live at https://sandriashijo.github.io
    and your resume is at https://sandriashijo.github.io/resume.html
  (Vercel or Netlify also work: drag the folder in, or connect the repo.)

3) UPDATE IT LATER
  - Open js/data.js on github.com, click the pencil icon, edit, and commit.
  - The site updates by itself in about a minute.
  - To add a project, copy one { ... } block inside "projects" and change it.
  - To show a GitHub button on a project, paste the link into its link: "".
  - To show Class X and XII marks on the resume, set showMarks: true in
    js/resume-data.js.
  - To change what Sanjo says, edit the "sanjo" part at the bottom of data.js.

NOTES
  - "Download PDF" on the resume page opens your browser's print window.
    Choose "Save as PDF" as the destination.
  - Sanjo can be turned off with the "Sanjo on" button in the top bar.
  - Your phone number is not on the site. Add it only if you want to.
