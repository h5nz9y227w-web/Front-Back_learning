/* =========================================================
   COURSE MANIFEST
   ---------------------------------------------------------
   1. Every subject lives in its own file inside data/front or data/back.
   2. The order of the files below = the order of subjects in the sidebar.
   3. To add a NEW SUBJECT: copy data/_template.js, rename it,
      fill it in, and add its path to the list below.
   4. To add a NEW LESSON to an existing subject: open that subject's
      file and add a lesson object to its `lessons` list
      (see data/_template.js for the exact shape).
   ========================================================= */

window.COURSE_FILES = [
  // ---------- Front-end ----------
  "data/front/tools.js",
  "data/front/html.js",
  "data/front/css.js",
  "data/front/javascript.js",
  "data/front/angular.js",

  // ---------- Back-end ----------
  "data/back/csharp.js",
  "data/back/sql.js"
];

/* Subject files call Course.subject({...}) to register themselves.
   You don't need to change anything below this line. */
window.Course = {
  subjects: [],
  subject: function (s) { this.subjects.push(s); }
};
