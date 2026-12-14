/* =========================================================
   HTML — Front-end track
   Based on class notes (frontend__მასალა, lectures 1–7, 13, 18–19)
   + MDN / W3Schools for the gaps. Template: data/_template.js
   ========================================================= */
Course.subject({
  id: "html",
  track: "front",
  title: { en: "HTML", ka: "HTML" },
  tagline: { en: "The skeleton of every web page: headings, links, images, tables, forms.", ka: "ყველა ვებ-გვერდის ჩონჩხი: სათაურები, ბმულები, სურათები, ცხრილები, ფორმები." },
  intro: {
    en: "HTML tells the browser **what** each piece of content is. We start with the structure of a page and finish with forms, media and accessibility.",
    ka: "HTML ბრაუზერს ეუბნება, **რა** არის კონტენტის თითოეული ნაწილი. ვიწყებთ გვერდის სტრუქტურით და ვასრულებთ ფორმებით, მედიით და ხელმისაწვდომობით."
  },

  lessons: [
    /* ---------------------------------------------------- 1 */
    {
      id: "page-structure",
      title: { en: "How a web page is built", ka: "როგორ არის აგებული ვებ-გვერდი" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },
      keywords: "doctype head body skeleton structure სტრუქტურა",
      theory: {
        en: [
          "HTML (HyperText Markup Language) is not a programming language. It is a **markup** language: we use it to tell the browser what each piece of content *is*. This is a heading, this is a paragraph, this is an image.",
          "Every HTML page has the same skeleton. `<!DOCTYPE html>` tells the browser we use modern HTML. `<html>` wraps everything. `<head>` holds information *about* the page (its title, the character set), and `<body>` holds everything the user actually sees.",
          "We write HTML in a code editor such as VS Code and save the file with the `.html` extension. To see the result we open the file in a browser, or use the **Live Server** extension, which refreshes the page every time we save."
        ],
        ka: [
          "HTML (HyperText Markup Language) პროგრამირების ენა არ არის. ის **მარკირების** (markup) ენაა: მისით ბრაუზერს ვეუბნებით, რა არის კონტენტის თითოეული ნაწილი. ეს სათაურია, ეს — აბზაცი, ეს კი — სურათი.",
          "ყველა HTML გვერდს ერთნაირი ჩონჩხი აქვს. `<!DOCTYPE html>` ბრაუზერს ეუბნება, რომ თანამედროვე HTML-ს ვიყენებთ. `<html>` ყველაფერს მოიცავს. `<head>`-ში ინახება ინფორმაცია გვერდის *შესახებ* (სათაური, სიმბოლოების კოდირება), ხოლო `<body>`-ში — ყველაფერი, რასაც მომხმარებელი რეალურად ხედავს.",
          "HTML-ს ვწერთ კოდის რედაქტორში, მაგალითად VS Code-ში, და ფაილს ვინახავთ `.html` გაფართოებით. შედეგის სანახავად ფაილს ბრაუზერში ვხსნით, ან ვიყენებთ **Live Server** გაფართოებას, რომელიც გვერდს ყოველი შენახვისას თავად ანახლებს."
        ]
      },
      code: {
        lang: "html",
        src: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My first page</title>
</head>
<body>
  <h1>Hello, world!</h1>
  <p>This is my first web page.</p>
</body>
</html>`
      },
      explain: [
        { l: "1", en: "Tells the browser: \"this is a modern HTML5 document\". Always the very first line.", ka: "ბრაუზერს ეუბნება: „ეს თანამედროვე HTML5 დოკუმენტია“. ყოველთვის პირველი ხაზია." },
        { l: "2", en: "The root element. `lang=\"en\"` says the page is in English (for Georgian use `lang=\"ka\"`).", ka: "ძირითადი (root) ელემენტი. `lang=\"en\"` ნიშნავს, რომ გვერდი ინგლისურადაა (ქართულისთვის — `lang=\"ka\"`)." },
        { l: "4", en: "UTF-8 encoding lets the page show letters of every language, including Georgian.", ka: "UTF-8 კოდირება საშუალებას იძლევა, გვერდზე ყველა ენის ასოები გამოჩნდეს, მათ შორის ქართულიც." },
        { l: "5", en: "Makes the page fit the screen width on phones. Without it, mobile browsers show a tiny zoomed-out page.", ka: "გვერდს ტელეფონის ეკრანის სიგანეს არგებს. მის გარეშე მობილური ბრაუზერი პატარა, დაშორებულ გვერდს აჩვენებს." },
        { l: "6", en: "The text shown on the browser tab and in search results.", ka: "ტექსტი, რომელიც ბრაუზერის ჩანართზე და ძიების შედეგებში ჩანს." },
        { l: "8-11", en: "Everything inside `<body>` is visible: here a main heading and one paragraph.", ka: "`<body>`-ის შიგნით ყველაფერი ჩანს: აქ არის მთავარი სათაური და ერთი აბზაცი." }
      ],
      practice: [
        {
          task: { en: "Create `index.html` with the full skeleton and the title \"About me\".", ka: "შექმენი `index.html` სრული ჩონჩხით და სათაურით „ჩემ შესახებ“." },
          solution: { lang: "html", src: `<!DOCTYPE html>
<html lang="ka">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ჩემ შესახებ</title>
</head>
<body>
</body>
</html>` },
          note: { en: "In VS Code, type `!` and press Tab: Emmet writes this skeleton for you.", ka: "VS Code-ში დაწერე `!` და დააჭირე Tab-ს: Emmet ამ ჩონჩხს თავად დაწერს." }
        },
        {
          task: { en: "Inside the body, add a main heading with your name and two paragraphs about yourself.", ka: "body-ში დაამატე მთავარი სათაური შენი სახელით და ორი აბზაცი შენ შესახებ." },
          solution: { lang: "html", src: `<body>
  <h1>ნინო ბერიძე</h1>
  <p>ვსწავლობ ვებ-დეველოპმენტს.</p>
  <p>მიყვარს დიზაინი და JavaScript.</p>
</body>` }
        },
        {
          task: { en: "Experiment: remove the `<meta charset=\"UTF-8\">` line, open the page with Georgian text and see what happens. Then put it back.", ka: "ექსპერიმენტი: წაშალე `<meta charset=\"UTF-8\">` ხაზი, გახსენი გვერდი ქართული ტექსტით და ნახე, რა მოხდება. შემდეგ დააბრუნე." },
          note: { en: "Depending on the browser, Georgian letters may turn into strange symbols (like `áƒ`). That is why the charset line must always be there.", ka: "ბრაუზერის მიხედვით, ქართული ასოები შეიძლება უცნაურ სიმბოლოებად იქცეს (მაგ. `áƒ`). ამიტომ charset-ის ხაზი ყოველთვის უნდა იყოს." }
        }
      ],
      tips: [
        { t: "do", en: "Indent nested elements by 2 spaces. Clean indentation makes mistakes easy to spot (Alt + Shift + F formats the file in VS Code).", ka: "ჩადგმული ელემენტები 2 სფეისით შეწიე. სუფთა დაშორებით შეცდომები ადვილად ჩანს (VS Code-ში Alt + Shift + F ფაილს ასწორებს)." },
        { t: "dont", en: "Don't put visible content inside `<head>`. Headings and paragraphs belong in `<body>`.", ka: "ხილული კონტენტი `<head>`-ში არ ჩაწერო. სათაურები და აბზაცები `<body>`-ს ეკუთვნის." },
        { t: "note", en: "The home page of a site is usually called `index.html`. Servers open it automatically.", ka: "საიტის მთავარ გვერდს ჩვეულებრივ `index.html` ჰქვია. სერვერები მას ავტომატურად ხსნიან." }
      ],
      quiz: [
        { q: { en: "Where does the content the user sees go?", ka: "სად იწერება კონტენტი, რომელსაც მომხმარებელი ხედავს?" }, a: ["<head>", "<body>", "<title>", "<meta>"], c: 1, why: { en: "`<body>` holds everything visible; `<head>` holds information about the page.", ka: "`<body>` შეიცავს ყველაფერს, რაც ჩანს; `<head>` — ინფორმაციას გვერდის შესახებ." } },
        { q: { en: "What does `<title>` control?", ka: "რას აკონტროლებს `<title>`?" }, a: [{ en: "The biggest heading on the page", ka: "გვერდის ყველაზე დიდ სათაურს" }, { en: "The text on the browser tab", ka: "ბრაუზერის ჩანართზე დაწერილ ტექსტს" }, { en: "The file name", ka: "ფაილის სახელს" }], c: 1, why: { en: "The title appears on the tab and in search results. The big visible heading is `<h1>`.", ka: "title ჩანს ჩანართზე და ძიების შედეგებში. დიდი ხილული სათაური `<h1>`-ია." } },
        { q: { en: "Why do we add `<meta charset=\"UTF-8\">`?", ka: "რატომ ვამატებთ `<meta charset=\"UTF-8\">`-ს?" }, a: [{ en: "To make the page load faster", ka: "გვერდი უფრო სწრაფად რომ ჩაიტვირთოს" }, { en: "So letters of every language, including Georgian, display correctly", ka: "ყველა ენის ასოები, მათ შორის ქართული, სწორად რომ გამოჩნდეს" }, { en: "To connect a CSS file", ka: "CSS ფაილის დასაკავშირებლად" }], c: 1, why: { en: "UTF-8 is the encoding that covers almost every writing system.", ka: "UTF-8 კოდირება თითქმის ყველა დამწერლობას მოიცავს." } },
        { q: { en: "HTML is a…", ka: "HTML არის…" }, a: [{ en: "programming language", ka: "პროგრამირების ენა" }, { en: "markup language", ka: "მარკირების ენა" }, { en: "database", ka: "მონაცემთა ბაზა" }], c: 1, why: { en: "HTML describes structure and meaning; it has no logic like loops or conditions.", ka: "HTML აღწერს სტრუქტურას და მნიშვნელობას; მას არ აქვს ლოგიკა, როგორიცაა ციკლები ან პირობები." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_intro.asp" }]
    },

    /* ---------------------------------------------------- 2 */
    {
      id: "elements-attributes",
      title: { en: "Elements, tags, attributes, comments", ka: "ელემენტები, თეგები, ატრიბუტები, კომენტარები" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },
      keywords: "tag attribute nesting entity comment &lt; &nbsp; ატრიბუტი",
      theory: {
        en: [
          "An **element** is an opening tag, some content and a closing tag: `<p>Hello</p>`. The closing tag has a slash. Some elements are **empty (void)** and have no closing tag: `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`.",
          "**Attributes** give an element extra information. They go inside the opening tag as `name=\"value\"`, separated by spaces: `<img src=\"cat.jpg\" alt=\"A cat\">`.",
          "Elements can be **nested** (placed inside each other). The rule: what was opened last is closed first. `<p><b>yes</b></p>` is correct; `<p><b>no</p></b>` is wrong.",
          "**Comments** `<!-- ... -->` are notes for developers; the browser does not show them. **Entities** display characters that have a special meaning in HTML: `&lt;` shows <, `&gt;` shows >, `&amp;` shows &, `&copy;` shows ©, and `&nbsp;` is a space that never breaks the line."
        ],
        ka: [
          "**ელემენტი** შედგება გამხსნელი თეგის, კონტენტისა და დამხურავი თეგისგან: `<p>გამარჯობა</p>`. დამხურავ თეგს დახრილი ხაზი (/) აქვს. ზოგი ელემენტი **ცარიელია (void)** და დამხურავი თეგი არ აქვს: `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`.",
          "**ატრიბუტები** (attributes) ელემენტს დამატებით ინფორმაციას აძლევს. ისინი გამხსნელ თეგში იწერება `სახელი=\"მნიშვნელობა\"` ფორმით და ერთმანეთისგან სფეისით გამოიყოფა: `<img src=\"cat.jpg\" alt=\"კატა\">`.",
          "ელემენტები შეიძლება **ჩაიდგას** (nesting) ერთმანეთში. წესი ასეთია: რაც ბოლოს გაიხსნა, პირველი უნდა დაიხუროს. `<p><b>სწორი</b></p>` სწორია, `<p><b>არასწორი</p></b>` — არა.",
          "**კომენტარები** `<!-- ... -->` დეველოპერებისთვის დაწერილი შენიშვნებია; ბრაუზერი მათ არ აჩვენებს. **ენთითები** (entities) ისეთ სიმბოლოებს აჩვენებს, რომლებსაც HTML-ში განსაკუთრებული მნიშვნელობა აქვს: `&lt;` აჩვენებს <-ს, `&gt;` — >-ს, `&amp;` — &-ს, `&copy;` — ©-ს, ხოლო `&nbsp;` ისეთი სფეისია, რომელიც ხაზს არასდროს წყვეტს."
        ]
      },
      code: {
        lang: "html",
        src: `<!-- A comment: the browser ignores it -->
<p>This is a <b>paragraph</b> with a bold word.</p>

<a href="https://developer.mozilla.org" title="Open MDN">MDN</a>

<img src="logo.png" alt="Company logo" width="120">

<p>To show a tag as text, use entities: &lt;h1&gt;</p>
<p>&copy; 2026 My Site</p>`
      },
      explain: [
        { l: "1", en: "A comment. Useful for notes like \"header starts here\".", ka: "კომენტარი. გამოსადეგია ისეთი შენიშვნებისთვის, როგორიცაა „აქ იწყება ჰედერი“." },
        { l: "2", en: "`<b>` is nested inside `<p>` and is closed before `</p>`.", ka: "`<b>` ჩადგმულია `<p>`-ში და `</p>`-მდე იხურება." },
        { l: "4", en: "Two attributes: `href` (the address) and `title` (a tooltip on hover).", ka: "ორი ატრიბუტი: `href` (მისამართი) და `title` (მინიშნება მაუსის მიტანისას)." },
        { l: "6", en: "`<img>` is a void element: no closing tag. It has three attributes.", ka: "`<img>` ცარიელი ელემენტია: დამხურავი თეგი არ აქვს. მას სამი ატრიბუტი აქვს." },
        { l: "8", en: "`&lt;h1&gt;` appears on the page as the text <h1> instead of creating a heading.", ka: "`&lt;h1&gt;` გვერდზე გამოჩნდება როგორც ტექსტი <h1> და სათაურს არ შექმნის." },
        { l: "9", en: "`&copy;` becomes the © symbol.", ka: "`&copy;` გადაიქცევა © სიმბოლოდ." }
      ],
      practice: [
        {
          task: { en: "Write a paragraph and put a comment above it that says what the paragraph is for.", ka: "დაწერე აბზაცი და მის ზემოთ კომენტარი, რომელიც ხსნის, რისთვისაა ეს აბზაცი." },
          solution: { lang: "html", src: `<!-- Short introduction about the course -->
<p>ამ კურსზე ვისწავლით HTML-ს.</p>` }
        },
        {
          task: { en: "Show this exact sentence on the page: Use the <br> tag for a line break.", ka: "გვერდზე ზუსტად ეს წინადადება გამოიტანე: Use the <br> tag for a line break." },
          solution: { lang: "html", src: `<p>Use the &lt;br&gt; tag for a line break.</p>` },
          note: { en: "If you wrote `<br>` directly, the browser would create a line break instead of showing the text.", ka: "`<br>` პირდაპირ რომ დაგეწერა, ბრაუზერი ტექსტის ნაცვლად ხაზს გადაიტანდა." }
        },
        {
          task: { en: "Find and fix the mistakes: `<p>I love <i>HTML</p></i>` and `<img src=photo.jpg alt=My photo>`", ka: "იპოვე და გაასწორე შეცდომები: `<p>I love <i>HTML</p></i>` და `<img src=photo.jpg alt=My photo>`" },
          solution: { lang: "html", src: `<p>I love <i>HTML</i></p>
<img src="photo.jpg" alt="My photo">` },
          note: { en: "1) `<i>` must close before `</p>`. 2) Attribute values need quotes, especially when they contain spaces.", ka: "1) `<i>` `</p>`-მდე უნდა დაიხუროს. 2) ატრიბუტის მნიშვნელობას ბრჭყალები სჭირდება, განსაკუთრებით, როცა სფეისს შეიცავს." }
        }
      ],
      tips: [
        { t: "do", en: "Always wrap attribute values in double quotes: `class=\"box\"`.", ka: "ატრიბუტის მნიშვნელობა ყოველთვის ორმაგ ბრჭყალებში ჩასვი: `class=\"box\"`." },
        { t: "do", en: "Write tags in lowercase. HTML doesn't care, but it's the standard style.", ka: "თეგები პატარა ასოებით წერე. HTML-ს ეს არ აინტერესებს, მაგრამ ასეა მიღებული." },
        { t: "dont", en: "Forgetting a closing tag is the #1 beginner bug: the styling \"leaks\" into the rest of the page.", ka: "დამხურავი თეგის დავიწყება დამწყებების ყველაზე ხშირი შეცდომაა: სტილი გვერდის დანარჩენ ნაწილზეც „იღვრება“." },
        { t: "note", en: "Comment shortcut in VS Code: **Ctrl + /**.", ka: "კომენტარის მალსახმობი VS Code-ში: **Ctrl + /**." }
      ],
      quiz: [
        { q: { en: "Which element has NO closing tag?", ka: "რომელ ელემენტს არ აქვს დამხურავი თეგი?" }, a: ["<p>", "<img>", "<a>", "<h1>"], c: 1, why: { en: "`<img>` is a void element; its information lives entirely in its attributes.", ka: "`<img>` ცარიელი ელემენტია; მთელი მისი ინფორმაცია ატრიბუტებშია." } },
        { q: { en: "Where are attributes written?", ka: "სად იწერება ატრიბუტები?" }, a: [{ en: "In the closing tag", ka: "დამხურავ თეგში" }, { en: "In the opening tag", ka: "გამხსნელ თეგში" }, { en: "Between the tags", ka: "თეგებს შორის" }], c: 1, why: { en: "Attributes always go in the opening tag: `<a href=\"...\">`.", ka: "ატრიბუტები ყოველთვის გამხსნელ თეგში იწერება: `<a href=\"...\">`." } },
        { q: { en: "How do you show the < symbol as text?", ka: "როგორ გამოვიტანოთ < სიმბოლო ტექსტად?" }, a: ["&lt;", "&gt;", "&nbsp;", "<<"], c: 0, why: { en: "`&lt;` = less than (<). `&gt;` = greater than (>).", ka: "`&lt;` = ნაკლებობის ნიშანი (<). `&gt;` = მეტობის ნიშანი (>)." } },
        { q: { en: "Which nesting is correct?", ka: "რომელი ჩადგმაა სწორი?" }, a: ["<p><b>Hi</p></b>", "<p><b>Hi</b></p>", "<b><p>Hi</b></p>"], c: 1, why: { en: "The element opened last (`<b>`) must be closed first.", ka: "ბოლოს გახსნილი ელემენტი (`<b>`) პირველი უნდა დაიხუროს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Glossary/Entity" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_attributes.asp" }]
    },

    /* ---------------------------------------------------- 3 */
    {
      id: "headings-paragraphs",
      title: { en: "Headings and paragraphs", ka: "სათაურები და აბზაცები" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },
      keywords: "h1 h2 h3 h4 h5 h6 p heading paragraph whitespace",
      theory: {
        en: [
          "HTML has six heading levels, `<h1>` to `<h6>`. `<h1>` is the most important (the page's main title) and `<h6>` the least. Think of them like the table of contents of a book: chapters, sections, sub-sections.",
          "Use **one** `<h1>` per page and don't skip levels (don't jump from `<h2>` to `<h4>`). Search engines and screen readers use headings to understand the page.",
          "Never choose a heading because of its size. If you want bigger or smaller text, change it with CSS. Headings are about **meaning**, not looks.",
          "`<p>` is a paragraph. The browser **collapses whitespace**: many spaces or new lines in your code become a single space on the page. For a line break inside a paragraph use `<br>`."
        ],
        ka: [
          "HTML-ში სათაურის ექვსი დონეა, `<h1>`-დან `<h6>`-მდე. `<h1>` ყველაზე მნიშვნელოვანია (გვერდის მთავარი სათაური), `<h6>` — ყველაზე ნაკლებად. წარმოიდგინე წიგნის სარჩევი: თავები, ქვეთავები, პარაგრაფები.",
          "გვერდზე გამოიყენე **ერთი** `<h1>` და დონეები არ გამოტოვო (`<h2>`-დან `<h4>`-ზე ნუ გადახტები). საძიებო სისტემები და ეკრანის წამკითხველები (screen readers) გვერდს სწორედ სათაურებით იგებენ.",
          "სათაური მისი ზომის გამო არასდროს აირჩიო. თუ დიდი ან პატარა ტექსტი გინდა, ზომა CSS-ით შეცვალე. სათაური **მნიშვნელობაზეა** და არა იერსახეზე.",
          "`<p>` აბზაცია. ბრაუზერი **ზედმეტ სივრცეს აერთიანებს**: კოდში ბევრი სფეისი ან ახალი ხაზი გვერდზე ერთ სფეისად იქცევა. აბზაცის შიგნით ხაზის გადასატანად `<br>` გამოიყენე."
        ]
      },
      code: {
        lang: "html",
        src: `<h1>Georgian Cuisine</h1>

<h2>Main dishes</h2>
<p>Khachapuri is bread filled with cheese.
   Khinkali are dumplings.</p>

<h3>Khachapuri types</h3>
<p>Imeruli<br>Adjaruli<br>Megruli</p>

<h2>Desserts</h2>
<p>Churchkhela is made from grape juice and nuts.</p>`
      },
      explain: [
        { l: "1", en: "The one main title of the page.", ka: "გვერდის ერთადერთი მთავარი სათაური." },
        { l: "3", en: "A section under the main title.", ka: "მთავარი სათაურის ქვეშ მყოფი განყოფილება." },
        { l: "4-5", en: "Written on two lines in code, but shown as one line: whitespace collapses.", ka: "კოდში ორ ხაზზეა დაწერილი, მაგრამ გვერდზე ერთ ხაზად ჩანს: ზედმეტი სივრცე ერთიანდება." },
        { l: "7", en: "`<h3>` is a sub-section of \"Main dishes\".", ka: "`<h3>` „მთავარი კერძების“ ქვეგანყოფილებაა." },
        { l: "8", en: "`<br>` forces each name onto its own line.", ka: "`<br>` თითოეულ სახელს ცალკე ხაზზე გადაიტანს." },
        { l: "10", en: "Back to level 2: a new section at the same level as \"Main dishes\".", ka: "ისევ მე-2 დონე: ახალი განყოფილება, „მთავარი კერძების“ თანაბარი." }
      ],
      practice: [
        {
          task: { en: "Make a page about your city: one `<h1>`, two `<h2>` sections, and a paragraph under each.", ka: "შექმენი გვერდი შენს ქალაქზე: ერთი `<h1>`, ორი `<h2>` განყოფილება და თითოეულის ქვეშ აბზაცი." },
          solution: { lang: "html", src: `<h1>თბილისი</h1>
<h2>ისტორია</h2>
<p>თბილისი V საუკუნეში დაარსდა.</p>
<h2>სანახაობები</h2>
<p>ნარიყალა, ძველი თბილისი, მთაწმინდა.</p>` }
        },
        {
          task: { en: "Write a short address (street, city, country) inside ONE paragraph, each part on its own line.", ka: "დაწერე მოკლე მისამართი (ქუჩა, ქალაქი, ქვეყანა) ერთ აბზაცში, თითოეული ნაწილი ცალკე ხაზზე." },
          solution: { lang: "html", src: `<p>რუსთაველის გამზ. 12<br>თბილისი<br>საქართველო</p>` }
        },
        {
          task: { en: "This outline is broken: `h1 → h3 → h2 → h1`. Rewrite it as a correct heading structure for an article about Angular with two sections and one sub-section.", ka: "ეს სტრუქტურა არასწორია: `h1 → h3 → h2 → h1`. გადაწერე სწორად სტატიისთვის Angular-ზე: ორი განყოფილება და ერთი ქვეგანყოფილება." },
          solution: { lang: "html", src: `<h1>Angular for beginners</h1>
<h2>Components</h2>
<h3>Creating a component</h3>
<h2>Routing</h2>` },
          note: { en: "One `<h1>`, then levels go down one step at a time.", ka: "ერთი `<h1>`, შემდეგ კი დონეები თითო საფეხურით მცირდება." }
        }
      ],
      tips: [
        { t: "do", en: "Read only your headings from top to bottom: they should work as a table of contents.", ka: "ზემოდან ქვემოთ მხოლოდ სათაურები წაიკითხე: ისინი სარჩევივით უნდა იკითხებოდეს." },
        { t: "dont", en: "Don't use `<br><br><br>` to create space between blocks. Spacing is CSS's job (`margin`).", ka: "ბლოკებს შორის სივრცისთვის `<br><br><br>` არ გამოიყენო. დაშორება CSS-ის საქმეა (`margin`)." },
        { t: "dont", en: "Don't use a heading just to make text bold or big.", ka: "სათაური მხოლოდ ტექსტის გასამსხვილებლად ან გასადიდებლად არ გამოიყენო." }
      ],
      quiz: [
        { q: { en: "How many `<h1>` elements should a page normally have?", ka: "ჩვეულებრივ რამდენი `<h1>` უნდა ჰქონდეს გვერდს?" }, a: ["0", "1", { en: "As many as you like", ka: "რამდენიც გინდა" }, "6"], c: 1, why: { en: "One `<h1>`, the main topic of the page. It helps SEO and screen readers.", ka: "ერთი `<h1>` — გვერდის მთავარი თემა. ეს SEO-სა და ეკრანის წამკითხველებს ეხმარება." } },
        { q: { en: "You wrote 5 spaces between two words inside `<p>`. What appears?", ka: "`<p>`-ში ორ სიტყვას შორის 5 სფეისი დაწერე. რა გამოჩნდება?" }, a: [{ en: "5 spaces", ka: "5 სფეისი" }, { en: "1 space", ka: "1 სფეისი" }, { en: "No space", ka: "სფეისი არ იქნება" }], c: 1, why: { en: "The browser collapses whitespace into a single space.", ka: "ბრაუზერი ზედმეტ სივრცეს ერთ სფეისად აერთიანებს." } },
        { q: { en: "Your `<h2>` looks too big. What should you do?", ka: "შენი `<h2>` ზედმეტად დიდია. რა უნდა გააკეთო?" }, a: [{ en: "Change it to `<h5>`", ka: "შეცვალო `<h5>`-ით" }, { en: "Keep `<h2>` and change the size with CSS", ka: "დატოვო `<h2>` და ზომა CSS-ით შეცვალო" }, { en: "Use `<p>` with `<b>`", ka: "გამოიყენო `<p>` `<b>`-თან ერთად" }], c: 1, why: { en: "The heading level is about structure; the size is styling.", ka: "სათაურის დონე სტრუქტურას ეხება, ზომა კი — სტილს." } },
        { q: { en: "Which tag breaks a line inside a paragraph?", ka: "რომელი თეგი გადაიტანს ხაზს აბზაცის შიგნით?" }, a: ["<hr>", "<br>", "<lb>", "<p>"], c: 1, why: { en: "`<br>` = line break. `<hr>` draws a horizontal line.", ka: "`<br>` ხაზს გადაიტანს. `<hr>` ჰორიზონტალურ ხაზს ხაზავს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_headings.asp" }]
    },

    /* ---------------------------------------------------- 4 */
    {
      id: "text-formatting",
      title: { en: "Text formatting", ka: "ტექსტის ფორმატირება" },
      from: { en: "Lectures 1–2", ka: "ლექციები 1–2" },
      keywords: "b strong i em mark small sub sup del ins hr pre code span",
      theory: {
        en: [
          "HTML has small **inline** tags that change the meaning or look of a few words inside a paragraph.",
          "`<b>` makes text bold and `<i>` italic, only visually. `<strong>` (important) and `<em>` (emphasis) also look bold and italic, but they carry **meaning**: screen readers stress them. Prefer `<strong>` and `<em>` when the words really are important.",
          "- `<mark>`: highlighted text\n- `<small>`: small print (copyright, notes)\n- `<sub>` and `<sup>`: subscript (H₂O) and superscript (x²)\n- `<del>` and `<ins>`: deleted and inserted text\n- `<code>`: a piece of code; `<pre>`: keeps spaces and new lines exactly as written\n- `<hr>`: a horizontal line that separates topics"
        ],
        ka: [
          "HTML-ს აქვს პატარა **ხაზოვანი** (inline) თეგები, რომლებიც აბზაცის შიგნით რამდენიმე სიტყვის მნიშვნელობას ან იერსახეს ცვლის.",
          "`<b>` ტექსტს ამსხვილებს, `<i>` კი ახრის — მხოლოდ ვიზუალურად. `<strong>` (მნიშვნელოვანი) და `<em>` (ხაზგასმა) ასევე მსხვილი და დახრილი ჩანს, მაგრამ მათ **მნიშვნელობა** აქვს: ეკრანის წამკითხველი მათ ხმით გამოყოფს. თუ სიტყვები მართლა მნიშვნელოვანია, `<strong>` და `<em>` აირჩიე.",
          "- `<mark>`: მონიშნული (ფერით გამოყოფილი) ტექსტი\n- `<small>`: წვრილი შრიფტი (საავტორო უფლება, შენიშვნები)\n- `<sub>` და `<sup>`: ქვედა ინდექსი (H₂O) და ხარისხი (x²)\n- `<del>` და `<ins>`: წაშლილი და დამატებული ტექსტი\n- `<code>`: კოდის ნაწილი; `<pre>`: სფეისებსა და ახალ ხაზებს ზუსტად ისე ინახავს, როგორც დაწერილია\n- `<hr>`: ჰორიზონტალური ხაზი, რომელიც თემებს ერთმანეთისგან ყოფს"
        ]
      },
      code: {
        lang: "html",
        src: `<p><strong>Warning:</strong> the exam is on <em>Monday</em>.</p>
<p>Price: <del>100 ₾</del> <ins>80 ₾</ins></p>
<p>Water is H<sub>2</sub>O and 3<sup>2</sup> = 9.</p>
<p>Use <code>console.log()</code> to print in JS.</p>
<p>Don't forget to <mark>save the file</mark>!</p>
<hr>
<pre>
  Line one
      Line two keeps its spaces
</pre>
<p><small>&copy; 2026 Step Academy</small></p>`
      },
      explain: [
        { l: "1", en: "`<strong>` marks an important word, `<em>` stresses \"Monday\".", ka: "`<strong>` მნიშვნელოვან სიტყვას გამოყოფს, `<em>` კი „ორშაბათს“ უსვამს ხაზს." },
        { l: "2", en: "The old price is crossed out, the new one is underlined.", ka: "ძველი ფასი გადახაზულია, ახალი — ხაზგასმული." },
        { l: "3", en: "`<sub>` puts the 2 below the line, `<sup>` above it.", ka: "`<sub>` 2-ს ხაზის ქვემოთ სვამს, `<sup>` — ზემოთ." },
        { l: "4", en: "`<code>` shows code in a monospace font.", ka: "`<code>` კოდს ერთნაირი სიგანის (monospace) შრიფტით აჩვენებს." },
        { l: "6", en: "`<hr>` is a void element that draws a separator line.", ka: "`<hr>` ცარიელი ელემენტია და გამყოფ ხაზს ხაზავს." },
        { l: "7-10", en: "Inside `<pre>`, spaces and line breaks are kept exactly.", ka: "`<pre>`-ში სფეისები და ხაზების გადატანა ზუსტად ნარჩუნდება." }
      ],
      practice: [
        {
          task: { en: "Write: \"Homework is due **tomorrow**\" where \"tomorrow\" is important.", ka: "დაწერე: „დავალების ჩაბარება **ხვალ** არის“, სადაც „ხვალ“ მნიშვნელოვანია." },
          solution: { lang: "html", src: `<p>დავალების ჩაბარება <strong>ხვალ</strong> არის.</p>` }
        },
        {
          task: { en: "Write the formula E = mc² and the chemical formula CO₂ with the right tags.", ka: "დაწერე ფორმულა E = mc² და ქიმიური ფორმულა CO₂ სწორი თეგებით." },
          solution: { lang: "html", src: `<p>E = mc<sup>2</sup></p>
<p>CO<sub>2</sub></p>` }
        },
        {
          task: { en: "Make a mini \"sale\" card: product name in `<strong>`, old price crossed out, new price, a separator line, and small print with the date the offer ends.", ka: "შექმენი მინი „ფასდაკლების“ ბარათი: პროდუქტის სახელი `<strong>`-ში, გადახაზული ძველი ფასი, ახალი ფასი, გამყოფი ხაზი და წვრილი შრიფტით შეთავაზების დასრულების თარიღი." },
          solution: { lang: "html", src: `<p><strong>Laptop Pro 14</strong></p>
<p><del>2500 ₾</del> <ins>2100 ₾</ins></p>
<hr>
<p><small>Offer ends on 31 December.</small></p>` }
        }
      ],
      tips: [
        { t: "do", en: "Use `<strong>`/`<em>` for meaning, CSS for pure decoration.", ka: "მნიშვნელობისთვის `<strong>`/`<em>` გამოიყენე, მხოლოდ დიზაინისთვის კი CSS." },
        { t: "dont", en: "Don't use `<pre>` for normal text: long lines won't wrap on phones.", ka: "ჩვეულებრივი ტექსტისთვის `<pre>` არ გამოიყენო: ტელეფონზე გრძელი ხაზები არ გადაიტანება." },
        { t: "note", en: "`<u>` exists, but underlined text looks like a link. Avoid it.", ka: "`<u>` არსებობს, მაგრამ ხაზგასმული ტექსტი ბმულს ჰგავს. ჯობია, არ გამოიყენო." }
      ],
      quiz: [
        { q: { en: "Which tag says \"this text is important\" (not only bold)?", ka: "რომელი თეგი ამბობს „ეს ტექსტი მნიშვნელოვანია“ (და არა მხოლოდ მსხვილი)?" }, a: ["<b>", "<strong>", "<big>", "<mark>"], c: 1, why: { en: "`<strong>` adds meaning; `<b>` is only visual.", ka: "`<strong>` მნიშვნელობას ამატებს; `<b>` მხოლოდ ვიზუალურია." } },
        { q: { en: "How do you write x²?", ka: "როგორ დავწეროთ x²?" }, a: ["x<sub>2</sub>", "x<sup>2</sup>", "x<small>2</small>"], c: 1, why: { en: "`<sup>` = superscript (above). `<sub>` = subscript (below).", ka: "`<sup>` = ზედა ინდექსი. `<sub>` = ქვედა ინდექსი." } },
        { q: { en: "Which tag keeps spaces and line breaks exactly as written?", ka: "რომელი თეგი ინახავს სფეისებსა და ხაზებს ზუსტად ისე, როგორც დაწერილია?" }, a: ["<code>", "<pre>", "<p>", "<span>"], c: 1, why: { en: "`<pre>` = preformatted text.", ka: "`<pre>` = წინასწარ დაფორმატებული ტექსტი." } },
        { q: { en: "What does `<hr>` do?", ka: "რას აკეთებს `<hr>`?" }, a: [{ en: "Line break", ka: "ხაზის გადატანას" }, { en: "Horizontal separator line", ka: "ჰორიზონტალურ გამყოფ ხაზს" }, { en: "Highlights text", ka: "ტექსტს მონიშნავს" }], c: 1, why: { en: "hr = horizontal rule.", ka: "hr = horizontal rule (ჰორიზონტალური ხაზი)." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strong" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_formatting.asp" }]
    },

    /* ---------------------------------------------------- 5 */
    {
      id: "links",
      title: { en: "Links", ka: "ბმულები" },
      from: { en: "Lecture 2", ka: "ლექცია 2" },
      keywords: "a href target _blank anchor mailto tel relative absolute ბმული",
      theory: {
        en: [
          "Links are what connect web pages to each other. We create a link with the `<a>` tag (\"a\" stands for *anchor*). Its most important attribute is `href`: it holds the address the user goes to when they click.",
          "A link can be **absolute** (a full address like `https://…`) or **relative** (a file on the same site, like `about.html` or `pages/contact.html`).",
          "A link can also jump to a part of the same page: give an element an `id`, then point to it with `#`, e.g. `href=\"#contact\"`.",
          "`target=\"_blank\"` opens the link in a new tab. `mailto:` opens the email app and `tel:` dials a phone number on mobile."
        ],
        ka: [
          "ბმული (link) არის ის, რაც ვებ-გვერდებს ერთმანეთთან აკავშირებს. HTML-ში ბმულს `<a>` თეგით ვქმნით („a“ ნიშნავს *anchor*-ს — „ღუზას“). მისი ყველაზე მნიშვნელოვანი ატრიბუტია `href` — მასში ვწერთ მისამართს, სადაც მომხმარებელი დაჭერისას გადავა.",
          "ბმული შეიძლება იყოს **აბსოლუტური** (სრული მისამართი, მაგ. `https://…`) ან **ფარდობითი** (relative) — ფაილი იმავე საიტზე, მაგ. `about.html` ან `pages/contact.html`.",
          "ბმულით შეგვიძლია იმავე გვერდის კონკრეტულ ნაწილზეც გადავიდეთ: ელემენტს ვაძლევთ `id`-ს და მივმართავთ `#` სიმბოლოთი, მაგ. `href=\"#contact\"`.",
          "`target=\"_blank\"` ბმულს ახალ ჩანართში ხსნის. `mailto:` ელ-ფოსტის პროგრამას ხსნის, `tel:` კი მობილურზე ნომერს კრეფს."
        ]
      },
      code: {
        lang: "html",
        src: `<nav>
  <a href="https://developer.mozilla.org">MDN Web Docs</a>
  <a href="about.html">About us</a>
  <a href="https://www.w3schools.com" target="_blank" rel="noopener noreferrer">W3Schools</a>
  <a href="#contact">Go to contact</a>
  <a href="mailto:teacher@example.com">Email the teacher</a>
  <a href="tel:+995555123456">Call us</a>
</nav>

<h2 id="contact">Contact</h2>`
      },
      explain: [
        { l: "2", en: "An absolute link: the full address means \"go to another website\".", ka: "აბსოლუტური ბმული: სრული მისამართი ნიშნავს „გადადი სხვა საიტზე“." },
        { l: "3", en: "A relative link: the browser looks for `about.html` in the same folder as this page.", ka: "ფარდობითი ბმული: ბრაუზერი `about.html`-ს იმავე საქაღალდეში ეძებს, სადაც ეს გვერდია." },
        { l: "4", en: "`target=\"_blank\"` opens a new tab. `rel=\"noopener noreferrer\"` is a safety habit: the new tab can't control our page.", ka: "`target=\"_blank\"` ახალ ჩანართს ხსნის. `rel=\"noopener noreferrer\"` უსაფრთხოების ჩვევაა: ახალი ჩანართი ჩვენს გვერდს ვერ მართავს." },
        { l: "5", en: "`#contact` doesn't load a new page; it scrolls to the element with `id=\"contact\"` (line 10).", ka: "`#contact` ახალ გვერდს არ ტვირთავს; ის გადაგიყვანს ელემენტზე, რომლის `id` არის `contact` (მე-10 ხაზი)." },
        { l: "6-7", en: "`mailto:` opens an email to that address; `tel:` starts a phone call on mobile.", ka: "`mailto:` ამ მისამართზე წერილს ხსნის; `tel:` მობილურზე ზარს იწყებს." }
      ],
      practice: [
        {
          task: { en: "Make a link with the text \"Search\" that opens Google.", ka: "შექმენი ბმული ტექსტით „ძებნა“, რომელიც Google-ს ხსნის." },
          solution: { lang: "html", src: `<a href="https://www.google.com">ძებნა</a>` }
        },
        {
          task: { en: "Build a menu of three links: `index.html`, `about.html`, `contact.html`.", ka: "ააწყე მენიუ სამი ბმულით: `index.html`, `about.html`, `contact.html`." },
          solution: { lang: "html", src: `<nav>
  <a href="index.html">მთავარი</a>
  <a href="about.html">ჩვენ შესახებ</a>
  <a href="contact.html">კონტაქტი</a>
</nav>` }
        },
        {
          task: { en: "Make a long page with three sections and a table of contents at the top that jumps to each one. Add one external link that opens safely in a new tab.", ka: "შექმენი გრძელი გვერდი სამი სექციით და თავში სარჩევით, რომელიც თითოეულზე გადაგიყვანს. დაამატე ერთი გარე ბმული, რომელიც ახალ ჩანართში უსაფრთხოდ იხსნება." },
          solution: { lang: "html", src: `<ul>
  <li><a href="#html">HTML</a></li>
  <li><a href="#css">CSS</a></li>
  <li><a href="#js">JavaScript</a></li>
</ul>

<h2 id="html">HTML</h2>
<p>...</p>
<h2 id="css">CSS</h2>
<p>...</p>
<h2 id="js">JavaScript</h2>
<p>Learn more on <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN</a>.</p>` }
        }
      ],
      tips: [
        { t: "do", en: "Write link text that says where it goes (\"Download the syllabus\"), not \"click here\". Screen readers often read links out of context.", ka: "ბმულის ტექსტმა უნდა თქვას, სად მიდის („სილაბუსის ჩამოტვირთვა“), და არა „დააჭირე აქ“. ეკრანის წამკითხველები ბმულებს ხშირად კონტექსტის გარეშე კითხულობენ." },
        { t: "do", en: "Add `rel=\"noopener noreferrer\"` whenever you use `target=\"_blank\"`.", ka: "როცა `target=\"_blank\"`-ს იყენებ, ყოველთვის დაამატე `rel=\"noopener noreferrer\"`." },
        { t: "dont", en: "Forgetting `https://`: `href=\"google.com\"` becomes a relative link and breaks.", ka: "`https://`-ის დავიწყება: `href=\"google.com\"` ფარდობით ბმულად იქცევა და არ იმუშავებს." },
        { t: "note", en: "`href` says *where*; the text between the tags says *what the user sees*.", ka: "`href` ამბობს, *სად* მიდის ბმული; ტექსტი თეგებს შორის კი — *რას ხედავს* მომხმარებელი." }
      ],
      quiz: [
        { q: { en: "Which attribute holds a link's address?", ka: "რომელი ატრიბუტი ინახავს ბმულის მისამართს?" }, a: ["src", "href", "link", "url"], c: 1, why: { en: "`src` is for images and scripts; `href` is for links.", ka: "`src` სურათებისა და სკრიპტებისთვისაა; `href` — ბმულებისთვის." } },
        { q: { en: "What does `target=\"_blank\"` do?", ka: "რას აკეთებს `target=\"_blank\"`?" }, a: [{ en: "Opens the link in a new tab", ka: "ბმულს ახალ ჩანართში ხსნის" }, { en: "Makes the link empty", ka: "ბმულს ცარიელს ხდის" }, { en: "Downloads the page", ka: "გვერდს ჩამოტვირთავს" }], c: 0, why: { en: "`_blank` means a new, blank browsing context, i.e. a new tab.", ka: "`_blank` ნიშნავს ახალ, ცარიელ ჩანართს." } },
        { q: { en: "`<a href=\"#faq\">` takes you to…", ka: "`<a href=\"#faq\">` გადაგიყვანს…" }, a: [{ en: "a page called faq.html", ka: "გვერდზე faq.html" }, { en: "the element with `id=\"faq\"` on the same page", ka: "იმავე გვერდზე ელემენტზე, რომლის `id=\"faq\"`" }, { en: "the element with `class=\"faq\"`", ka: "ელემენტზე, რომლის `class=\"faq\"`" }], c: 1, why: { en: "`#` + id points to an element on the current page.", ka: "`#` + id მიმდინარე გვერდის ელემენტზე მიუთითებს." } },
        { q: { en: "Is `about.html` an absolute or a relative link?", ka: "`about.html` აბსოლუტური ბმულია თუ ფარდობითი?" }, a: [{ en: "Absolute", ka: "აბსოლუტური" }, { en: "Relative", ka: "ფარდობითი" }], c: 1, why: { en: "It has no domain, so the browser looks in the current folder.", ka: "მას დომენი არ აქვს, ამიტომ ბრაუზერი მიმდინარე საქაღალდეში ეძებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_links.asp" }]
    },

    /* ---------------------------------------------------- 6 */
    {
      id: "images",
      title: { en: "Images", ka: "სურათები" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },
      keywords: "img src alt width height figure figcaption path lazy webp ფოტო",
      theory: {
        en: [
          "`<img>` shows an image. It is a void element and needs two attributes: `src` (where the image file is) and `alt` (a text description).",
          "`alt` is shown if the image fails to load, is read aloud by screen readers, and helps Google understand the image. Describe what's in the picture. For purely decorative images use an empty `alt=\"\"`.",
          "Paths work like links: `cat.jpg` (same folder), `images/cat.jpg` (inside the images folder), `../cat.jpg` (one folder up), or a full URL.",
          "`width` and `height` reserve space so the page doesn't jump while loading. `loading=\"lazy\"` loads an image only when the user scrolls near it. To add a caption, wrap the image in `<figure>` with a `<figcaption>`."
        ],
        ka: [
          "`<img>` სურათს აჩვენებს. ის ცარიელი ელემენტია და ორი ატრიბუტი სჭირდება: `src` (სად არის სურათის ფაილი) და `alt` (ტექსტური აღწერა).",
          "`alt` ჩანს, თუ სურათი ვერ ჩაიტვირთა, მას ეკრანის წამკითხველი ხმამაღლა კითხულობს და Google-საც ეხმარება სურათის გაგებაში. აღწერე, რა არის სურათზე. მხოლოდ დეკორატიული სურათისთვის ცარიელი `alt=\"\"` დაწერე.",
          "მისამართები ბმულებივით მუშაობს: `cat.jpg` (იმავე საქაღალდეში), `images/cat.jpg` (images საქაღალდეში), `../cat.jpg` (ერთი საქაღალდით ზემოთ) ან სრული URL.",
          "`width` და `height` სურათს ადგილს წინასწარ უტოვებს, რომ ჩატვირთვისას გვერდი არ „ახტეს“. `loading=\"lazy\"` სურათს მხოლოდ მაშინ ტვირთავს, როცა მომხმარებელი მასთან ახლოს ჩამოვა. წარწერისთვის სურათი `<figure>`-ში ჩასვი და დაუმატე `<figcaption>`."
        ]
      },
      code: {
        lang: "html",
        src: `<img src="images/tbilisi.jpg" alt="Old Tbilisi at sunset" width="600" height="400">

<img src="https://picsum.photos/300/200" alt="Random landscape" loading="lazy">

<figure>
  <img src="images/khachapuri.webp" alt="Adjarian khachapuri with egg" width="400" height="300">
  <figcaption>Adjaruli khachapuri from Batumi</figcaption>
</figure>

<img src="images/divider.png" alt="">`
      },
      explain: [
        { l: "1", en: "A relative path to a file in the `images` folder, with a clear description and a fixed size.", ka: "ფარდობითი მისამართი `images` საქაღალდის ფაილზე, მკაფიო აღწერით და ფიქსირებული ზომით." },
        { l: "3", en: "An image from the internet (absolute URL) that loads lazily.", ka: "სურათი ინტერნეტიდან (აბსოლუტური URL), რომელიც „ზარმაცად“ (lazy) იტვირთება." },
        { l: "5-8", en: "`<figure>` groups an image with its caption `<figcaption>`.", ka: "`<figure>` აერთიანებს სურათს და მის წარწერას `<figcaption>`." },
        { l: "10", en: "A decorative image: empty `alt` tells screen readers to skip it.", ka: "დეკორატიული სურათი: ცარიელი `alt` ეკრანის წამკითხველს ეუბნება, რომ გამოტოვოს." }
      ],
      practice: [
        {
          task: { en: "Show an image from `https://picsum.photos/400/250` with a good `alt`.", ka: "გამოიტანე სურათი `https://picsum.photos/400/250`-დან კარგი `alt`-ით." },
          solution: { lang: "html", src: `<img src="https://picsum.photos/400/250" alt="Random nature photo">` }
        },
        {
          task: { en: "Your page is `pages/gallery.html` and the photo is `images/dog.jpg` (both folders are next to each other). Write the correct `src`.", ka: "შენი გვერდია `pages/gallery.html`, ფოტო კი — `images/dog.jpg` (ორივე საქაღალდე ერთმანეთის გვერდითაა). დაწერე სწორი `src`." },
          solution: { lang: "html", src: `<img src="../images/dog.jpg" alt="A brown dog playing">` },
          note: { en: "`../` goes up from `pages` to the main folder, then into `images`.", ka: "`../` `pages`-დან მთავარ საქაღალდეში ადის, შემდეგ კი `images`-ში შედის." }
        },
        {
          task: { en: "Make a clickable image: a logo that links to `index.html`, wrapped in a figure with a caption.", ka: "შექმენი დასაჭერი სურათი: ლოგო, რომელიც `index.html`-ზე გადადის, figure-ში წარწერით." },
          solution: { lang: "html", src: `<figure>
  <a href="index.html">
    <img src="images/logo.png" alt="Go to home page" width="120" height="40">
  </a>
  <figcaption>Our logo</figcaption>
</figure>` },
          note: { en: "When an image is a link, its `alt` should describe where the link goes.", ka: "როცა სურათი ბმულია, მისმა `alt`-მა უნდა აღწეროს, სად მიდის ბმული." }
        }
      ],
      tips: [
        { t: "do", en: "Always write `alt`. It's required for accessibility and SEO.", ka: "ყოველთვის დაწერე `alt`. ის აუცილებელია ხელმისაწვდომობისა და SEO-სთვის." },
        { t: "do", en: "Use modern formats: `.webp` for photos, `.svg` for logos and icons.", ka: "გამოიყენე თანამედროვე ფორმატები: `.webp` ფოტოებისთვის, `.svg` ლოგოებისა და იკონებისთვის." },
        { t: "dont", en: "Spaces or Georgian letters in file names often cause broken images. Use `my-photo.jpg`, not `ჩემი ფოტო.jpg`.", ka: "ფაილის სახელში სფეისი ან ქართული ასოები ხშირად სურათს „ტეხავს“. გამოიყენე `my-photo.jpg` და არა `ჩემი ფოტო.jpg`." },
        { t: "note", en: "File names are case-sensitive on servers: `Cat.JPG` ≠ `cat.jpg`.", ka: "სერვერზე ფაილის სახელში დიდ და პატარა ასოებს მნიშვნელობა აქვს: `Cat.JPG` ≠ `cat.jpg`." }
      ],
      quiz: [
        { q: { en: "Which attribute says where the image file is?", ka: "რომელი ატრიბუტი მიუთითებს სურათის ფაილის ადგილს?" }, a: ["href", "src", "alt", "link"], c: 1, why: { en: "`src` = source of the image.", ka: "`src` = სურათის წყარო." } },
        { q: { en: "When is `alt` text shown or used?", ka: "როდის ჩანს ან გამოიყენება `alt` ტექსტი?" }, a: [{ en: "Only when you hover", ka: "მხოლოდ მაუსის მიტანისას" }, { en: "When the image fails to load and by screen readers", ka: "როცა სურათი ვერ ჩაიტვირთა და ეკრანის წამკითხველების მიერ" }, { en: "Never", ka: "არასდროს" }], c: 1, why: { en: "`alt` is the text alternative of the image.", ka: "`alt` სურათის ტექსტური ალტერნატივაა." } },
        { q: { en: "What does `../` mean in a path?", ka: "რას ნიშნავს `../` მისამართში?" }, a: [{ en: "The same folder", ka: "იმავე საქაღალდეს" }, { en: "One folder up", ka: "ერთი საქაღალდით ზემოთ" }, { en: "The root of the internet", ka: "ინტერნეტის ფესვს" }], c: 1, why: { en: "`..` is the parent folder.", ka: "`..` მშობელი საქაღალდეა." } },
        { q: { en: "Which pair adds a caption to an image?", ka: "რომელი წყვილი ამატებს სურათს წარწერას?" }, a: ["<div> + <p>", "<figure> + <figcaption>", "<img> + <title>"], c: 1, why: { en: "`<figure>` with `<figcaption>` is the semantic way.", ka: "`<figure>` და `<figcaption>` ამის სემანტიკური გზაა." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_images.asp" }]
    },

    /* ---------------------------------------------------- 7 */
    {
      id: "lists",
      title: { en: "Lists", ka: "სიები" },
      from: { en: "Lecture 2", ka: "ლექცია 2" },
      keywords: "ul ol li dl dt dd nested list type start reversed სია",
      theory: {
        en: [
          "HTML has three kinds of lists. `<ul>` is an **unordered** list (bullets) for items where order doesn't matter. `<ol>` is an **ordered** list (numbers) for steps or rankings. Every item inside either list is an `<li>`.",
          "`<ol>` has useful attributes: `type=\"A\"` or `type=\"i\"` (letters or Roman numerals), `start=\"5\"` (start from 5) and `reversed` (count down).",
          "Lists can be **nested**: put a new `<ul>` or `<ol>` *inside* an `<li>`.",
          "A **description list** `<dl>` holds terms `<dt>` and their descriptions `<dd>`, like a small dictionary.",
          "Navigation menus are usually built as a `<ul>` of links."
        ],
        ka: [
          "HTML-ში სამი სახის სია გვაქვს. `<ul>` **დაულაგებელი** (unordered) სიაა (წერტილებით) ისეთი ელემენტებისთვის, რომელთა თანმიმდევრობას მნიშვნელობა არ აქვს. `<ol>` **დალაგებული** (ordered) სიაა (ნომრებით) ნაბიჯებისთვის ან რეიტინგისთვის. ორივე სიაში თითოეული ელემენტი `<li>`-ია.",
          "`<ol>`-ს სასარგებლო ატრიბუტები აქვს: `type=\"A\"` ან `type=\"i\"` (ასოები ან რომაული ციფრები), `start=\"5\"` (დაიწყოს 5-დან) და `reversed` (უკუღმა თვლა).",
          "სიები შეიძლება **ჩაიდგას**: ახალი `<ul>` ან `<ol>` ჩასვი `<li>`-ის *შიგნით*.",
          "**აღწერითი სია** `<dl>` შეიცავს ტერმინებს `<dt>` და მათ აღწერებს `<dd>` — როგორც პატარა ლექსიკონი.",
          "ნავიგაციის მენიუს ჩვეულებრივ ბმულების `<ul>` სიით ვაწყობთ."
        ]
      },
      code: {
        lang: "html",
        src: `<h3>Shopping list</h3>
<ul>
  <li>Bread</li>
  <li>Cheese
    <ul>
      <li>Sulguni</li>
      <li>Imeruli</li>
    </ul>
  </li>
</ul>

<h3>How to make tea</h3>
<ol>
  <li>Boil water</li>
  <li>Add tea leaves</li>
  <li>Wait 3 minutes</li>
</ol>

<ol type="A" start="3"><li>Third (C)</li></ol>

<dl>
  <dt>HTML</dt>
  <dd>The structure of a page</dd>
</dl>`
      },
      explain: [
        { l: "2-10", en: "An unordered list. \"Cheese\" contains its own nested list.", ka: "დაულაგებელი სია. „ყველი“ საკუთარ ჩადგმულ სიას შეიცავს." },
        { l: "5-8", en: "The nested `<ul>` is *inside* the `<li>`, before its closing tag.", ka: "ჩადგმული `<ul>` `<li>`-ის *შიგნითაა*, მის დამხურავ თეგამდე." },
        { l: "13-17", en: "An ordered list: the browser numbers the steps 1, 2, 3 automatically.", ka: "დალაგებული სია: ბრაუზერი ნაბიჯებს 1, 2, 3 თავად ნომრავს." },
        { l: "19", en: "Letters instead of numbers, starting at the 3rd letter (C).", ka: "ციფრების ნაცვლად ასოები, მესამე ასოდან (C) დაწყებით." },
        { l: "21-24", en: "A description list: a term and its explanation.", ka: "აღწერითი სია: ტერმინი და მისი ახსნა." }
      ],
      practice: [
        {
          task: { en: "Make a bulleted list of 4 programming languages.", ka: "შექმენი 4 პროგრამირების ენის წერტილებიანი სია." },
          solution: { lang: "html", src: `<ul>
  <li>JavaScript</li>
  <li>C#</li>
  <li>Python</li>
  <li>SQL</li>
</ul>` }
        },
        {
          task: { en: "Write your top-3 films as a numbered list that counts down (3, 2, 1).", ka: "დაწერე შენი ტოპ-3 ფილმი დანომრილ სიად, რომელიც უკუღმა ითვლის (3, 2, 1)." },
          solution: { lang: "html", src: `<ol reversed>
  <li>Interstellar</li>
  <li>Inception</li>
  <li>The Matrix</li>
</ol>` }
        },
        {
          task: { en: "Build the course plan: an ordered list of subjects (HTML, CSS, JS), each with a nested bulleted list of two topics.", ka: "ააწყე კურსის გეგმა: საგნების დალაგებული სია (HTML, CSS, JS), თითოეულს ჩადგმული წერტილებიანი სია ორი თემით." },
          solution: { lang: "html", src: `<ol>
  <li>HTML
    <ul><li>Links</li><li>Forms</li></ul>
  </li>
  <li>CSS
    <ul><li>Flexbox</li><li>Grid</li></ul>
  </li>
  <li>JavaScript
    <ul><li>Functions</li><li>DOM</li></ul>
  </li>
</ol>` }
        }
      ],
      tips: [
        { t: "do", en: "Use `<ol>` when order matters (steps, rankings), `<ul>` when it doesn't.", ka: "`<ol>` გამოიყენე, როცა თანმიმდევრობას მნიშვნელობა აქვს (ნაბიჯები, რეიტინგი), `<ul>` — როცა არა." },
        { t: "dont", en: "Only `<li>` may be a direct child of `<ul>`/`<ol>`. Don't put `<p>` or `<ul>` directly inside `<ul>`.", ka: "`<ul>`/`<ol>`-ის პირდაპირი შვილი მხოლოდ `<li>` შეიძლება იყოს. `<p>` ან `<ul>` პირდაპირ `<ul>`-ში არ ჩასვა." },
        { t: "note", en: "Remove the bullets with CSS: `list-style: none;` (useful for menus).", ka: "წერტილებს CSS-ით მოაშორებ: `list-style: none;` (მენიუებისთვის გამოსადეგია)." }
      ],
      quiz: [
        { q: { en: "Which tag creates a numbered list?", ka: "რომელი თეგი ქმნის დანომრილ სიას?" }, a: ["<ul>", "<ol>", "<li>", "<dl>"], c: 1, why: { en: "o = ordered.", ka: "o = ordered (დალაგებული)." } },
        { q: { en: "Where do you put a nested list?", ka: "სად ჩავსვათ ჩადგმული სია?" }, a: [{ en: "Inside an `<li>`", ka: "`<li>`-ის შიგნით" }, { en: "Directly inside `<ul>`, between two `<li>`", ka: "პირდაპირ `<ul>`-ში, ორ `<li>`-ს შორის" }, { en: "After `</ul>`", ka: "`</ul>`-ის შემდეგ" }], c: 0, why: { en: "A sub-list belongs to one item, so it lives in that `<li>`.", ka: "ქვესია ერთ ელემენტს ეკუთვნის, ამიტომ იმ `<li>`-შია." } },
        { q: { en: "Which attribute makes an `<ol>` count from 10?", ka: "რომელი ატრიბუტი აიძულებს `<ol>`-ს 10-დან დათვლას?" }, a: ["type=\"10\"", "start=\"10\"", "from=\"10\"", "value"], c: 1, why: { en: "`start` sets the first number.", ka: "`start` პირველ რიცხვს ადგენს." } },
        { q: { en: "In a description list, what is `<dt>`?", ka: "აღწერით სიაში რა არის `<dt>`?" }, a: [{ en: "The term", ka: "ტერმინი" }, { en: "The description", ka: "აღწერა" }, { en: "The list itself", ka: "თავად სია" }], c: 0, why: { en: "`<dt>` = term, `<dd>` = description, `<dl>` = the list.", ka: "`<dt>` = ტერმინი, `<dd>` = აღწერა, `<dl>` = სია." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_lists.asp" }]
    },

    /* ---------------------------------------------------- 8 */
    {
      id: "tables",
      title: { en: "Tables", ka: "ცხრილები" },
      from: { en: "Lecture 3", ka: "ლექცია 3" },
      keywords: "table thead tbody tfoot tr th td colspan rowspan caption border-collapse ცხრილი",
      theory: {
        en: [
          "Tables show data in rows and columns, like a schedule or a grade sheet. `<table>` wraps the whole table.",
          "- `<thead>`: the \"head\" of the table, where the column titles are\n- `<tbody>`: the \"body\", the main data\n- `<tr>`: one table row (inside thead or tbody)\n- `<th>`: a header cell (bold and centered by default)\n- `<td>`: a normal data cell",
          "A cell can stretch across columns with `colspan=\"2\"` or across rows with `rowspan=\"2\"`. `<caption>` gives the table a title.",
          "Without CSS a table has no borders. In class we used `border`, and `border-collapse: collapse` to merge the double borders into single lines."
        ],
        ka: [
          "ცხრილი მონაცემებს რიგებად და სვეტებად აჩვენებს, მაგალითად ცხრილს ან ნიშნების უწყისს. `<table>` მთლიან ცხრილს მოიცავს.",
          "- `<thead>`: ცხრილის „თავი“, სადაც სვეტების სათაურებია\n- `<tbody>`: ცხრილის „სხეული“, ძირითადი მონაცემები\n- `<tr>`: ცხრილის ერთი სტრიქონი (thead-ში ან tbody-ში)\n- `<th>`: სათაურის უჯრა (ნაგულისხმევად მსხვილი და ცენტრში)\n- `<td>`: ჩვეულებრივი უჯრა",
          "უჯრა შეიძლება რამდენიმე სვეტზე გაიჭიმოს `colspan=\"2\"`-ით ან რამდენიმე რიგზე `rowspan=\"2\"`-ით. `<caption>` ცხრილს სათაურს აძლევს.",
          "CSS-ის გარეშე ცხრილს ჩარჩო არ აქვს. კლასში ვიყენებდით `border`-ს და `border-collapse: collapse`-ს, რომ ორმაგი ჩარჩოები ერთ ხაზად გაერთიანებულიყო."
        ]
      },
      code: {
        lang: "html",
        src: `<table>
  <caption>Group 12 grades</caption>
  <thead>
    <tr>
      <th>Student</th>
      <th>HTML</th>
      <th>CSS</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Nino</td>
      <td>95</td>
      <td>88</td>
    </tr>
    <tr>
      <td>Giorgi</td>
      <td colspan="2">Absent</td>
    </tr>
  </tbody>
</table>

<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #ccc; padding: 8px 12px; }
</style>`
      },
      explain: [
        { l: "2", en: "The table's title.", ka: "ცხრილის სათაური." },
        { l: "3-9", en: "The head: one row `<tr>` with three header cells `<th>`.", ka: "თავი: ერთი სტრიქონი `<tr>` სამი სათაურის უჯრით `<th>`." },
        { l: "11-15", en: "A data row: one `<td>` per column.", ka: "მონაცემების სტრიქონი: თითო `<td>` თითო სვეტზე." },
        { l: "18", en: "`colspan=\"2\"` makes one cell cover both the HTML and CSS columns.", ka: "`colspan=\"2\"` ერთ უჯრას HTML-ისა და CSS-ის ორივე სვეტზე გაჭიმავს." },
        { l: "24-25", en: "Merge the borders and add space inside the cells.", ka: "ჩარჩოებს აერთიანებს და უჯრებში შიდა სივრცეს ამატებს." }
      ],
      practice: [
        {
          task: { en: "Make a 2-column table (Day, Subject) with 3 rows of your weekly schedule.", ka: "შექმენი 2-სვეტიანი ცხრილი (დღე, საგანი) შენი კვირის განრიგის 3 სტრიქონით." },
          solution: { lang: "html", src: `<table>
  <thead>
    <tr><th>დღე</th><th>საგანი</th></tr>
  </thead>
  <tbody>
    <tr><td>ორშაბათი</td><td>HTML</td></tr>
    <tr><td>ოთხშაბათი</td><td>CSS</td></tr>
    <tr><td>პარასკევი</td><td>JavaScript</td></tr>
  </tbody>
</table>` }
        },
        {
          task: { en: "Add borders and padding to your table with CSS, without double borders.", ka: "დაამატე ცხრილს ჩარჩოები და შიდა სივრცე CSS-ით, ორმაგი ჩარჩოების გარეშე." },
          solution: { lang: "css", src: `table { border-collapse: collapse; }
th, td {
  border: 1px solid #999;
  padding: 6px 10px;
}
th { background-color: #f2f2f2; }` }
        },
        {
          task: { en: "Build a price table where \"Fruits\" is a cell that spans two rows (Apple, Pear) on the left.", ka: "ააწყე ფასების ცხრილი, სადაც „ხილი“ მარცხნივ ორ სტრიქონზე გაჭიმული უჯრაა (ვაშლი, მსხალი)." },
          solution: { lang: "html", src: `<table>
  <tr>
    <th rowspan="2">ხილი</th>
    <td>ვაშლი</td><td>2 ₾</td>
  </tr>
  <tr>
    <td>მსხალი</td><td>3 ₾</td>
  </tr>
</table>` },
          note: { en: "The second row has one cell fewer, because the `rowspan` cell already fills that spot.", ka: "მეორე სტრიქონს ერთი უჯრით ნაკლები აქვს, რადგან ის ადგილი `rowspan`-იან უჯრას უკვე უკავია." }
        }
      ],
      tips: [
        { t: "do", en: "Use `<th>` for headers: screen readers then announce which column a value belongs to.", ka: "სათაურებისთვის `<th>` გამოიყენე: ასე ეკრანის წამკითხველი იტყვის, რომელ სვეტს ეკუთვნის მნიშვნელობა." },
        { t: "dont", en: "Don't use tables for page layout. That's what Flexbox and Grid are for.", ka: "ცხრილი გვერდის განლაგებისთვის არ გამოიყენო. ამისთვის Flexbox და Grid არსებობს." },
        { t: "note", en: "Count your cells: every row must add up to the same number of columns (counting colspans).", ka: "დათვალე უჯრები: ყოველი სტრიქონი ერთსა და იმავე სვეტების რაოდენობას უნდა იძლეოდეს (colspan-ების ჩათვლით)." }
      ],
      quiz: [
        { q: { en: "Which tag creates a table row?", ka: "რომელი თეგი ქმნის ცხრილის სტრიქონს?" }, a: ["<td>", "<tr>", "<th>", "<row>"], c: 1, why: { en: "tr = table row.", ka: "tr = table row (ცხრილის სტრიქონი)." } },
        { q: { en: "What's the difference between `<th>` and `<td>`?", ka: "რა განსხვავებაა `<th>`-სა და `<td>`-ს შორის?" }, a: [{ en: "`<th>` is a header cell, `<td>` a data cell", ka: "`<th>` სათაურის უჯრაა, `<td>` — მონაცემის" }, { en: "No difference", ka: "განსხვავება არ არის" }, { en: "`<td>` is bold", ka: "`<td>` მსხვილია" }], c: 0, why: { en: "th = table header, td = table data.", ka: "th = table header, td = table data." } },
        { q: { en: "A cell should cover 3 columns. Which attribute?", ka: "უჯრამ 3 სვეტი უნდა დაიკავოს. რომელი ატრიბუტი?" }, a: ["rowspan=\"3\"", "colspan=\"3\"", "span=\"3\"", "width=\"3\""], c: 1, why: { en: "`colspan` stretches across columns, `rowspan` across rows.", ka: "`colspan` სვეტებზე იჭიმება, `rowspan` — სტრიქონებზე." } },
        { q: { en: "Which CSS property merges double borders?", ka: "რომელი CSS თვისება აერთიანებს ორმაგ ჩარჩოებს?" }, a: ["border-merge", "border-collapse: collapse", "border: none", "border-radius"], c: 1, why: { en: "`border-collapse: collapse` turns two touching borders into one.", ka: "`border-collapse: collapse` ორ მოსაზღვრე ჩარჩოს ერთად აქცევს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_tables.asp" }]
    },

    /* ---------------------------------------------------- 9 */
    {
      id: "div-span",
      title: { en: "div, span, block vs inline", ka: "div, span, ბლოკური და ხაზოვანი" },
      from: { en: "Lecture 4", ka: "ლექცია 4" },
      keywords: "div span block inline container group ბლოკი",
      theory: {
        en: [
          "Every element is either **block** or **inline** by default. A block element (`<div>`, `<p>`, `<h1>`, `<ul>`, `<table>`) starts on a new line and takes the full width. An inline element (`<span>`, `<a>`, `<b>`, `<img>`) stays in the line of text and takes only the space it needs.",
          "`<div>` is a general-purpose **block container**. It means nothing by itself; we use it to group elements so we can style or position them together (cards, columns, wrappers).",
          "`<span>` is a general-purpose **inline container**. We use it to style a single word or phrase inside a sentence.",
          "A block element can contain inline elements, but an inline element should not contain a block one (no `<div>` inside `<span>`)."
        ],
        ka: [
          "ყველა ელემენტი ნაგულისხმევად ან **ბლოკურია** (block), ან **ხაზოვანი** (inline). ბლოკური ელემენტი (`<div>`, `<p>`, `<h1>`, `<ul>`, `<table>`) ახალ ხაზზე იწყება და მთელ სიგანეს იკავებს. ხაზოვანი ელემენტი (`<span>`, `<a>`, `<b>`, `<img>`) ტექსტის ხაზში რჩება და მხოლოდ საჭირო ადგილს იკავებს.",
          "`<div>` საერთო დანიშნულების **ბლოკური კონტეინერია**. თავისთავად არაფერს ნიშნავს; მას ელემენტების დასაჯგუფებლად ვიყენებთ, რომ ერთად გავასტილოთ ან განვალაგოთ (ბარათები, სვეტები, შესაფუთი ბლოკები).",
          "`<span>` საერთო დანიშნულების **ხაზოვანი კონტეინერია**. მას წინადადების შიგნით ერთი სიტყვის ან ფრაზის გასასტილად ვიყენებთ.",
          "ბლოკური ელემენტი შეიძლება ხაზოვანს შეიცავდეს, მაგრამ ხაზოვანმა ბლოკური არ უნდა შეიცავდეს (`<span>`-ში `<div>` არ ჩასვა)."
        ]
      },
      code: {
        lang: "html",
        src: `<div class="card">
  <h3>Course: Front-end</h3>
  <p>Price: <span class="price">450 ₾</span> per month</p>
  <a href="#">Enroll</a> <a href="#">Details</a>
</div>

<div class="card">
  <h3>Course: Back-end</h3>
  <p>Price: <span class="price">500 ₾</span> per month</p>
</div>

<style>
  .card { border: 1px solid #ddd; padding: 16px; margin-bottom: 12px; }
  .price { color: #4f46e5; font-weight: bold; }
</style>`
      },
      explain: [
        { l: "1-5", en: "A `<div>` groups a heading, a paragraph and links into one \"card\".", ka: "`<div>` სათაურს, აბზაცს და ბმულებს ერთ „ბარათად“ აჯგუფებს." },
        { l: "3", en: "`<span>` wraps only the price so we can color it; the sentence stays on one line.", ka: "`<span>` მხოლოდ ფასს მოიცავს, რომ გავაფერადოთ; წინადადება ერთ ხაზზე რჩება." },
        { l: "4", en: "Two links (inline) sit next to each other on the same line.", ka: "ორი ბმული (ხაზოვანი) ერთ ხაზზე, ერთმანეთის გვერდით დგას." },
        { l: "7-10", en: "A second card. Block elements stack on top of each other.", ka: "მეორე ბარათი. ბლოკური ელემენტები ერთმანეთის ქვეშ ლაგდება." },
        { l: "13-14", en: "The same class styles both cards and both prices at once.", ka: "ერთი და იგივე კლასი ორივე ბარათს და ორივე ფასს ერთდროულად ასტილავს." }
      ],
      practice: [
        {
          task: { en: "Write a sentence where only the word \"free\" is red, using `<span>`.", ka: "დაწერე წინადადება, სადაც მხოლოდ სიტყვა „უფასო“ არის წითელი, `<span>`-ით." },
          solution: { lang: "html", src: `<p>პირველი გაკვეთილი <span style="color: red;">უფასოა</span>!</p>` }
        },
        {
          task: { en: "Group a profile photo, a name and a short bio into one `<div class=\"profile\">`.", ka: "დააჯგუფე პროფილის ფოტო, სახელი და მოკლე ბიოგრაფია ერთ `<div class=\"profile\">`-ში." },
          solution: { lang: "html", src: `<div class="profile">
  <img src="me.jpg" alt="My photo" width="80" height="80">
  <h3>Luka</h3>
  <p>Front-end student.</p>
</div>` }
        },
        {
          task: { en: "Predict, then check: how many lines will this take? `<span>A</span><span>B</span><div>C</div><span>D</span>`", ka: "ჯერ გამოიცანი, შემდეგ შეამოწმე: რამდენ ხაზს დაიკავებს? `<span>A</span><span>B</span><div>C</div><span>D</span>`" },
          note: { en: "3 lines: \"AB\" (inline, together), \"C\" (a block always gets its own line), \"D\".", ka: "3 ხაზს: „AB“ (ხაზოვანი, ერთად), „C“ (ბლოკი ყოველთვის ცალკე ხაზზეა), „D“." }
        }
      ],
      tips: [
        { t: "do", en: "Before using a `<div>`, ask: is there a semantic tag that fits better (`<header>`, `<section>`, `<article>`)?", ka: "`<div>`-ის გამოყენებამდე ჰკითხე თავს: ხომ არ არსებობს უფრო შესაფერისი სემანტიკური თეგი (`<header>`, `<section>`, `<article>`)?" },
        { t: "dont", en: "\"Div soup\" (10 nested divs) makes code hard to read. Nest only when you need to.", ka: "„დივების სუპი“ (10 ჩადგმული div) კოდს ძნელად წასაკითხს ხდის. ჩადგი მხოლოდ საჭიროების შემთხვევაში." },
        { t: "note", en: "Block/inline can be changed with CSS `display` (you'll see it in CSS).", ka: "block/inline შეიძლება CSS-ის `display`-ით შეიცვალოს (ამას CSS-ში ნახავ)." }
      ],
      quiz: [
        { q: { en: "Which element is inline by default?", ka: "რომელი ელემენტია ნაგულისხმევად ხაზოვანი?" }, a: ["<div>", "<p>", "<span>", "<h2>"], c: 2, why: { en: "`<span>` stays in the line; the others are block.", ka: "`<span>` ხაზში რჩება; დანარჩენი ბლოკურია." } },
        { q: { en: "What is `<div>` mainly used for?", ka: "ძირითადად რისთვის გამოიყენება `<div>`?" }, a: [{ en: "Grouping elements to style or position them", ka: "ელემენტების დასაჯგუფებლად, რომ გავასტილოთ ან განვალაგოთ" }, { en: "Making text bold", ka: "ტექსტის გასამსხვილებლად" }, { en: "Creating links", ka: "ბმულების შესაქმნელად" }], c: 0, why: { en: "`<div>` is a neutral block container.", ka: "`<div>` ნეიტრალური ბლოკური კონტეინერია." } },
        { q: { en: "A block element…", ka: "ბლოკური ელემენტი…" }, a: [{ en: "starts on a new line and takes the full width", ka: "ახალ ხაზზე იწყება და მთელ სიგანეს იკავებს" }, { en: "stays inside the text line", ka: "ტექსტის ხაზში რჩება" }, { en: "is invisible", ka: "უხილავია" }], c: 0, why: { en: "That's the definition of block layout.", ka: "ეს ბლოკური განლაგების განმარტებაა." } },
        { q: { en: "Which is NOT good practice?", ka: "რომელი არ არის კარგი პრაქტიკა?" }, a: ["<p><span>hi</span></p>", "<div><p>hi</p></div>", "<span><div>hi</div></span>"], c: 2, why: { en: "An inline element shouldn't contain a block element.", ka: "ხაზოვანმა ელემენტმა ბლოკური არ უნდა შეიცავდეს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Glossary/Block-level_content" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_blocks.asp" }]
    },

    /* ---------------------------------------------------- 10 */
    {
      id: "id-class",
      title: { en: "id and class", ka: "id და class" },
      from: { en: "Lecture 3", ka: "ლექცია 3" },
      keywords: "id class selector unique . # კლასი",
      theory: {
        en: [
          "`id` and `class` are attributes that give elements names, so CSS and JavaScript can find them.",
          "An `id` is **unique**: only one element on the page may have a given id. Use it for one-of-a-kind things: `id=\"main-menu\"`, `id=\"contact\"`. It is also the target of `#` links.",
          "A `class` can be **shared** by many elements: all cards can have `class=\"card\"`. One element can have several classes separated by spaces: `class=\"card featured\"`.",
          "In CSS, a class is selected with a dot (`.card {}`) and an id with a hash (`#contact {}`). In class we called this: \"tag name styles all of them, class styles a group, id styles one\"."
        ],
        ka: [
          "`id` და `class` ატრიბუტებია, რომლებიც ელემენტებს სახელს აძლევს, რომ CSS-მა და JavaScript-მა ისინი იპოვოს.",
          "`id` **უნიკალურია**: გვერდზე კონკრეტული id მხოლოდ ერთ ელემენტს შეიძლება ჰქონდეს. ის ერთადერთი ნივთებისთვის გამოიყენე: `id=\"main-menu\"`, `id=\"contact\"`. ასევე `#` ბმულების სამიზნეა.",
          "`class` შეიძლება ბევრ ელემენტს **ჰქონდეს საერთო**: ყველა ბარათს შეიძლება ჰქონდეს `class=\"card\"`. ერთ ელემენტს რამდენიმე კლასიც შეიძლება ჰქონდეს, სფეისით გამოყოფილი: `class=\"card featured\"`.",
          "CSS-ში კლასს წერტილით ვირჩევთ (`.card {}`), id-ს კი დიეზით (`#contact {}`). კლასში ასე ვთქვით: „თეგის სახელი ყველას ასტილავს, class — ჯგუფს, id — ერთს“."
        ]
      },
      code: {
        lang: "html",
        src: `<header id="top">
  <h1>My Blog</h1>
</header>

<article class="post">
  <h2>First post</h2>
</article>
<article class="post featured">
  <h2>Second post</h2>
</article>

<a href="#top">Back to top</a>

<style>
  p { color: #333; }               /* every <p> */
  .post { border-bottom: 1px solid #eee; }   /* every element with class="post" */
  .featured { background: #fffbe6; }         /* only the featured one */
  #top { text-align: center; }               /* the single element with id="top" */
</style>`
      },
      explain: [
        { l: "1", en: "`id=\"top\"` names this one header.", ka: "`id=\"top\"` ამ ერთ ჰედერს სახელს არქმევს." },
        { l: "5, 8", en: "Both articles share the class `post`.", ka: "ორივე სტატიას საერთო კლასი აქვს: `post`." },
        { l: "8", en: "The second article has two classes: `post` and `featured`.", ka: "მეორე სტატიას ორი კლასი აქვს: `post` და `featured`." },
        { l: "12", en: "A link to the element with `id=\"top\"`.", ka: "ბმული ელემენტზე, რომლის `id=\"top\"`." },
        { l: "15-18", en: "Tag selector, class selector (`.`), and id selector (`#`).", ka: "თეგის სელექტორი, კლასის სელექტორი (`.`) და id-ის სელექტორი (`#`)." }
      ],
      practice: [
        {
          task: { en: "Give three paragraphs the class `note` and make them all gray with CSS.", ka: "სამ აბზაცს მიეცი კლასი `note` და CSS-ით სამივე ნაცრისფერი გახადე." },
          solution: { lang: "html", src: `<p class="note">One</p>
<p class="note">Two</p>
<p class="note">Three</p>
<style>
  .note { color: gray; }
</style>` }
        },
        {
          task: { en: "Make one button with `id=\"buy\"` green, and give it also the class `btn` that all buttons share.", ka: "გახადე ერთი ღილაკი `id=\"buy\"` მწვანე და მიეცი კლასი `btn`, რომელიც ყველა ღილაკს აქვს." },
          solution: { lang: "html", src: `<button class="btn">Cancel</button>
<button class="btn" id="buy">Buy</button>
<style>
  .btn { padding: 8px 16px; }
  #buy { background: green; color: white; }
</style>` }
        },
        {
          task: { en: "This code has a bug: `<div id=\"card\">A</div><div id=\"card\">B</div>`. Fix it so both are styled the same.", ka: "ამ კოდს შეცდომა აქვს: `<div id=\"card\">A</div><div id=\"card\">B</div>`. გაასწორე ისე, რომ ორივე ერთნაირად გასტილდეს." },
          solution: { lang: "html", src: `<div class="card">A</div>
<div class="card">B</div>` },
          note: { en: "An id must be unique. For repeated things, use a class.", ka: "id უნიკალური უნდა იყოს. გამეორებადი ნივთებისთვის class გამოიყენე." }
        }
      ],
      tips: [
        { t: "do", en: "Name classes by meaning (`.price`, `.error`), not by look (`.red-text`). Looks change, meaning stays.", ka: "კლასებს მნიშვნელობით დაარქვი სახელი (`.price`, `.error`) და არა იერით (`.red-text`). იერი იცვლება, მნიშვნელობა რჩება." },
        { t: "do", en: "Use lowercase with hyphens: `main-menu`, `user-card`.", ka: "გამოიყენე პატარა ასოები და დეფისი: `main-menu`, `user-card`." },
        { t: "dont", en: "Don't style mostly with ids; their specificity is very high and hard to override. Prefer classes.", ka: "სტილისთვის ძირითადად id-ებს ნუ გამოიყენებ; მათი სპეციფიკურობა ძალიან მაღალია და ძნელად გადაიფარება. უპირატესობა კლასებს მიანიჭე." },
        { t: "note", en: "Names can't start with a digit and can't contain spaces.", ka: "სახელი ციფრით ვერ დაიწყება და სფეისს ვერ შეიცავს." }
      ],
      quiz: [
        { q: { en: "How many elements may share the same id?", ka: "რამდენ ელემენტს შეიძლება ჰქონდეს ერთი და იგივე id?" }, a: ["1", "2", { en: "Unlimited", ka: "შეუზღუდავად" }], c: 0, why: { en: "An id is unique on a page.", ka: "id გვერდზე უნიკალურია." } },
        { q: { en: "How do you select `class=\"card\"` in CSS?", ka: "როგორ ავირჩიოთ `class=\"card\"` CSS-ში?" }, a: ["#card", ".card", "card", "*card"], c: 1, why: { en: "Dot = class, hash = id.", ka: "წერტილი = class, დიეზი = id." } },
        { q: { en: "How do you give one element two classes?", ka: "როგორ მივცეთ ერთ ელემენტს ორი კლასი?" }, a: ["class=\"a\" class=\"b\"", "class=\"a b\"", "class=\"a,b\"", "class=\"a+b\""], c: 1, why: { en: "Separate class names with a space in one attribute.", ka: "კლასების სახელები ერთ ატრიბუტში სფეისით გამოყავი." } },
        { q: { en: "What does `#contact {}` select?", ka: "რას ირჩევს `#contact {}`?" }, a: [{ en: "All `<contact>` tags", ka: "ყველა `<contact>` თეგს" }, { en: "The element with `id=\"contact\"`", ka: "ელემენტს `id=\"contact\"`-ით" }, { en: "Elements with class contact", ka: "ელემენტებს კლასით contact" }], c: 1, why: { en: "`#` selects by id.", ka: "`#` id-ით ირჩევს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/class" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_classes.asp" }]
    },

    /* ---------------------------------------------------- 11 */
    {
      id: "semantic",
      title: { en: "Semantic tags and SEO", ka: "სემანტიკური თეგები და SEO" },
      from: { en: "Lecture 6", ka: "ლექცია 6" },
      keywords: "header nav main section article aside footer seo semantic სემანტიკური",
      theory: {
        en: [
          "**Semantic** tags describe the *meaning* of their content, not its look. Compare `<div class=\"menu\">` (means nothing to the browser) with `<nav>` (clearly a navigation menu).",
          "- `<header>`: the top of the page or a section, usually logo and main navigation\n- `<nav>`: a navigation menu, links to other pages\n- `<main>`: the main content of the page (only one per page)\n- `<section>`: a logical part of the content with its own heading\n- `<article>`: an independent block (a blog post, a product card, a news item)\n- `<aside>`: side content: recommendations, related news\n- `<footer>`: the bottom: contacts, copyright",
          "**SEO** (Search Engine Optimization) means optimizing a site so it appears higher in Google, Bing, etc. Semantic tags help search engines understand the page, which gives an SEO advantage. They also help screen readers jump between parts of the page.",
          "Non-semantic tags like `<div>`, `<span>`, `<b>`, `<i>` are only for grouping or visuals."
        ],
        ka: [
          "**სემანტიკური** თეგები კონტენტის *მნიშვნელობას* აღწერს და არა იერსახეს. შეადარე `<div class=\"menu\">` (ბრაუზერისთვის არაფერს ნიშნავს) და `<nav>` (აშკარად ნავიგაციის მენიუა).",
          "- `<header>`: გვერდის ან სექციის თავი, უმეტესად ლოგო და მთავარი ნავიგაცია\n- `<nav>`: ნავიგაციის მენიუ, ბმულები სხვა გვერდებზე\n- `<main>`: გვერდის ძირითადი კონტენტი (გვერდზე მხოლოდ ერთი)\n- `<section>`: კონტენტის ლოგიკური ნაწილი საკუთარი სათაურით\n- `<article>`: დამოუკიდებელი ბლოკი (ბლოგის პოსტი, პროდუქტის ბარათი, სიახლე)\n- `<aside>`: გვერდითი კონტენტი: რეკომენდაციები, სიახლეები\n- `<footer>`: გვერდის ბოლო: კონტაქტი, საავტორო უფლება",
          "**SEO** (Search Engine Optimization) ნიშნავს საიტის ოპტიმიზაციას, რომ Google-ში, Bing-ში და ა.შ. უფრო მაღლა გამოჩნდეს. სემანტიკური თეგები საძიებო სისტემებს გვერდის გაგებაში ეხმარება, რაც SEO-ში უპირატესობას იძლევა. ისინი ეკრანის წამკითხველებსაც ეხმარება გვერდის ნაწილებს შორის გადასვლაში.",
          "არასემანტიკური თეგები, როგორიცაა `<div>`, `<span>`, `<b>`, `<i>`, მხოლოდ დაჯგუფებისთვის ან ვიზუალისთვისაა."
        ]
      },
      code: {
        lang: "html",
        src: `<body>
  <header>
    <img src="logo.svg" alt="Step Academy" width="100" height="32">
    <nav>
      <a href="index.html">Home</a>
      <a href="courses.html">Courses</a>
    </nav>
  </header>

  <main>
    <section>
      <h2>Latest news</h2>
      <article>
        <h3>New Angular group</h3>
        <p>Starts in January.</p>
      </article>
    </section>

    <aside>
      <h3>Popular courses</h3>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Step Academy · Tbilisi</p>
  </footer>
</body>`
      },
      explain: [
        { l: "2-8", en: "The page header holds the logo and the main `<nav>`.", ka: "გვერდის ჰედერი შეიცავს ლოგოს და მთავარ `<nav>`-ს." },
        { l: "10", en: "`<main>`: everything unique to this page.", ka: "`<main>`: ყველაფერი, რაც მხოლოდ ამ გვერდისთვისაა." },
        { l: "11-17", en: "A section with a heading, containing an independent article.", ka: "სექცია სათაურით, რომელიც დამოუკიდებელ სტატიას შეიცავს." },
        { l: "19-21", en: "`<aside>` is related, but not the main content.", ka: "`<aside>` დაკავშირებულია, მაგრამ ძირითადი კონტენტი არ არის." },
        { l: "24-26", en: "The page footer with the copyright.", ka: "გვერდის ფუტერი საავტორო უფლებით." }
      ],
      practice: [
        {
          task: { en: "Replace the divs with semantic tags: `<div class=\"top\">`, `<div class=\"menu\">`, `<div class=\"bottom\">`.", ka: "div-ები სემანტიკური თეგებით შეცვალე: `<div class=\"top\">`, `<div class=\"menu\">`, `<div class=\"bottom\">`." },
          solution: { lang: "html", src: `<header>...</header>
<nav>...</nav>
<footer>...</footer>` }
        },
        {
          task: { en: "Build the skeleton of a blog page: header with nav, main with two articles, and a footer.", ka: "ააწყე ბლოგის გვერდის ჩონჩხი: ჰედერი ნავიგაციით, main ორი სტატიით და ფუტერი." },
          solution: { lang: "html", src: `<header>
  <h1>My Blog</h1>
  <nav><a href="#">Home</a> <a href="#">About</a></nav>
</header>
<main>
  <article><h2>Post 1</h2><p>...</p></article>
  <article><h2>Post 2</h2><p>...</p></article>
</main>
<footer><p>&copy; 2026</p></footer>` }
        },
        {
          task: { en: "An online shop page has: a logo + menu, a product grid, a \"recently viewed\" sidebar, and contact info. Write the semantic skeleton.", ka: "ონლაინ მაღაზიის გვერდს აქვს: ლოგო + მენიუ, პროდუქტების ბადე, „ბოლოს ნანახის“ გვერდითი ზოლი და საკონტაქტო ინფორმაცია. დაწერე სემანტიკური ჩონჩხი." },
          solution: { lang: "html", src: `<header>
  <img src="logo.svg" alt="Shop">
  <nav>...</nav>
</header>
<main>
  <section>
    <h2>Products</h2>
    <article class="product">...</article>
    <article class="product">...</article>
  </section>
  <aside>
    <h2>Recently viewed</h2>
  </aside>
</main>
<footer>Contact: ...</footer>` },
          note: { en: "Each product card is an `<article>`: it makes sense on its own.", ka: "თითოეული პროდუქტის ბარათი `<article>`-ია: მას დამოუკიდებლადაც აქვს აზრი." }
        }
      ],
      tips: [
        { t: "do", en: "Use exactly one `<main>` per page.", ka: "გვერდზე ზუსტად ერთი `<main>` გამოიყენე." },
        { t: "do", en: "Give every `<section>` a heading.", ka: "ყოველ `<section>`-ს სათაური მიეცი." },
        { t: "dont", en: "Don't wrap everything in `<section>` just to replace divs. If there's no heading-worthy topic, a `<div>` is fine.", ka: "ყველაფერი `<section>`-ში ნუ ჩასვი მხოლოდ div-ების ჩასანაცვლებლად. თუ სათაურის ღირსი თემა არ არის, `<div>` სავსებით ნორმალურია." },
        { t: "note", en: "`<header>` and `<footer>` can also be used inside an `<article>`.", ka: "`<header>` და `<footer>` შეიძლება `<article>`-ის შიგნითაც გამოიყენო." }
      ],
      quiz: [
        { q: { en: "Which tag is for the main navigation menu?", ka: "რომელი თეგია მთავარი ნავიგაციის მენიუსთვის?" }, a: ["<menu>", "<nav>", "<navigation>", "<header>"], c: 1, why: { en: "`<nav>` marks a block of navigation links.", ka: "`<nav>` ნავიგაციის ბმულების ბლოკს აღნიშნავს." } },
        { q: { en: "What does SEO stand for?", ka: "რას ნიშნავს SEO?" }, a: ["Search Engine Optimization", "Site Element Order", "Secure Engine Output"], c: 0, why: { en: "Optimizing a site for search engines.", ka: "საიტის ოპტიმიზაცია საძიებო სისტემებისთვის." } },
        { q: { en: "A blog post that makes sense on its own is best wrapped in…", ka: "ბლოგის პოსტი, რომელსაც დამოუკიდებლად აქვს აზრი, უმჯობესია ჩაისვას…" }, a: ["<aside>", "<article>", "<span>", "<footer>"], c: 1, why: { en: "`<article>` = independent, self-contained content.", ka: "`<article>` = დამოუკიდებელი, თვითკმარი კონტენტი." } },
        { q: { en: "Which one is NOT semantic?", ka: "რომელი არ არის სემანტიკური?" }, a: ["<footer>", "<main>", "<div>", "<section>"], c: 2, why: { en: "`<div>` has no meaning; it only groups.", ka: "`<div>`-ს მნიშვნელობა არ აქვს; ის მხოლოდ აჯგუფებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html5_semantic_elements.asp" }]
    },

    /* ---------------------------------------------------- 12 */
    {
      id: "forms",
      title: { en: "Forms: the basics", ka: "ფორმები: საფუძვლები" },
      from: { en: "Lectures 2 and 7", ka: "ლექციები 2 და 7" },
      keywords: "form label input button submit name action method ფორმა ღილაკი",
      theory: {
        en: [
          "A form collects information from the user: a login, a registration, a search box. `<form>` is the block that contains the inputs and the buttons.",
          "`<input>` is a field the user types into. Its `name` attribute is the name under which the value is sent. `<label>` is the visible text for an input. Connect them: the label's `for` must match the input's `id`. Then clicking the label focuses the input, and screen readers read the label.",
          "`<button type=\"submit\">` sends the form. `type=\"button\"` is a plain button that does nothing until JavaScript gives it a job, and `type=\"reset\"` clears the form.",
          "`action` says where the data is sent (a server address) and `method` how (`get` puts the data in the URL, `post` sends it hidden). In front-end projects we often handle the form with JavaScript instead."
        ],
        ka: [
          "ფორმა მომხმარებლისგან ინფორმაციას აგროვებს: შესვლა, რეგისტრაცია, ძებნის ველი. `<form>` არის ბლოკი, რომელიც ინპუტებს და ღილაკებს შეიცავს.",
          "`<input>` ველია, სადაც მომხმარებელი წერს. მისი `name` ატრიბუტი ის სახელია, რომლითაც მნიშვნელობა იგზავნება. `<label>` ინპუტის ხილული ტექსტია. დააკავშირე ისინი: label-ის `for` უნდა ემთხვეოდეს input-ის `id`-ს. მაშინ label-ზე დაჭერა ინპუტს გაააქტიურებს, ეკრანის წამკითხველი კი label-ს წაიკითხავს.",
          "`<button type=\"submit\">` ფორმას აგზავნის. `type=\"button\"` ჩვეულებრივი ღილაკია, რომელიც არაფერს აკეთებს, სანამ JavaScript საქმეს არ მისცემს, `type=\"reset\"` კი ფორმას ასუფთავებს.",
          "`action` ამბობს, სად იგზავნება მონაცემები (სერვერის მისამართი), `method` კი — როგორ (`get` მონაცემებს URL-ში წერს, `post` დამალულად აგზავნის). Front-end პროექტებში ფორმას ხშირად JavaScript-ით ვამუშავებთ."
        ]
      },
      code: {
        lang: "html",
        src: `<form action="/register" method="post">
  <label for="name">Full name</label>
  <input type="text" id="name" name="fullName" placeholder="Nino Beridze">

  <label for="email">Email</label>
  <input type="email" id="email" name="email" required>

  <label for="pass">Password</label>
  <input type="password" id="pass" name="password" minlength="8" required>

  <button type="submit">Register</button>
  <button type="reset">Clear</button>
</form>`
      },
      explain: [
        { l: "1", en: "The form: send to `/register` with the `post` method.", ka: "ფორმა: გაგზავნე `/register`-ზე `post` მეთოდით." },
        { l: "2-3", en: "`for=\"name\"` matches `id=\"name\"`, so the label and the input are connected. `placeholder` is a hint inside the empty field.", ka: "`for=\"name\"` ემთხვევა `id=\"name\"`-ს, ამიტომ label და input დაკავშირებულია. `placeholder` მინიშნებაა ცარიელ ველში." },
        { l: "6", en: "`type=\"email\"` checks the format; `required` blocks sending an empty field.", ka: "`type=\"email\"` ფორმატს ამოწმებს; `required` ცარიელი ველის გაგზავნას ბლოკავს." },
        { l: "9", en: "A password field hides the characters; `minlength=\"8\"` requires at least 8.", ka: "პაროლის ველი სიმბოლოებს მალავს; `minlength=\"8\"` მინიმუმ 8 სიმბოლოს ითხოვს." },
        { l: "11-12", en: "Submit sends the form; reset clears all fields.", ka: "submit ფორმას აგზავნის; reset ყველა ველს ასუფთავებს." }
      ],
      practice: [
        {
          task: { en: "Make a search form with one text input (label \"Search\") and a submit button.", ka: "შექმენი ძებნის ფორმა ერთი ტექსტური ველით (label „ძებნა“) და გაგზავნის ღილაკით." },
          solution: { lang: "html", src: `<form>
  <label for="q">ძებნა</label>
  <input type="text" id="q" name="q">
  <button type="submit">მოძებნე</button>
</form>` }
        },
        {
          task: { en: "Build a login form: email and password, both required, password at least 6 characters.", ka: "ააწყე შესვლის ფორმა: email და პაროლი, ორივე სავალდებულო, პაროლი მინიმუმ 6 სიმბოლო." },
          solution: { lang: "html", src: `<form>
  <label for="em">Email</label>
  <input type="email" id="em" name="email" required>
  <label for="pw">Password</label>
  <input type="password" id="pw" name="password" minlength="6" required>
  <button type="submit">Log in</button>
</form>` }
        },
        {
          task: { en: "Why does clicking the text \"Email\" not focus the input here? `<label>Email</label><input id=\"mail\">` Fix it.", ka: "რატომ არ ააქტიურებს აქ ტექსტზე „Email“ დაჭერა ინპუტს? `<label>Email</label><input id=\"mail\">` გაასწორე." },
          solution: { lang: "html", src: `<label for="mail">Email</label>
<input id="mail" name="mail" type="email">` },
          note: { en: "The label had no `for`. Another valid way is to put the input inside the label: `<label>Email <input type=\"email\"></label>`.", ka: "label-ს `for` არ ჰქონდა. სხვა სწორი გზაა input-ის label-ში ჩასმა: `<label>Email <input type=\"email\"></label>`." }
        }
      ],
      tips: [
        { t: "do", en: "Every input needs a label. A placeholder is not a label: it disappears when you type.", ka: "ყველა ინპუტს label სჭირდება. placeholder label არ არის: წერის დაწყებისას ქრება." },
        { t: "do", en: "Always write the button `type`. A `<button>` inside a form is `submit` by default.", ka: "ღილაკს `type` ყოველთვის მიუწერე. ფორმაში `<button>` ნაგულისხმევად `submit`-ია." },
        { t: "dont", en: "Forgetting `name`: without it, the value is not sent.", ka: "`name`-ის დავიწყება: მის გარეშე მნიშვნელობა არ იგზავნება." },
        { t: "note", en: "`cursor: pointer;` in CSS turns the mouse into a hand over buttons (from Lecture 7).", ka: "CSS-ში `cursor: pointer;` ღილაკზე მაუსს ხელის ფორმას აძლევს (ლექცია 7-იდან)." }
      ],
      quiz: [
        { q: { en: "How do you connect a `<label>` to an `<input>`?", ka: "როგორ დავაკავშიროთ `<label>` `<input>`-თან?" }, a: [{ en: "label `for` = input `id`", ka: "label-ის `for` = input-ის `id`" }, { en: "label `name` = input `name`", ka: "label-ის `name` = input-ის `name`" }, { en: "They connect automatically", ka: "ავტომატურად უკავშირდება" }], c: 0, why: { en: "`for` points to the input's `id`.", ka: "`for` input-ის `id`-ზე მიუთითებს." } },
        { q: { en: "Which button sends the form?", ka: "რომელი ღილაკი აგზავნის ფორმას?" }, a: ["type=\"button\"", "type=\"submit\"", "type=\"reset\"", "type=\"send\""], c: 1, why: { en: "`submit` sends; `reset` clears; `button` does nothing by itself.", ka: "`submit` აგზავნის; `reset` ასუფთავებს; `button` თავისით არაფერს აკეთებს." } },
        { q: { en: "What does `required` do?", ka: "რას აკეთებს `required`?" }, a: [{ en: "The form can't be sent while the field is empty", ka: "ფორმა ვერ გაიგზავნება, სანამ ველი ცარიელია" }, { en: "Makes the field bold", ka: "ველს ამსხვილებს" }, { en: "Hides the field", ka: "ველს მალავს" }], c: 0, why: { en: "It's built-in browser validation.", ka: "ეს ბრაუზერის ჩაშენებული ვალიდაციაა." } },
        { q: { en: "Which attribute names the value when the form is sent?", ka: "რომელი ატრიბუტი არქმევს სახელს მნიშვნელობას ფორმის გაგზავნისას?" }, a: ["id", "name", "label", "value"], c: 1, why: { en: "The server receives `name=value` pairs.", ka: "სერვერი `name=value` წყვილებს იღებს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_forms.asp" }]
    },

    /* ---------------------------------------------------- 13 */
    {
      id: "input-types",
      title: { en: "Input types, select, textarea, validation", ka: "ინპუტის ტიპები, select, textarea, ვალიდაცია" },
      from: { en: "Lecture 7", ka: "ლექცია 7" },
      keywords: "type text email number password checkbox radio date color range file select option textarea min max minlength maxlength placeholder value",
      theory: {
        en: [
          "The `type` attribute turns `<input>` into very different controls:",
          "- `text`, `email` (checks the format), `password` (hidden), `number`\n- `checkbox` (many choices), `radio` (only one choice in a group with the same `name`)\n- `date` (calendar), `color` (color picker), `range` (slider), `file` (upload)",
          "Useful attributes: `placeholder` (hint text), `value` (starting value), `required`, `min` / `max` (for numbers, dates and ranges), `minlength` / `maxlength` (for text and passwords), `checked` (a checkbox or radio selected at the start).",
          "`<select>` with `<option>`s makes a dropdown. `<textarea>` is a multi-line text field (for comments or messages)."
        ],
        ka: [
          "`type` ატრიბუტი `<input>`-ს სრულიად განსხვავებულ ველებად აქცევს:",
          "- `text`, `email` (ფორმატს ამოწმებს), `password` (დამალული), `number`\n- `checkbox` (რამდენიმე არჩევანი), `radio` (ერთი არჩევანი ჯგუფში, რომელსაც ერთი `name` აქვს)\n- `date` (კალენდარი), `color` (ფერის ამრჩევი), `range` (სლაიდერი), `file` (ფაილის ატვირთვა)",
          "სასარგებლო ატრიბუტები: `placeholder` (მინიშნება), `value` (საწყისი მნიშვნელობა), `required`, `min` / `max` (რიცხვებისთვის, თარიღებისა და range-ისთვის), `minlength` / `maxlength` (ტექსტისა და პაროლისთვის), `checked` (თავიდანვე მონიშნული checkbox ან radio).",
          "`<select>` `<option>`-ებთან ერთად ჩამოსაშლელ სიას ქმნის. `<textarea>` მრავალხაზიანი ტექსტური ველია (კომენტარის ან შეტყობინებისთვის)."
        ]
      },
      code: {
        lang: "html",
        src: `<form>
  <label for="age">Age</label>
  <input type="number" id="age" name="age" min="16" max="99" value="18">

  <p>Level:</p>
  <label><input type="radio" name="level" value="beginner" checked> Beginner</label>
  <label><input type="radio" name="level" value="advanced"> Advanced</label>

  <label><input type="checkbox" name="news"> Send me news</label>

  <label for="city">City</label>
  <select id="city" name="city">
    <option value="tbs">Tbilisi</option>
    <option value="bat">Batumi</option>
    <option value="kut">Kutaisi</option>
  </select>

  <label for="start">Start date</label>
  <input type="date" id="start" name="start">

  <label for="msg">Message</label>
  <textarea id="msg" name="message" rows="4" maxlength="300"></textarea>

  <button type="submit">Send</button>
</form>`
      },
      explain: [
        { l: "3", en: "A number between 16 and 99, starting at 18.", ka: "რიცხვი 16-დან 99-მდე, საწყისი მნიშვნელობა 18." },
        { l: "6-7", en: "Two radios with the same `name`: the user can pick only one. `checked` pre-selects the first.", ka: "ორი radio ერთი `name`-ით: მომხმარებელი მხოლოდ ერთს აირჩევს. `checked` პირველს წინასწარ მონიშნავს." },
        { l: "9", en: "A checkbox inside its label: clicking the text toggles it.", ka: "checkbox თავის label-ში: ტექსტზე დაჭერაც მონიშნავს." },
        { l: "12-16", en: "A dropdown. `value` is what's sent; the text is what the user sees.", ka: "ჩამოსაშლელი სია. `value` იგზავნება; ტექსტს მომხმარებელი ხედავს." },
        { l: "19", en: "A calendar picker for a date.", ka: "კალენდარი თარიღის ასარჩევად." },
        { l: "22", en: "A 4-row text area with a 300-character limit.", ka: "4-ხაზიანი ტექსტური ველი 300 სიმბოლოს ლიმიტით." }
      ],
      practice: [
        {
          task: { en: "Add a color picker and a slider from 0 to 100.", ka: "დაამატე ფერის ამრჩევი და სლაიდერი 0-დან 100-მდე." },
          solution: { lang: "html", src: `<label for="c">Favorite color</label>
<input type="color" id="c" name="color">
<label for="v">Volume</label>
<input type="range" id="v" name="volume" min="0" max="100">` }
        },
        {
          task: { en: "Ask \"Which languages do you know?\" with three checkboxes, and \"Gender\" with two radio buttons.", ka: "იკითხე „რომელი ენები იცი?“ სამი checkbox-ით და „სქესი“ ორი radio ღილაკით." },
          solution: { lang: "html", src: `<p>Which languages do you know?</p>
<label><input type="checkbox" name="lang" value="ka"> Georgian</label>
<label><input type="checkbox" name="lang" value="en"> English</label>
<label><input type="checkbox" name="lang" value="ru"> Russian</label>

<p>Gender</p>
<label><input type="radio" name="gender" value="f"> Female</label>
<label><input type="radio" name="gender" value="m"> Male</label>` }
        },
        {
          task: { en: "Build a course application form: name (required, 2–40 chars), email, course dropdown (HTML/CSS/JS), start date, CV upload, a comment textarea, and a required \"I agree\" checkbox.", ka: "ააწყე კურსზე განაცხადის ფორმა: სახელი (სავალდებულო, 2–40 სიმბოლო), email, კურსის ჩამოსაშლელი სია (HTML/CSS/JS), დაწყების თარიღი, CV-ის ატვირთვა, კომენტარის textarea და სავალდებულო checkbox „ვეთანხმები“." },
          solution: { lang: "html", src: `<form>
  <label for="n">Name</label>
  <input type="text" id="n" name="name" minlength="2" maxlength="40" required>

  <label for="e">Email</label>
  <input type="email" id="e" name="email" required>

  <label for="course">Course</label>
  <select id="course" name="course">
    <option value="html">HTML</option>
    <option value="css">CSS</option>
    <option value="js">JavaScript</option>
  </select>

  <label for="d">Start</label>
  <input type="date" id="d" name="start">

  <label for="cv">CV</label>
  <input type="file" id="cv" name="cv">

  <label for="cm">Comment</label>
  <textarea id="cm" name="comment"></textarea>

  <label><input type="checkbox" name="agree" required> I agree</label>
  <button type="submit">Apply</button>
</form>` }
        }
      ],
      tips: [
        { t: "do", en: "Use the right type: `email`, `tel`, `number` show the right keyboard on phones.", ka: "სწორი ტიპი გამოიყენე: `email`, `tel`, `number` ტელეფონზე შესაბამის კლავიატურას აჩენს." },
        { t: "dont", en: "Radios with different `name`s don't form a group, so the user can select all of them.", ka: "სხვადასხვა `name`-ის მქონე radio-ები ჯგუფს არ ქმნის და მომხმარებელი ყველას მონიშნავს." },
        { t: "note", en: "Browser validation is a convenience, not security. The server must check the data again.", ka: "ბრაუზერის ვალიდაცია მოხერხებულობისთვისაა და არა უსაფრთხოებისთვის. სერვერმა მონაცემები ხელახლა უნდა შეამოწმოს." }
      ],
      quiz: [
        { q: { en: "Which type lets the user pick only ONE option in a group?", ka: "რომელი ტიპი აძლევს მომხმარებელს ჯგუფში მხოლოდ ერთის არჩევის საშუალებას?" }, a: ["checkbox", "radio", "select multiple", "range"], c: 1, why: { en: "Radios sharing a `name` are mutually exclusive.", ka: "ერთი `name`-ის მქონე radio-ებიდან მხოლოდ ერთი ირჩევა." } },
        { q: { en: "Which attribute limits the number of characters in a text field?", ka: "რომელი ატრიბუტი ზღუდავს ტექსტურ ველში სიმბოლოების რაოდენობას?" }, a: ["max", "maxlength", "size", "limit"], c: 1, why: { en: "`max` is for numbers/dates; `maxlength` is for text length.", ka: "`max` რიცხვებისა და თარიღებისთვისაა; `maxlength` — ტექსტის სიგრძისთვის." } },
        { q: { en: "What element makes a multi-line text box?", ka: "რომელი ელემენტი ქმნის მრავალხაზიან ტექსტურ ველს?" }, a: ["<input type=\"multi\">", "<textarea>", "<text>", "<select>"], c: 1, why: { en: "`<textarea>` supports many lines.", ka: "`<textarea>` მრავალ ხაზს უჭერს მხარს." } },
        { q: { en: "In `<option value=\"tbs\">Tbilisi</option>`, what is sent to the server?", ka: "`<option value=\"tbs\">Tbilisi</option>`-ში რა იგზავნება სერვერზე?" }, a: ["Tbilisi", "tbs", "option", { en: "Nothing", ka: "არაფერი" }], c: 1, why: { en: "The `value` is sent; the text is only displayed.", ka: "იგზავნება `value`; ტექსტი მხოლოდ ჩანს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_form_input_types.asp" }]
    },

    /* ---------------------------------------------------- 14 */
    {
      id: "audio-video",
      title: { en: "Audio and video", ka: "აუდიო და ვიდეო" },
      from: { en: "Lecture 13", ka: "ლექცია 13" },
      keywords: "audio video controls autoplay loop muted source poster mp3 mp4 მედია",
      theory: {
        en: [
          "`<audio>` puts a sound file on the page and `<video>` a video. Both use `src` for the file address.",
          "- `controls`: shows the play/pause/volume buttons (without it the player is invisible)\n- `autoplay`: starts playing as soon as the page loads\n- `loop`: plays again and again\n- `muted`: starts with the sound off\n- `poster` (video only): the picture shown before the video starts",
          "Browsers block autoplay **with sound**, so `autoplay` usually works only together with `muted`.",
          "Instead of `src` you can list several `<source>` elements with a `type` (`audio/mpeg`, `audio/ogg`, `video/mp4`). The browser picks the first format it supports. Text between the tags is shown if the browser can't play media at all."
        ],
        ka: [
          "`<audio>` გვერდზე ხმოვან ფაილს სვამს, `<video>` კი — ვიდეოს. ორივე ფაილის მისამართისთვის `src`-ს იყენებს.",
          "- `controls`: აჩვენებს play/pause/ხმის ღილაკებს (მის გარეშე პლეერი უხილავია)\n- `autoplay`: გვერდის ჩატვირთვისთანავე იწყებს დაკვრას\n- `loop`: განმეორებით უკრავს\n- `muted`: ხმა თავიდან გამორთულია\n- `poster` (მხოლოდ ვიდეო): სურათი, რომელიც ვიდეოს დაწყებამდე ჩანს",
          "ბრაუზერები **ხმიან** ავტომატურ დაკვრას ბლოკავენ, ამიტომ `autoplay` ჩვეულებრივ მხოლოდ `muted`-თან ერთად მუშაობს.",
          "`src`-ის ნაცვლად შეგიძლია რამდენიმე `<source>` ჩამოწერო `type`-ით (`audio/mpeg`, `audio/ogg`, `video/mp4`). ბრაუზერი პირველ ფორმატს აირჩევს, რომელსაც უჭერს მხარს. თეგებს შორის ტექსტი გამოჩნდება, თუ ბრაუზერს მედიის დაკვრა საერთოდ არ შეუძლია."
        ]
      },
      code: {
        lang: "html",
        src: `<audio controls>
  <source src="media/song.mp3" type="audio/mpeg">
  <source src="media/song.ogg" type="audio/ogg">
  Your browser does not support audio.
</audio>

<video src="media/intro.mp4" controls width="640" poster="media/cover.jpg"></video>

<video src="media/bg.mp4" autoplay muted loop playsinline width="400"></video>`
      },
      explain: [
        { l: "1", en: "An audio player with visible controls.", ka: "აუდიო პლეერი ხილული ღილაკებით." },
        { l: "2-3", en: "Two formats; the browser plays the first one it supports.", ka: "ორი ფორმატი; ბრაუზერი პირველს დაუკრავს, რომელსაც უჭერს მხარს." },
        { l: "4", en: "Fallback text for very old browsers.", ka: "სათადარიგო ტექსტი ძალიან ძველი ბრაუზერებისთვის." },
        { l: "7", en: "A video with controls, a width and a cover image.", ka: "ვიდეო ღილაკებით, სიგანით და ყდის სურათით." },
        { l: "9", en: "A silent background video: autoplay works because it's muted; `playsinline` stops iPhones from going fullscreen.", ka: "უხმო ფონური ვიდეო: autoplay მუშაობს, რადგან ხმა გამორთულია; `playsinline` iPhone-ზე სრულ ეკრანზე გადასვლას აჩერებს." }
      ],
      practice: [
        {
          task: { en: "Add an MP3 file `music.mp3` with visible controls.", ka: "დაამატე MP3 ფაილი `music.mp3` ხილული ღილაკებით." },
          solution: { lang: "html", src: `<audio src="music.mp3" controls></audio>` }
        },
        {
          task: { en: "Add a video that plays on repeat, has controls and a poster image.", ka: "დაამატე ვიდეო, რომელიც განმეორებით უკრავს, აქვს ღილაკები და poster სურათი." },
          solution: { lang: "html", src: `<video src="lesson.mp4" controls loop poster="thumb.jpg" width="560"></video>` }
        },
        {
          task: { en: "You wrote `<video src=\"hero.mp4\" autoplay>` but it doesn't start on Chrome. Why, and how do you fix it?", ka: "დაწერე `<video src=\"hero.mp4\" autoplay>`, მაგრამ Chrome-ში არ იწყება. რატომ და როგორ გავასწოროთ?" },
          solution: { lang: "html", src: `<video src="hero.mp4" autoplay muted loop playsinline></video>` },
          note: { en: "Browsers don't allow autoplay with sound. Adding `muted` makes autoplay allowed.", ka: "ბრაუზერები ხმიან ავტომატურ დაკვრას არ უშვებენ. `muted`-ის დამატებით autoplay დაშვებული ხდება." }
        }
      ],
      tips: [
        { t: "do", en: "Keep `controls` on any media with sound so the user can stop it.", ka: "ხმიან მედიას `controls` დაუტოვე, რომ მომხმარებელმა გაჩერება შეძლოს." },
        { t: "dont", en: "Don't autoplay music on a website. Users find it annoying.", ka: "საიტზე მუსიკა ავტომატურად ნუ ჩართე. მომხმარებლებს ეს აღიზიანებთ." },
        { t: "note", en: "MP3 (audio) and MP4 (video) work in every modern browser.", ka: "MP3 (აუდიო) და MP4 (ვიდეო) ყველა თანამედროვე ბრაუზერში მუშაობს." }
      ],
      quiz: [
        { q: { en: "Which attribute shows the play/pause buttons?", ka: "რომელი ატრიბუტი აჩენს play/pause ღილაკებს?" }, a: ["buttons", "controls", "player", "show"], c: 1, why: { en: "`controls` shows the browser's built-in player UI.", ka: "`controls` ბრაუზერის ჩაშენებულ პლეერს აჩენს." } },
        { q: { en: "Autoplay usually works only together with…", ka: "autoplay ჩვეულებრივ მხოლოდ ამასთან ერთად მუშაობს…" }, a: ["loop", "muted", "poster", "controls"], c: 1, why: { en: "Browsers block autoplay with sound.", ka: "ბრაუზერები ხმიან autoplay-ს ბლოკავენ." } },
        { q: { en: "What does `poster` do on a video?", ka: "რას აკეთებს `poster` ვიდეოზე?" }, a: [{ en: "Shows an image before playing", ka: "დაკვრამდე სურათს აჩვენებს" }, { en: "Publishes the video", ka: "ვიდეოს აქვეყნებს" }, { en: "Adds subtitles", ka: "სუბტიტრებს ამატებს" }], c: 0, why: { en: "It's the cover image.", ka: "ეს ყდის სურათია." } },
        { q: { en: "Why list several `<source>` elements?", ka: "რატომ ჩამოვწეროთ რამდენიმე `<source>`?" }, a: [{ en: "To play them all at once", ka: "რომ ყველამ ერთად დაუკრას" }, { en: "So the browser can pick a format it supports", ka: "რომ ბრაუზერმა თავისთვის მისაღები ფორმატი აირჩიოს" }, { en: "It's required", ka: "ეს სავალდებულოა" }], c: 1, why: { en: "The first supported source is used.", ka: "გამოიყენება პირველი მხარდაჭერილი წყარო." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html5_audio.asp" }]
    },

    /* ---------------------------------------------------- 15 */
    {
      id: "iframes",
      title: { en: "iframes: embedding YouTube and maps", ka: "iframe: YouTube-ისა და რუკის ჩასმა" },
      from: { en: "Lecture 18", ka: "ლექცია 18" },
      keywords: "iframe embed youtube google maps allow allowfullscreen loading lazy referrerpolicy",
      theory: {
        en: [
          "`<iframe>` places **another web page inside ours**, like a window. We use it to embed a YouTube video, a Google Map or a preview of another page.",
          "- `src`: which page to load\n- `width`, `height`: size\n- `allowfullscreen`: lets the content open in full screen\n- `allow`: which features the iframe may use (e.g. `autoplay`, `clipboard-write`, `encrypted-media`, `picture-in-picture`, `web-share`, `accelerometer`, `gyroscope`)\n- `referrerpolicy`: how much information about our page is sent to the other site\n- `loading=\"lazy\"`: load only when the user gets close; `eager` loads immediately",
          "You don't have to type all of this. On YouTube, press **Share → Embed** and copy the ready code. On Google Maps it's **Share → Embed a map**.",
          "Always give an iframe a `title` that describes it, for screen readers."
        ],
        ka: [
          "`<iframe>` ჩვენს გვერდში **სხვა ვებ-გვერდს ჩასვამს**, როგორც ფანჯარას. მას YouTube ვიდეოს, Google Maps-ის ან სხვა გვერდის პრევიუს ჩასასმელად ვიყენებთ.",
          "- `src`: რომელი გვერდი ჩაიტვირთოს\n- `width`, `height`: ზომა\n- `allowfullscreen`: სრულ ეკრანზე გახსნის ნებას იძლევა\n- `allow`: რომელ ფუნქციებზე აქვს iframe-ს წვდომა (მაგ. `autoplay`, `clipboard-write`, `encrypted-media`, `picture-in-picture`, `web-share`, `accelerometer`, `gyroscope`)\n- `referrerpolicy`: რამდენი ინფორმაცია გაეგზავნება სხვა საიტს ჩვენი გვერდის შესახებ\n- `loading=\"lazy\"`: იტვირთება, როცა მომხმარებელი მიუახლოვდება; `eager` ეგრევე იტვირთება",
          "ამის ხელით წერა საჭირო არ არის. YouTube-ზე დააჭირე **Share → Embed** და დააკოპირე მზა კოდი. Google Maps-ზე: **Share → Embed a map**.",
          "iframe-ს ყოველთვის მიეცი `title`, რომელიც მას აღწერს — ეკრანის წამკითხველებისთვის."
        ]
      },
      code: {
        lang: "html",
        src: `<iframe
  width="560" height="315"
  src="https://www.youtube.com/embed/UB1O30fR-EE"
  title="HTML crash course video"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen>
</iframe>

<iframe
  src="https://www.google.com/maps?q=Tbilisi&output=embed"
  width="600" height="400"
  title="Map of Tbilisi"
  loading="lazy">
</iframe>`
      },
      explain: [
        { l: "2", en: "The size of the \"window\".", ka: "„ფანჯრის“ ზომა." },
        { l: "3", en: "YouTube embed address: note `/embed/` and the video ID.", ka: "YouTube-ის ჩასასმელი მისამართი: შენიშნე `/embed/` და ვიდეოს ID." },
        { l: "4", en: "A description for screen readers.", ka: "აღწერა ეკრანის წამკითხველებისთვის." },
        { l: "5", en: "The features YouTube's player is allowed to use.", ka: "ფუნქციები, რომლებიც YouTube-ის პლეერს ეძლევა." },
        { l: "6-7", en: "Send only the minimum referrer info; allow fullscreen.", ka: "referrer-ის მხოლოდ მინიმალური ინფორმაცია გაიგზავნოს; სრული ეკრანი დაშვებულია." },
        { l: "11-14", en: "A Google map that loads only when the user scrolls near it.", ka: "Google რუკა, რომელიც მხოლოდ მაშინ იტვირთება, როცა მომხმარებელი მასთან ჩამოვა." }
      ],
      practice: [
        {
          task: { en: "Embed any YouTube video using Share → Embed.", ka: "ჩასვი ნებისმიერი YouTube ვიდეო Share → Embed-ის გამოყენებით." },
          note: { en: "Your code should look like the first iframe above, with your video's ID after `/embed/`.", ka: "შენი კოდი ზემოთ მოცემულ პირველ iframe-ს უნდა ჰგავდეს, `/embed/`-ის შემდეგ შენი ვიდეოს ID-ით." }
        },
        {
          task: { en: "Embed a map of your school's address, lazy-loaded, 100% wide and 300px tall.", ka: "ჩასვი შენი სკოლის მისამართის რუკა, lazy-ჩატვირთვით, 100% სიგანით და 300px სიმაღლით." },
          solution: { lang: "html", src: `<iframe
  src="https://www.google.com/maps?q=Step+Academy+Tbilisi&output=embed"
  style="width:100%; height:300px; border:0;"
  title="Our school on the map"
  loading="lazy">
</iframe>` }
        },
        {
          task: { en: "Make a \"Contact\" section with a heading, an address paragraph, and the map below it, using semantic tags.", ka: "შექმენი „კონტაქტის“ სექცია სათაურით, მისამართის აბზაცით და მის ქვემოთ რუკით, სემანტიკური თეგებით." },
          solution: { lang: "html", src: `<section id="contact">
  <h2>Contact</h2>
  <p>12 Rustaveli Ave, Tbilisi</p>
  <iframe src="https://www.google.com/maps?q=Rustaveli+Ave+Tbilisi&output=embed"
          width="600" height="350" title="Our address on the map" loading="lazy"></iframe>
</section>` }
        }
      ],
      tips: [
        { t: "do", en: "Use `loading=\"lazy\"` for iframes below the fold; they are heavy.", ka: "გვერდის ქვედა ნაწილში მყოფ iframe-ებს `loading=\"lazy\"` მიეცი; ისინი მძიმეა." },
        { t: "dont", en: "Many sites (Google, Facebook) refuse to be shown inside an iframe. Only embed pages that offer embed code.", ka: "ბევრი საიტი (Google, Facebook) iframe-ში ჩვენებაზე უარს ამბობს. ჩასვი მხოლოდ ის გვერდები, რომლებიც embed კოდს გთავაზობენ." },
        { t: "note", en: "A normal YouTube link (`watch?v=`) won't work in an iframe; you need the `/embed/` address.", ka: "YouTube-ის ჩვეულებრივი ბმული (`watch?v=`) iframe-ში არ იმუშავებს; საჭიროა `/embed/` მისამართი." }
      ],
      quiz: [
        { q: { en: "What does `<iframe>` do?", ka: "რას აკეთებს `<iframe>`?" }, a: [{ en: "Shows another web page inside ours", ka: "ჩვენს გვერდში სხვა ვებ-გვერდს აჩვენებს" }, { en: "Draws a frame around an image", ka: "სურათს ჩარჩოს უხატავს" }, { en: "Creates a form", ka: "ფორმას ქმნის" }], c: 0, why: { en: "It's an inline frame for another document.", ka: "ეს სხვა დოკუმენტის ჩასმული ჩარჩოა." } },
        { q: { en: "Where do you get YouTube's ready embed code?", ka: "სად ავიღოთ YouTube-ის მზა embed კოდი?" }, a: ["Share → Embed", "Settings → HTML", { en: "Right click → Save", ka: "მარჯვენა ღილაკი → შენახვა" }], c: 0, why: { en: "Share → Embed gives a ready `<iframe>`.", ka: "Share → Embed მზა `<iframe>`-ს გაძლევს." } },
        { q: { en: "`loading=\"lazy\"` means…", ka: "`loading=\"lazy\"` ნიშნავს…" }, a: [{ en: "load when the user scrolls near it", ka: "ჩაიტვირთოს, როცა მომხმარებელი მასთან ჩამოვა" }, { en: "load slowly on purpose", ka: "განზრახ ნელა ჩაიტვირთოს" }, { en: "never load", ka: "არასდროს ჩაიტვირთოს" }], c: 0, why: { en: "It saves data and speeds up the first load.", ka: "ეს ინტერნეტს ზოგავს და პირველ ჩატვირთვას აჩქარებს." } },
        { q: { en: "Which attribute lets an iframe go full screen?", ka: "რომელი ატრიბუტი აძლევს iframe-ს სრულ ეკრანზე გადასვლის ნებას?" }, a: ["fullscreen", "allowfullscreen", "maximize", "screen"], c: 1, why: { en: "`allowfullscreen` (one word).", ka: "`allowfullscreen` (ერთი სიტყვით)." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_iframe.asp" }]
    },

    /* ---------------------------------------------------- 16 */
    {
      id: "icons-svg",
      title: { en: "Icons: Font Awesome and SVG", ka: "იკონები: Font Awesome და SVG" },
      from: { en: "Lectures 18–19", ka: "ლექციები 18–19" },
      keywords: "font awesome cdn svg icon vector svg repo იკონი ხატულა",
      theory: {
        en: [
          "**Font icons** (like Font Awesome) are icons packed into a font. We add the library's **CDN** link in `<head>`, then copy an icon's code from their site. Icons are written with `<i>` or `<span>` and the right classes, and we change their size with `font-size` and their color with `color`, just like text.",
          "**SVG** is vector graphics: it never gets blurry, no matter how big you make it. You can download an SVG (e.g. from SVG Repo) and use it like an image: `<img src=\"icon.svg\" alt=\"\">`. But that way you lose a lot of what SVG can do.",
          "If you paste the `<svg>...</svg>` code **directly** into the HTML, you can style it with CSS: change `fill`, `stroke`, size, even animate it.",
          "Comparison: font icons are quick and easy to connect; SVG is more flexible, has more customization, isn't tied to a font, and looks sharp on any screen."
        ],
        ka: [
          "**შრიფტის იკონები** (მაგ. Font Awesome) შრიფტში ჩალაგებული ხატულებია. `<head>`-ში ბიბლიოთეკის **CDN** ბმულს ვამატებთ, შემდეგ კი მათი საიტიდან იკონის კოდს ვაკოპირებთ. იკონებს ვწერთ `<i>` ან `<span>` თეგით შესაბამისი კლასებით, ზომას `font-size`-ით ვცვლით, ფერს კი `color`-ით — ზუსტად ტექსტივით.",
          "**SVG** ვექტორული გრაფიკაა: ზომის გაზრდისას არასდროს ბუნდოვანდება. SVG შეგიძლია გადმოწერო (მაგ. SVG Repo-დან) და სურათივით გამოიყენო: `<img src=\"icon.svg\" alt=\"\">`. მაგრამ ასე SVG-ის ბევრ შესაძლებლობას კარგავ.",
          "თუ `<svg>...</svg>` კოდს HTML-ში **პირდაპირ** ჩასვამ, მისი CSS-ით გასტილვა შეგიძლია: შეცვალო `fill`, `stroke`, ზომა, ანიმაციაც კი დაამატო.",
          "შედარება: შრიფტის იკონი მარტივი გამოსაყენებელია და ადვილად უკავშირდება; SVG უფრო მოქნილია, მეტი პარამეტრი აქვს, შრიფტზე მიბმული არ არის და ნებისმიერ ეკრანზე მკვეთრად გამოიყურება."
        ]
      },
      code: {
        lang: "html",
        src: `<head>
  <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
</head>
<body>
  <i class="fa-solid fa-house"></i> Home
  <i class="fa-brands fa-github" style="font-size: 32px; color: #333;"></i>

  <img src="icons/heart.svg" alt="" width="24" height="24">

  <svg class="star" viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
    <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/>
  </svg>

  <style>
    .star { fill: gold; }
    .star:hover { fill: orange; }
  </style>
</body>`
      },
      explain: [
        { l: "2-3", en: "The Font Awesome CDN link goes in `<head>`.", ka: "Font Awesome-ის CDN ბმული `<head>`-ში იწერება." },
        { l: "6", en: "A \"house\" icon: the classes choose the style (solid) and the icon.", ka: "„სახლის“ იკონი: კლასები ირჩევს სტილს (solid) და იკონს." },
        { l: "7", en: "A brand icon, made bigger and colored like text.", ka: "ბრენდის იკონი, ტექსტივით გადიდებული და გაფერადებული." },
        { l: "9", en: "An SVG file used as an image: easy, but you can't recolor it with CSS.", ka: "SVG ფაილი სურათად: მარტივია, მაგრამ CSS-ით ვერ გადაღებავ." },
        { l: "11-13", en: "Inline SVG code. `aria-hidden` hides a decorative icon from screen readers.", ka: "ჩასმული SVG კოდი. `aria-hidden` დეკორატიულ იკონს ეკრანის წამკითხველს უმალავს." },
        { l: "16-17", en: "Because the SVG is inline, CSS can change its color, even on hover.", ka: "რადგან SVG ჩასმულია, CSS მის ფერს ცვლის, hover-ზეც კი." }
      ],
      practice: [
        {
          task: { en: "Connect Font Awesome and show envelope, phone and location icons next to contact info.", ka: "დააკავშირე Font Awesome და საკონტაქტო ინფორმაციის გვერდით აჩვენე კონვერტის, ტელეფონისა და ლოკაციის იკონები." },
          solution: { lang: "html", src: `<p><i class="fa-solid fa-envelope"></i> info@school.ge</p>
<p><i class="fa-solid fa-phone"></i> +995 555 12 34 56</p>
<p><i class="fa-solid fa-location-dot"></i> Tbilisi</p>` }
        },
        {
          task: { en: "Make all icons in a footer 24px and gray with one CSS rule.", ka: "ფუტერში ყველა იკონი ერთი CSS წესით 24px და ნაცრისფერი გახადე." },
          solution: { lang: "css", src: `footer i {
  font-size: 24px;
  color: gray;
}` }
        },
        {
          task: { en: "Download an SVG icon from SVG Repo, paste its code inline, and make it change color on hover.", ka: "გადმოწერე SVG იკონი SVG Repo-დან, ჩასვი მისი კოდი პირდაპირ და hover-ზე ფერი შეუცვალე." },
          solution: { lang: "html", src: `<svg class="icon" viewBox="0 0 24 24" width="40" height="40">
  <!-- paste the <path> from the downloaded file here -->
  <path d="..."/>
</svg>
<style>
  .icon { fill: #555; transition: fill .2s; }
  .icon:hover { fill: #4f46e5; }
</style>` },
          note: { en: "If the color doesn't change, open the SVG and remove any `fill=\"...\"` written on the `<path>` itself.", ka: "თუ ფერი არ იცვლება, SVG-ში `<path>`-ზე პირდაპირ დაწერილი `fill=\"...\"` წაშალე." }
        }
      ],
      tips: [
        { t: "do", en: "Icon-only buttons need a text label for screen readers: `aria-label=\"Close\"`.", ka: "მხოლოდ იკონიან ღილაკს ეკრანის წამკითხველისთვის ტექსტი სჭირდება: `aria-label=\"Close\"`." },
        { t: "dont", en: "Don't load a whole icon library for two icons; inline SVG is lighter.", ka: "ორი იკონისთვის მთელი ბიბლიოთეკა ნუ ჩატვირთე; ჩასმული SVG უფრო მსუბუქია." },
        { t: "note", en: "A CDN is a fast server that hosts files like libraries, so you don't have to download them.", ka: "CDN სწრაფი სერვერია, რომელიც ბიბლიოთეკების ფაილებს ინახავს, რომ მათი გადმოწერა არ დაგჭირდეს." }
      ],
      quiz: [
        { q: { en: "How do you change a Font Awesome icon's size?", ka: "როგორ შევცვალოთ Font Awesome იკონის ზომა?" }, a: ["width", "font-size", "scale", "icon-size"], c: 1, why: { en: "Font icons are text, so `font-size` controls them.", ka: "შრიფტის იკონი ტექსტია, ამიტომ მას `font-size` მართავს." } },
        { q: { en: "Why is SVG sharp at any size?", ka: "რატომ არის SVG ნებისმიერ ზომაზე მკვეთრი?" }, a: [{ en: "It's a vector format", ka: "ის ვექტორული ფორმატია" }, { en: "It has more pixels", ka: "მეტი პიქსელი აქვს" }, { en: "It's compressed", ka: "შეკუმშულია" }], c: 0, why: { en: "Vectors are math (lines, curves), not pixels.", ka: "ვექტორი მათემატიკაა (ხაზები, მრუდები), და არა პიქსელები." } },
        { q: { en: "To recolor an SVG with CSS `fill`, the SVG must be…", ka: "SVG-ის CSS `fill`-ით გადასაღებად SVG უნდა იყოს…" }, a: [{ en: "used in `<img>`", ka: "`<img>`-ში" }, { en: "pasted inline as `<svg>` code", ka: "პირდაპირ ჩასმული `<svg>` კოდით" }, { en: "converted to PNG", ka: "PNG-ად გადაყვანილი" }], c: 1, why: { en: "CSS can only reach SVG code that's part of the page.", ka: "CSS მხოლოდ იმ SVG კოდს წვდება, რომელიც გვერდის ნაწილია." } },
        { q: { en: "Where does the Font Awesome CDN `<link>` go?", ka: "სად იწერება Font Awesome-ის CDN `<link>`?" }, a: ["<head>", { en: "End of `<body>`", ka: "`<body>`-ის ბოლოს" }, { en: "Inside `<i>`", ka: "`<i>`-ის შიგნით" }], c: 0, why: { en: "Stylesheets are linked in the head.", ka: "სტილის ფაილები head-ში უკავშირდება." } }
      ],
      links: [{ t: "Font Awesome", u: "https://fontawesome.com/icons" }, { t: "SVG Repo", u: "https://www.svgrepo.com/" }, { t: "MDN SVG", u: "https://developer.mozilla.org/en-US/docs/Web/SVG" }]
    },

    /* ---------------------------------------------------- 17 */
    {
      id: "head-meta",
      title: { en: "The <head>: meta tags, favicon, SEO", ka: "<head>: მეტა თეგები, favicon, SEO" },
      keywords: "meta description viewport charset favicon og open graph link script title",
      theory: {
        en: [
          "The `<head>` is invisible, but it is very important: it tells the browser, Google and social networks about the page.",
          "- `<meta charset=\"UTF-8\">`: the character encoding\n- `<meta name=\"viewport\" ...>`: makes the page responsive on phones\n- `<title>`: the tab text and the blue link in Google\n- `<meta name=\"description\">`: the grey text under the link in Google results\n- `<link rel=\"icon\">`: the **favicon**, the small icon on the tab\n- `<link rel=\"stylesheet\">`: connects a CSS file",
          "**Open Graph** tags (`og:title`, `og:image`, `og:description`) control the preview card when someone shares your link on Facebook or Messenger.",
          "A `<script>` can go in the head with `defer`, which means \"download now, run after the HTML is ready\". Or it can go at the end of `<body>`."
        ],
        ka: [
          "`<head>` უხილავია, მაგრამ ძალიან მნიშვნელოვანი: ის ბრაუზერს, Google-ს და სოციალურ ქსელებს გვერდის შესახებ უყვება.",
          "- `<meta charset=\"UTF-8\">`: სიმბოლოების კოდირება\n- `<meta name=\"viewport\" ...>`: გვერდს ტელეფონზე ადაპტირებულს ხდის\n- `<title>`: ჩანართის ტექსტი და ლურჯი ბმული Google-ში\n- `<meta name=\"description\">`: ნაცრისფერი ტექსტი ბმულის ქვეშ Google-ის შედეგებში\n- `<link rel=\"icon\">`: **favicon** — პატარა იკონი ჩანართზე\n- `<link rel=\"stylesheet\">`: CSS ფაილს აკავშირებს",
          "**Open Graph** თეგები (`og:title`, `og:image`, `og:description`) აკონტროლებს პრევიუს ბარათს, როცა ვინმე შენს ბმულს Facebook-ზე ან Messenger-ში აზიარებს.",
          "`<script>` შეიძლება head-ში ჩაიწეროს `defer`-ით, რაც ნიშნავს „ახლა ჩამოტვირთე, HTML-ის მზადყოფნის შემდეგ გაუშვი“. ან შეიძლება `<body>`-ის ბოლოს დაიწეროს."
        ]
      },
      code: {
        lang: "html",
        src: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pizza Roma · Tbilisi</title>
  <meta name="description" content="Wood-fired pizza in the center of Tbilisi. Order online.">

  <link rel="icon" href="favicon.png" type="image/png">
  <link rel="stylesheet" href="css/style.css">

  <meta property="og:title" content="Pizza Roma">
  <meta property="og:description" content="Wood-fired pizza in Tbilisi">
  <meta property="og:image" content="https://pizzaroma.ge/share.jpg">

  <script src="js/main.js" defer></script>
</head>`
      },
      explain: [
        { l: "2-3", en: "The two lines every page needs.", ka: "ორი ხაზი, რომელიც ყველა გვერდს სჭირდება." },
        { l: "4", en: "A good title: what + where, under ~60 characters.", ka: "კარგი სათაური: რა + სად, დაახლოებით 60 სიმბოლომდე." },
        { l: "5", en: "Search engines often show this description under your link.", ka: "საძიებო სისტემები ამ აღწერას ხშირად შენი ბმულის ქვეშ აჩვენებენ." },
        { l: "7", en: "The favicon on the browser tab.", ka: "favicon ბრაუზერის ჩანართზე." },
        { l: "8", en: "Connects the external CSS file.", ka: "გარე CSS ფაილს აკავშირებს." },
        { l: "10-12", en: "The preview card for social networks.", ka: "პრევიუს ბარათი სოციალური ქსელებისთვის." },
        { l: "14", en: "`defer` runs the script after the HTML is parsed, so it can find the elements.", ka: "`defer` სკრიპტს HTML-ის წაკითხვის შემდეგ უშვებს, რომ ელემენტები იპოვოს." }
      ],
      practice: [
        {
          task: { en: "Write a title and a meta description for a portfolio page.", ka: "დაწერე title და meta description პორტფოლიოს გვერდისთვის." },
          solution: { lang: "html", src: `<title>Nino Beridze · Front-end Developer</title>
<meta name="description" content="Portfolio of Nino Beridze: websites built with HTML, CSS, JavaScript and Angular.">` }
        },
        {
          task: { en: "Add a favicon `icon.svg` and connect `style.css` from the `css` folder.", ka: "დაამატე favicon `icon.svg` და დააკავშირე `style.css` `css` საქაღალდიდან." },
          solution: { lang: "html", src: `<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/style.css">` }
        },
        {
          task: { en: "Write a complete `<head>` for a Georgian-language news site, including Open Graph tags and a deferred script.", ka: "დაწერე სრული `<head>` ქართულენოვანი საინფორმაციო საიტისთვის, Open Graph თეგებითა და defer სკრიპტით." },
          solution: { lang: "html", src: `<html lang="ka">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ახალი ამბები · დღის მთავარი</title>
  <meta name="description" content="უახლესი ამბები საქართველოდან და მსოფლიოდან.">
  <link rel="icon" href="favicon.png">
  <link rel="stylesheet" href="css/style.css">
  <meta property="og:title" content="ახალი ამბები">
  <meta property="og:image" content="https://example.ge/cover.jpg">
  <script src="js/app.js" defer></script>
</head>` }
        }
      ],
      tips: [
        { t: "do", en: "Give every page its own unique `<title>` and description.", ka: "ყველა გვერდს საკუთარი, უნიკალური `<title>` და აღწერა მიეცი." },
        { t: "dont", en: "A `<script>` in the head *without* `defer` runs before the body exists, so `document.querySelector` finds nothing.", ka: "head-ში `defer`-ის *გარეშე* `<script>` body-ის შექმნამდე ეშვება, ამიტომ `document.querySelector` ვერაფერს პოულობს." },
        { t: "note", en: "Set `lang=\"ka\"` on `<html>` for Georgian pages; it helps translators and screen readers.", ka: "ქართული გვერდებისთვის `<html>`-ზე `lang=\"ka\"` დააყენე; ეს მთარგმნელებს და ეკრანის წამკითხველებს ეხმარება." }
      ],
      quiz: [
        { q: { en: "What is a favicon?", ka: "რა არის favicon?" }, a: [{ en: "The small icon on the browser tab", ka: "პატარა იკონი ბრაუზერის ჩანართზე" }, { en: "A favorite font", ka: "საყვარელი შრიფტი" }, { en: "A bookmark", ka: "სანიშნე" }], c: 0, why: { en: "It's added with `<link rel=\"icon\">`.", ka: "ის `<link rel=\"icon\">`-ით ემატება." } },
        { q: { en: "Which tag controls the gray text under your link in Google?", ka: "რომელი თეგი აკონტროლებს ნაცრისფერ ტექსტს შენი ბმულის ქვეშ Google-ში?" }, a: ["<title>", "<meta name=\"description\">", "<meta charset>", "<h1>"], c: 1, why: { en: "The meta description is the snippet text.", ka: "meta description სწორედ ეს ტექსტია." } },
        { q: { en: "What does `defer` do on a script?", ka: "რას აკეთებს `defer` სკრიპტზე?" }, a: [{ en: "Runs it after the HTML is parsed", ka: "HTML-ის წაკითხვის შემდეგ უშვებს" }, { en: "Never runs it", ka: "არასდროს უშვებს" }, { en: "Runs it twice", ka: "ორჯერ უშვებს" }], c: 0, why: { en: "The download starts immediately; execution waits for the HTML.", ka: "ჩამოტვირთვა ეგრევე იწყება; გაშვება HTML-ს ელოდება." } },
        { q: { en: "Open Graph tags are used by…", ka: "Open Graph თეგებს იყენებს…" }, a: [{ en: "social networks for link previews", ka: "სოციალური ქსელები ბმულის პრევიუსთვის" }, { en: "CSS", ka: "CSS" }, { en: "the database", ka: "მონაცემთა ბაზა" }], c: 0, why: { en: "Facebook, Messenger, LinkedIn read `og:` tags.", ka: "Facebook, Messenger, LinkedIn `og:` თეგებს კითხულობენ." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Webpage_metadata" }, { t: "W3Schools", u: "https://www.w3schools.com/html/html_head.asp" }]
    },

    /* ---------------------------------------------------- 18 */
    {
      id: "accessibility",
      title: { en: "Accessibility basics", ka: "ხელმისაწვდომობის საფუძვლები" },
      keywords: "a11y accessibility aria alt label screen reader contrast keyboard ხელმისაწვდომობა",
      theory: {
        en: [
          "**Accessibility** (a11y) means everyone can use your site, including people who are blind and use a **screen reader**, people who use only a keyboard, and people with low vision or color blindness.",
          "Most of it is just good HTML:\n- `alt` on images\n- a `<label>` for every input\n- headings in the right order\n- semantic tags (`<nav>`, `<main>`, `<button>`)\n- `lang` on `<html>`",
          "Use a real `<button>` for actions, not a `<div>` with a click. A button can be reached with **Tab** and pressed with **Enter/Space** automatically; a div can't.",
          "Make text readable: enough **contrast** between text and background, and never use color as the only signal (e.g. \"fields in red are wrong\": add an icon or text too). `aria-label` gives a name to elements that have no visible text, like an icon button."
        ],
        ka: [
          "**ხელმისაწვდომობა** (accessibility, a11y) ნიშნავს, რომ შენი საიტით ყველას შეუძლია სარგებლობა, მათ შორის უსინათლოებს, რომლებიც **ეკრანის წამკითხველს** იყენებენ, მათ, ვინც მხოლოდ კლავიატურით მუშაობს, და მათ, ვისაც სუსტი მხედველობა ან დალტონიზმი აქვს.",
          "ამის უმეტესობა უბრალოდ კარგი HTML-ია:\n- `alt` სურათებზე\n- `<label>` ყველა ინპუტისთვის\n- სწორი თანმიმდევრობის სათაურები\n- სემანტიკური თეგები (`<nav>`, `<main>`, `<button>`)\n- `lang` `<html>`-ზე",
          "მოქმედებისთვის ნამდვილი `<button>` გამოიყენე და არა `<div>` click-ით. ღილაკზე **Tab**-ით მისვლა და **Enter/Space**-ით დაჭერა ავტომატურად შეიძლება; div-ზე — არა.",
          "ტექსტი წაკითხვადი გახადე: ტექსტსა და ფონს შორის საკმარისი **კონტრასტი**, და ფერი არასდროს იყოს ერთადერთი სიგნალი (მაგ. „წითელი ველები არასწორია“: დაამატე იკონი ან ტექსტიც). `aria-label` სახელს აძლევს ელემენტებს, რომლებსაც ხილული ტექსტი არ აქვთ, მაგალითად იკონიან ღილაკს."
        ]
      },
      code: {
        lang: "html",
        src: `<html lang="ka">
<body>
  <a href="#main" class="skip-link">Skip to content</a>

  <nav aria-label="Main menu">
    <a href="/">Home</a>
  </nav>

  <main id="main">
    <h1>Contact us</h1>
    <img src="office.jpg" alt="Our office with a big window and plants">

    <label for="email">Email</label>
    <input type="email" id="email" aria-describedby="email-help">
    <p id="email-help">We never share your email.</p>

    <button type="button" aria-label="Close dialog">✕</button>
  </main>
</body>
</html>`
      },
      explain: [
        { l: "1", en: "The page language, so the screen reader uses the right pronunciation.", ka: "გვერდის ენა, რომ ეკრანის წამკითხველმა სწორად გამოთქვას." },
        { l: "3", en: "A \"skip link\": keyboard users jump past the menu straight to the content.", ka: "„გამოტოვების ბმული“: კლავიატურის მომხმარებელი მენიუს გამოტოვებს და პირდაპირ კონტენტზე გადადის." },
        { l: "5", en: "`aria-label` names this navigation region.", ka: "`aria-label` ამ ნავიგაციის არეს სახელს არქმევს." },
        { l: "11", en: "A descriptive `alt`.", ka: "აღწერითი `alt`." },
        { l: "13-15", en: "The label is connected; `aria-describedby` also reads the help text.", ka: "label დაკავშირებულია; `aria-describedby` დამხმარე ტექსტსაც წაიკითხავს." },
        { l: "17", en: "An icon-only button gets a readable name with `aria-label`.", ka: "მხოლოდ იკონიან ღილაკს `aria-label` წაკითხვად სახელს აძლევს." }
      ],
      practice: [
        {
          task: { en: "Fix: `<div onclick=\"save()\">Save</div>`", ka: "გაასწორე: `<div onclick=\"save()\">Save</div>`" },
          solution: { lang: "html", src: `<button type="button" onclick="save()">Save</button>` },
          note: { en: "A `<button>` works with the keyboard and screen readers automatically.", ka: "`<button>` კლავიატურასთან და ეკრანის წამკითხველთან ავტომატურად მუშაობს." }
        },
        {
          task: { en: "Navigate any website using only Tab, Shift+Tab and Enter. Write down two problems you find.", ka: "გაიარე ნებისმიერი საიტი მხოლოდ Tab, Shift+Tab და Enter-ით. ჩაიწერე ორი პრობლემა, რომელსაც იპოვი." },
          note: { en: "Typical problems: you can't see which element is focused, menus open only on hover, or a button can't be reached at all.", ka: "ტიპური პრობლემები: არ ჩანს, რომელი ელემენტია ფოკუსში, მენიუ მხოლოდ hover-ზე იხსნება, ან ღილაკამდე საერთოდ ვერ მიდიხარ." }
        },
        {
          task: { en: "Make this form accessible: `<input placeholder=\"Name\"> <span style=\"color:red\">*</span> <div class=\"btn\">Send</div>`", ka: "გახადე ეს ფორმა ხელმისაწვდომი: `<input placeholder=\"Name\"> <span style=\"color:red\">*</span> <div class=\"btn\">Send</div>`" },
          solution: { lang: "html", src: `<label for="name">Name (required)</label>
<input id="name" name="name" required>
<button type="submit">Send</button>` },
          note: { en: "A real label, \"required\" in words (not only a red star), and a real button.", ka: "ნამდვილი label, „სავალდებულო“ სიტყვით (და არა მხოლოდ წითელი ვარსკვლავით) და ნამდვილი ღილაკი." }
        }
      ],
      tips: [
        { t: "do", en: "Never remove the focus outline (`outline: none`) without adding a visible replacement.", ka: "ფოკუსის ჩარჩო (`outline: none`) არასდროს მოაშორო, თუ ხილულ ჩანაცვლებას არ დაამატებ." },
        { t: "do", en: "Check contrast with the Chrome DevTools color picker: it shows a contrast ratio.", ka: "კონტრასტი Chrome DevTools-ის ფერის ამრჩევით შეამოწმე: ის კონტრასტის კოეფიციენტს აჩვენებს." },
        { t: "dont", en: "Don't write `alt=\"image\"` or `alt=\"photo123.jpg\"`: say what's in it.", ka: "ნუ დაწერ `alt=\"image\"` ან `alt=\"photo123.jpg\"`: თქვი, რა არის სურათზე." },
        { t: "note", en: "The first rule of ARIA: if a native HTML element can do it, use the HTML element.", ka: "ARIA-ს პირველი წესი: თუ ამას ჩვეულებრივი HTML ელემენტი აკეთებს, HTML ელემენტი გამოიყენე." }
      ],
      quiz: [
        { q: { en: "Why use `<button>` instead of a clickable `<div>`?", ka: "რატომ გამოვიყენოთ `<button>` დასაჭერი `<div>`-ის ნაცვლად?" }, a: [{ en: "It works with the keyboard and screen readers by default", ka: "ნაგულისხმევად მუშაობს კლავიატურასთან და ეკრანის წამკითხველთან" }, { en: "It's smaller", ka: "უფრო პატარაა" }, { en: "Divs can't be clicked", ka: "div-ზე დაჭერა შეუძლებელია" }], c: 0, why: { en: "Buttons are focusable and respond to Enter/Space.", ka: "ღილაკი ფოკუსირებადია და Enter/Space-ზე რეაგირებს." } },
        { q: { en: "An icon-only \"close\" button needs…", ka: "მხოლოდ იკონიან „დახურვის“ ღილაკს სჭირდება…" }, a: ["aria-label=\"Close\"", "title only", "alt=\"Close\""], c: 0, why: { en: "`aria-label` gives it an accessible name. `alt` is for images.", ka: "`aria-label` მას ხელმისაწვდომ სახელს აძლევს. `alt` სურათებისთვისაა." } },
        { q: { en: "\"Wrong fields are shown in red.\" What's the problem?", ka: "„არასწორი ველები წითლად ჩანს.“ რა არის პრობლემა?" }, a: [{ en: "Color-blind users may not see it", ka: "დალტონიკმა მომხმარებელმა შეიძლება ვერ დაინახოს" }, { en: "Red is not allowed", ka: "წითელი აკრძალულია" }, { en: "No problem", ka: "პრობლემა არ არის" }], c: 0, why: { en: "Color must not be the only signal; add text or an icon.", ka: "ფერი ერთადერთი სიგნალი არ უნდა იყოს; დაამატე ტექსტი ან იკონი." } },
        { q: { en: "What does a screen reader do?", ka: "რას აკეთებს ეკრანის წამკითხველი?" }, a: [{ en: "Reads the page aloud for blind users", ka: "უსინათლოებისთვის გვერდს ხმამაღლა კითხულობს" }, { en: "Takes screenshots", ka: "ეკრანის სურათებს იღებს" }, { en: "Zooms the page", ka: "გვერდს ადიდებს" }], c: 0, why: { en: "It turns the page structure into speech or braille.", ka: "გვერდის სტრუქტურას მეტყველებად ან ბრაილად აქცევს." } }
      ],
      links: [{ t: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML" }, { t: "W3Schools", u: "https://www.w3schools.com/accessibility/" }]
    }
  ]
});
