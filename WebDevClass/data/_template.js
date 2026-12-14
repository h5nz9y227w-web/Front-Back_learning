/* =========================================================
   TEMPLATE — copy this file to start a new subject,
   or copy ONE lesson object { ... } to add a lesson.
   ---------------------------------------------------------
   Text formatting you can use inside any text:
     `code`              → inline code
     **bold**            → bold
     [MDN](https://...)  → link
     lines starting "- " → bullet list
   Every text field has two languages: { en: "...", ka: "..." }
   (Answer options that are pure code can be plain strings.)
   ========================================================= */

Course.subject({
  id: "my-subject",            // used in the address: #/front/my-subject
  track: "front",              // "front" or "back"
  title: { en: "My Subject", ka: "ჩემი საგანი" },
  tagline: { en: "One line for the card on the home page.", ka: "ერთი ხაზი მთავარი გვერდის ბარათისთვის." },
  intro: { en: "A short paragraph shown at the top of the subject page.", ka: "მოკლე აბზაცი საგნის გვერდის თავში." },

  lessons: [
    {
      id: "first-lesson",                                  // unique inside the subject, no spaces
      title: { en: "First lesson", ka: "პირველი გაკვეთილი" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },           // optional: which class notes it is based on
      keywords: "extra words for search",                   // optional

      // 1. THEORY — short paragraphs
      theory: {
        en: ["First paragraph.", "Second paragraph with `code`."],
        ka: ["პირველი აბზაცი.", "მეორე აბზაცი `კოდით`."]
      },

      // 2. CODE EXAMPLE + line-by-line explanation
      code: {
        lang: "html",                                       // html, css, scss, js, ts, cs, sql, bash, json
        src: `<h1>Hello</h1>
<p>World</p>`
      },
      explain: [
        { l: "1", en: "What line 1 does.", ka: "რას აკეთებს 1-ლი ხაზი." },
        { l: "2", en: "What line 2 does.", ka: "რას აკეთებს მე-2 ხაზი." }
      ],

      // 3. PRACTICE — easy → medium → harder; solution stays hidden until clicked
      practice: [
        {
          task: { en: "Easy task.", ka: "მარტივი დავალება." },
          solution: { lang: "html", src: `<p>answer</p>` },
          note: { en: "Optional short explanation.", ka: "სურვილისამებრ მოკლე ახსნა." }
        }
      ],

      // 4. TIPS — t: "do" (best practice), "dont" (common mistake), "note" (remember)
      tips: [
        { t: "do", en: "A good habit.", ka: "კარგი ჩვევა." },
        { t: "dont", en: "A common mistake.", ka: "გავრცელებული შეცდომა." },
        { t: "note", en: "Something to remember.", ka: "დასამახსოვრებელი." }
      ],

      // 5. MINI QUIZ — a = options, c = index of the correct option (0 = first)
      quiz: [
        {
          q: { en: "Question?", ka: "კითხვა?" },
          a: ["option A", { en: "option B", ka: "ვარიანტი B" }, "option C"],
          c: 1,
          why: { en: "Why B is right.", ka: "რატომ არის B სწორი." }
        }
      ],

      // optional "Read more" links
      links: [{ t: "MDN", u: "https://developer.mozilla.org/" }]
    }
  ],

  // optional: extra questions only for the final test
  // (the final test also uses every mini-quiz question above)
  finalExtra: []
});
