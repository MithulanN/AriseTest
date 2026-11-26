/* ═══════════════════════════════════════════════════════════
   ARISE NEWSLETTERS: EDIT THIS FILE TO ADD OR CHANGE ISSUES
   ───────────────────────────────────────────────────────────
   HOW TO ADD A NEW ISSUE
   1. Put the PDF in the "newsletters" folder, named by date:
        newsletters/2026-11-monthly.pdf
        newsletters/2026-11-weekly-1.pdf
   2. Put any photos in "images/newsletters", e.g.
        images/newsletters/2026-11-cover.jpg
   3. Copy one block below (from the { to the },) and paste it
      at the TOP of the list, above the newest issue.
   4. Change the text between the quotes. Do not remove commas
      or quotes. Save. Refresh the website.

   FIELD GUIDE (anything marked optional can be "" or deleted)
   type       "monthly" or "weekly" (monthly is shown first on the site)
   date       text shown to readers, e.g. "November 2026"
   title      issue headline (shown in the sidebar and as the lead heading)
   summary    2 or 3 sentences: the "What's in this issue?" paragraph
   intro      optional: text for the dark green box (defaults to the ARISE mission)
   sections   up to 3 short blurbs, each { heading: "", text: "" }
   event      optional: { name, date, time, location, note }
   image      optional photo path, with caption = heading shown under it
   imageText  optional: short paragraph under the photo
   quote      optional: { text: "", by: "" }
   pdf        path to the PDF, e.g. "newsletters/2026-11-monthly.pdf"
              (leave as "" if the PDF is not ready yet)
═══════════════════════════════════════════════════════════ */

window.ARISE_NEWSLETTERS = [

  {
    type: "monthly",
    date: "October 2026",
    title: "Our First Issue: Meet the Executives and Get Ready for Pumpkinstein",
    summary: "The ARISE Newsletter is a passion project from students... for students. If you need information on research, ethics, and help finding communities within academia, this is the place to be.",
    intro: "",
    sections: [
      {
        heading: "Presidents' Spotlight",
        text: "Take a closer look at our first ever feature with ARISE's Co-Presidents and Vice President to read about their research journeys and goals for ARISE's new semesters!"
      },
      {
        heading: "Newsletter Schedule",
        text: "The ARISE Newsletter will be released on the first Wednesday of every month. There will also be a shorter bi-weekly spread every month with deeper dives into research."
      }
    ],
    event: {
      name: "Pumpkinstein!",
      date: "Oct 14, 2026 (Wed)",
      time: "5:30 - 7:30 PM",
      location: "SW311",
      note: "Open to all UTSC students! Spots limited. See more on page 7."
    },
    image: "images/newsletters/2026-10-booth.jpg",
    caption: "Community Notes",
    imageText: "Thank you for visiting our booth at FROSH and the September club fair. ARISE is planning out more research events, so stay tuned!",
    quote: {
      text: "Research is creating new knowledge.",
      by: "Neil Armstrong, Astronaut & Aeronautical Engineer"
    },
    pdf: "newsletters/2026-10-monthly.pdf"
  }

];
