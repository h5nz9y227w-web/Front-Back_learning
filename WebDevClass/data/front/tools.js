/* =========================================================
   TOOLS — VS Code, Git & GitHub, GitHub Pages, Figma
   Based on class notes (frontend__მასალა, lectures 1, 20, 21)
   ========================================================= */
Course.subject({
  id: "tools",
  track: "front",
  title: { en: "Tools", ka: "ხელსაწყოები" },
  tagline: { en: "VS Code shortcuts, Git & GitHub, publishing a site, Figma.", ka: "VS Code-ის მალსახმობები, Git და GitHub, საიტის გამოქვეყნება, Figma." },
  intro: {
    en: "The tools a front-end developer uses every day. Learn them once and every other subject gets faster.",
    ka: "ხელსაწყოები, რომლებსაც front-end დეველოპერი ყოველდღე იყენებს. ერთხელ ისწავლე და ყველა სხვა საგანი გაგიადვილდება."
  },

  lessons: [
    /* ---------------------------------------------------- 1 */
    {
      id: "vscode",
      title: { en: "VS Code and keyboard shortcuts", ka: "VS Code და კლავიატურის მალსახმობები" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },
      keywords: "shortcut ctrl alt shift emmet live server extension მალსახმობი",
      theory: {
        en: [
          "**VS Code** is the free code editor we use in class. Two extensions make life easier: **Live Server** (opens your page and refreshes it on every save) and **Prettier** (formats code).",
          "Shortcuts save hours. These are the ones from our first lecture (on Mac use Cmd instead of Ctrl, Option instead of Alt):",
          "- `Ctrl + C` / `Ctrl + V`: copy / paste\n- `Ctrl + A`: select everything\n- `Ctrl + D`: select the next identical word (puts a cursor on each one)\n- `Ctrl + Z` / `Ctrl + Y`: undo / redo\n- `Ctrl + F`: find\n- `Alt + Shift + F`: format (fix indentation)\n- `Ctrl + /`: comment or uncomment a line\n- `Alt + Shift + ↓/↑`: duplicate the line down/up\n- `Ctrl + S`: save (if auto-save is off)",
          "**Emmet** is built into VS Code: type `!` + Tab for an HTML skeleton, `ul>li*3` + Tab for a list with three items, `.card` + Tab for `<div class=\"card\"></div>`."
        ],
        ka: [
          "**VS Code** უფასო კოდის რედაქტორია, რომელსაც კლასში ვიყენებთ. ორი გაფართოება ცხოვრებას ამარტივებს: **Live Server** (გვერდს ხსნის და ყოველ შენახვაზე ანახლებს) და **Prettier** (კოდს აფორმატებს).",
          "მალსახმობები საათებს ზოგავს. ესენია ჩვენი პირველი ლექციიდან (Mac-ზე Ctrl-ის ნაცვლად Cmd, Alt-ის ნაცვლად Option):",
          "- `Ctrl + C` / `Ctrl + V`: დაკოპირება / ჩასმა\n- `Ctrl + A`: ყველაფრის მონიშვნა\n- `Ctrl + D`: შემდეგი იგივე სიტყვის მონიშვნა (თითოეულზე კურსორს დგამს)\n- `Ctrl + Z` / `Ctrl + Y`: მოქმედების გაუქმება / დაბრუნება\n- `Ctrl + F`: ძებნა\n- `Alt + Shift + F`: ფორმატირება (ხაზების გასწორება)\n- `Ctrl + /`: ხაზის დაკომენტარება ან კომენტარის მოხსნა\n- `Alt + Shift + ↓/↑`: ხაზის გამრავლება ქვემოთ/ზემოთ\n- `Ctrl + S`: შენახვა (თუ auto-save გამორთულია)",
          "**Emmet** VS Code-ში ჩაშენებულია: დაწერე `!` + Tab HTML ჩონჩხისთვის, `ul>li*3` + Tab სამელემენტიანი სიისთვის, `.card` + Tab — `<div class=\"card\"></div>`-ისთვის."
        ]
      },
      code: {
        lang: "html",
        src: `<!-- Type each Emmet abbreviation, then press Tab -->

<!-- nav>a*3 -->
<nav>
  <a href=""></a>
  <a href=""></a>
  <a href=""></a>
</nav>

<!-- .card>h3+p -->
<div class="card">
  <h3></h3>
  <p></p>
</div>

<!-- ul>li.item$*3 -->
<ul>
  <li class="item1"></li>
  <li class="item2"></li>
  <li class="item3"></li>
</ul>`
      },
      explain: [
        { l: "3", en: "`>` means \"inside\", `*3` means \"three times\".", ka: "`>` ნიშნავს „შიგნით“, `*3` — „სამჯერ“." },
        { l: "10", en: "A word starting with `.` becomes a div with that class; `+` means \"next to\".", ka: "`.`-ით დაწყებული სიტყვა ამ კლასის div-ად იქცევა; `+` ნიშნავს „გვერდით“." },
        { l: "16", en: "`$` is replaced by the number 1, 2, 3…", ka: "`$` იცვლება ნომრით 1, 2, 3…" }
      ],
      practice: [
        {
          task: { en: "Write a paragraph, then duplicate it 4 times with one shortcut.", ka: "დაწერე აბზაცი და ერთი მალსახმობით 4-ჯერ გაამრავლე." },
          note: { en: "Put the cursor on the line and press `Alt + Shift + ↓` four times.", ka: "კურსორი ხაზზე დადგი და 4-ჯერ დააჭირე `Alt + Shift + ↓`." }
        },
        {
          task: { en: "You have `color: red` in 5 places. Change all of them to `color: blue` without retyping each one.", ka: "`color: red` 5 ადგილას გიწერია. ყველა შეცვალე `color: blue`-თი, თითოეულის ხელახლა აკრეფის გარეშე." },
          note: { en: "Double-click `red`, press `Ctrl + D` four more times (5 cursors), then type `blue`. Or use `Ctrl + H` (find & replace).", ka: "ორჯერ დააჭირე `red`-ს, კიდევ 4-ჯერ `Ctrl + D` (5 კურსორი), შემდეგ დაწერე `blue`. ან გამოიყენე `Ctrl + H` (ძებნა და ჩანაცვლება)." }
        },
        {
          task: { en: "With ONE Emmet abbreviation, create a table with a header row of 3 `th` and 2 body rows of 3 `td`.", ka: "ერთი Emmet აბრევიატურით შექმენი ცხრილი: სათაურის სტრიქონი 3 `th`-ით და 2 სტრიქონი 3 `td`-ით." },
          solution: { lang: "html", src: `<!-- table>thead>tr>th*3^^tbody>tr*2>td*3 -->` },
          note: { en: "`^` climbs one level up. `^^` climbs two levels: from `th` back to `table`.", ka: "`^` ერთი დონით ზემოთ ადის. `^^` ორი დონით: `th`-დან ისევ `table`-ზე." }
        }
      ],
      tips: [
        { t: "do", en: "Turn on Auto Save (File → Auto Save) so Live Server always shows your latest code.", ka: "ჩართე Auto Save (File → Auto Save), რომ Live Server ყოველთვის ბოლო კოდს აჩვენებდეს." },
        { t: "do", en: "Learn one new shortcut a week and force yourself to use it.", ka: "ყოველ კვირა ერთი ახალი მალსახმობი ისწავლე და აიძულე თავი, რომ გამოიყენო." },
        { t: "note", en: "`Ctrl + Shift + P` opens the Command Palette: every VS Code command is there.", ka: "`Ctrl + Shift + P` Command Palette-ს ხსნის: VS Code-ის ყველა ბრძანება იქაა." }
      ],
      quiz: [
        { q: { en: "Which shortcut formats (re-indents) the file?", ka: "რომელი მალსახმობი აფორმატებს (ასწორებს) ფაილს?" }, a: ["Ctrl + F", "Alt + Shift + F", "Ctrl + D", "Ctrl + /"], c: 1, why: { en: "Alt + Shift + F = Format Document.", ka: "Alt + Shift + F = Format Document." } },
        { q: { en: "What does `Ctrl + /` do?", ka: "რას აკეთებს `Ctrl + /`?" }, a: [{ en: "Comments the line", ka: "ხაზს აკომენტარებს" }, { en: "Searches", ka: "ეძებს" }, { en: "Saves", ka: "ინახავს" }], c: 0, why: { en: "It toggles a comment in any language.", ka: "ნებისმიერ ენაში კომენტარს რთავს/თიშავს." } },
        { q: { en: "In Emmet, what does `li*4` produce?", ka: "Emmet-ში რას ქმნის `li*4`?" }, a: [{ en: "4 `<li>` elements", ka: "4 `<li>` ელემენტს" }, { en: "One `<li>` with 4 inside", ka: "ერთ `<li>`-ს, შიგნით 4-ით" }, { en: "An error", ka: "შეცდომას" }], c: 0, why: { en: "`*` multiplies.", ka: "`*` ამრავლებს." } },
        { q: { en: "`Ctrl + D` in VS Code…", ka: "`Ctrl + D` VS Code-ში…" }, a: [{ en: "deletes the line", ka: "ხაზს შლის" }, { en: "selects the next identical word", ka: "შემდეგ იგივე სიტყვას მონიშნავს" }, { en: "duplicates the file", ka: "ფაილს ამრავლებს" }], c: 1, why: { en: "Each press adds another cursor on the next match.", ka: "ყოველი დაჭერა შემდეგ დამთხვევაზე ახალ კურსორს ამატებს." } }
      ],
      links: [{ t: "VS Code shortcuts (PDF)", u: "https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf" }, { t: "Emmet cheat sheet", u: "https://docs.emmet.io/cheat-sheet/" }]
    },

    /* ---------------------------------------------------- 2 */
    {
      id: "git-github",
      title: { en: "Git and GitHub", ka: "Git და GitHub" },
      from: { en: "Lecture 20", ka: "ლექცია 20" },
      keywords: "git init add commit push pull remote branch repository repo",
      theory: {
        en: [
          "**Git** is a program that records the history of your code. **GitHub** is a website where we store that history online, share code and work together with other developers.",
          "A **commit** is a saved snapshot of the code, with a message. You can go back to it, compare it, or share it. A **repository (repo)** is a project folder with all its history.",
          "The minimum steps to upload a project (in the terminal, inside the project folder):",
          "- `git init`: start tracking this folder\n- `git add .`: put all changed files in the \"staging area\" (`.` = all files)\n- `git commit -m \"message\"`: save the snapshot (`-m` = message)\n- `git remote add origin <url>`: connect to the GitHub repository\n- `git branch -M main`: name the main branch `main`\n- `git push -u origin main`: upload",
          "After that, the daily loop is just: `git add .` → `git commit -m \"...\"` → `git push`. `push` uploads to GitHub; `pull` downloads from GitHub."
        ],
        ka: [
          "**Git** პროგრამაა, რომელიც კოდის ისტორიას იწერს. **GitHub** ვებ-საიტია, სადაც ამ ისტორიას ონლაინ ვინახავთ, კოდს ვაზიარებთ და სხვა დეველოპერებთან ვთანამშრომლობთ.",
          "**Commit** კოდის შენახული მდგომარეობაა (snapshot) აღწერით. შეგიძლია მასზე დაბრუნდე, შეადარო ან სხვებს გაუზიარო. **Repository (რეპო)** პროექტის საქაღალდეა მთელი ისტორიით.",
          "პროექტის ატვირთვის მინიმალური ნაბიჯები (ტერმინალში, პროექტის საქაღალდეში):",
          "- `git init`: ამ საქაღალდის თვალყურის დევნების დაწყება\n- `git add .`: ყველა შეცვლილი ფაილის staging არეაში დამატება (`.` = ყველა ფაილი)\n- `git commit -m \"message\"`: მდგომარეობის შენახვა (`-m` = message)\n- `git remote add origin <url>`: GitHub-ის რეპოსთან დაკავშირება\n- `git branch -M main`: მთავარ ბრენჩს `main` დაარქვი\n- `git push -u origin main`: ატვირთვა",
          "ამის შემდეგ ყოველდღიური ციკლი მხოლოდ ესაა: `git add .` → `git commit -m \"...\"` → `git push`. `push` GitHub-ზე ტვირთავს; `pull` GitHub-დან ჩამოაქვს."
        ]
      },
      code: {
        lang: "bash",
        src: `# one time: upload a new project
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/your-name/my-site.git
git branch -M main
git push -u origin main

# every day after that
git status
git add .
git commit -m "add navbar"
git push

# get the latest version from GitHub
git pull`
      },
      explain: [
        { l: "2", en: "Creates a hidden `.git` folder: now Git tracks this project.", ka: "ქმნის დამალულ `.git` საქაღალდეს: ახლა Git ამ პროექტს ადევნებს თვალს." },
        { l: "3-4", en: "Stage every file, then save the first snapshot.", ka: "ყველა ფაილს staging-ში ამატებს, შემდეგ პირველ მდგომარეობას ინახავს." },
        { l: "5", en: "\"origin\" is the nickname of your GitHub repo address.", ka: "„origin“ შენი GitHub რეპოს მისამართის მეტსახელია." },
        { l: "7", en: "`-u` remembers the connection, so next time `git push` alone is enough.", ka: "`-u` კავშირს იმახსოვრებს, ამიტომ შემდეგ ჯერზე მხოლოდ `git push` საკმარისია." },
        { l: "10", en: "`git status` shows what changed and what's staged. Run it often.", ka: "`git status` გაჩვენებს, რა შეიცვალა და რა არის staging-ში. ხშირად გაუშვი." },
        { l: "12", en: "A good message says what changed.", ka: "კარგი მესიჯი ამბობს, რა შეიცვალა." }
      ],
      practice: [
        {
          task: { en: "Create a new repo on GitHub and upload a folder with one `index.html`.", ka: "GitHub-ზე შექმენი ახალი რეპო და ატვირთე საქაღალდე ერთი `index.html`-ით." },
          solution: { lang: "bash", src: `git init
git add .
git commit -m "first page"
git remote add origin https://github.com/USER/REPO.git
git branch -M main
git push -u origin main` }
        },
        {
          task: { en: "Change the page title, then save and upload the change.", ka: "შეცვალე გვერდის სათაური, შემდეგ შეინახე და ატვირთე ცვლილება." },
          solution: { lang: "bash", src: `git add .
git commit -m "change page title"
git push` }
        },
        {
          task: { en: "Write three good commit messages for: adding a footer, fixing the mobile menu, changing the main color.", ka: "დაწერე სამი კარგი commit მესიჯი: ფუტერის დამატება, მობილური მენიუს გასწორება, მთავარი ფერის შეცვლა." },
          solution: { lang: "bash", src: `git commit -m "add footer with contacts"
git commit -m "fix mobile menu not closing"
git commit -m "change accent color to indigo"` },
          note: { en: "Short, in the present tense, saying what the commit does.", ka: "მოკლე, აწმყო დროში, ამბობს, რას აკეთებს commit." }
        }
      ],
      tips: [
        { t: "do", en: "Commit small and often. One commit = one logical change.", ka: "ხშირად და პატარა ნაწილებად გააკეთე commit. ერთი commit = ერთი ლოგიკური ცვლილება." },
        { t: "dont", en: "Messages like \"fix\", \"asdf\", \"final final 2\" are useless a week later.", ka: "მესიჯები, როგორიცაა „fix“, „asdf“, „final final 2“, ერთ კვირაში უსარგებლოა." },
        { t: "dont", en: "Never commit passwords or API keys. Use a `.gitignore` file to skip secret and heavy files (like `node_modules`).", ka: "პაროლები ან API გასაღებები არასდროს დააკომიტო. `.gitignore` ფაილით გამოტოვე საიდუმლო და მძიმე ფაილები (მაგ. `node_modules`)." },
        { t: "note", en: "Git works on your computer even offline; GitHub is only needed for `push`/`pull`.", ka: "Git კომპიუტერზე ინტერნეტის გარეშეც მუშაობს; GitHub მხოლოდ `push`/`pull`-ისთვისაა საჭირო." }
      ],
      quiz: [
        { q: { en: "What does `git add .` do?", ka: "რას აკეთებს `git add .`?" }, a: [{ en: "Stages all changed files", ka: "ყველა შეცვლილ ფაილს staging-ში ამატებს" }, { en: "Uploads to GitHub", ka: "GitHub-ზე ტვირთავს" }, { en: "Creates a repo", ka: "რეპოს ქმნის" }], c: 0, why: { en: "`.` = all files in this folder.", ka: "`.` = ამ საქაღალდის ყველა ფაილი." } },
        { q: { en: "Which command uploads your commits to GitHub?", ka: "რომელი ბრძანება ტვირთავს შენს commit-ებს GitHub-ზე?" }, a: ["git pull", "git push", "git commit", "git init"], c: 1, why: { en: "push = up, pull = down.", ka: "push = ზემოთ, pull = ქვემოთ." } },
        { q: { en: "What is a commit?", ka: "რა არის commit?" }, a: [{ en: "A saved snapshot of the code with a message", ka: "კოდის შენახული მდგომარეობა მესიჯით" }, { en: "A GitHub account", ka: "GitHub-ის ანგარიში" }, { en: "A file type", ka: "ფაილის ტიპი" }], c: 0, why: { en: "You can return to any commit later.", ka: "ნებისმიერ commit-ზე მოგვიანებით შეგიძლია დაბრუნდე." } },
        { q: { en: "In `git commit -m \"add navbar\"`, what is `-m`?", ka: "`git commit -m \"add navbar\"`-ში რა არის `-m`?" }, a: ["main", "message", "merge", "mode"], c: 1, why: { en: "`-m` = the commit message follows.", ka: "`-m` = მოყვება commit-ის მესიჯი." } }
      ],
      links: [{ t: "GitHub Docs", u: "https://docs.github.com/en/get-started/start-your-journey/hello-world" }, { t: "Git book", u: "https://git-scm.com/book/en/v2" }]
    },

    /* ---------------------------------------------------- 3 */
    {
      id: "github-pages",
      title: { en: "Publishing a site with GitHub Pages", ka: "საიტის გამოქვეყნება GitHub Pages-ით" },
      from: { en: "Lecture 20", ka: "ლექცია 20" },
      keywords: "github pages deploy hosting publish github.io",
      theory: {
        en: [
          "**GitHub Pages** puts an HTML/CSS/JS site on the internet for free, straight from a GitHub repository.",
          "- Open the repository → **Settings**\n- Find **Pages** in the menu\n- Set **Source** to the `main` branch (folder `/root`)\n- Save",
          "After a minute GitHub gives you a link like `https://username.github.io/repository-name/`. Every `git push` updates the live site automatically.",
          "The home page **must** be called `index.html` and be in the root of the repository. Paths are case-sensitive on the server, so `Images/Logo.PNG` and `images/logo.png` are different files."
        ],
        ka: [
          "**GitHub Pages** HTML/CSS/JS საიტს უფასოდ აქვეყნებს ინტერნეტში, პირდაპირ GitHub რეპოდან.",
          "- გახსენი რეპო → **Settings**\n- მენიუში მოძებნე **Pages**\n- **Source** დააყენე `main` ბრენჩზე (საქაღალდე `/root`)\n- შეინახე",
          "ერთ წუთში GitHub მოგცემს ასეთ ბმულს: `https://username.github.io/repository-name/`. ყოველი `git push` ცოცხალ საიტს ავტომატურად ანახლებს.",
          "მთავარ გვერდს **აუცილებლად** `index.html` უნდა ერქვას და რეპოს ძირში იყოს. სერვერზე მისამართებში დიდ და პატარა ასოებს მნიშვნელობა აქვს, ამიტომ `Images/Logo.PNG` და `images/logo.png` სხვადასხვა ფაილია."
        ]
      },
      code: {
        lang: "bash",
        src: `# project structure that works on GitHub Pages
my-site/
├── index.html        # home page: must be this name, in the root
├── about.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    └── logo.png

# live address:
# https://your-name.github.io/my-site/`
      },
      explain: [
        { l: "3", en: "GitHub Pages opens `index.html` when someone visits the address.", ka: "GitHub Pages `index.html`-ს ხსნის, როცა ვინმე მისამართზე შედის." },
        { l: "5-10", en: "Folders for CSS, JS and images, with lowercase names.", ka: "საქაღალდეები CSS-ის, JS-ის და სურათებისთვის, პატარა ასოებით." },
        { l: "13", en: "The repository name becomes part of the address.", ka: "რეპოს სახელი მისამართის ნაწილი ხდება." }
      ],
      practice: [
        {
          task: { en: "Publish your \"About me\" page with GitHub Pages and send the link to a friend.", ka: "გამოაქვეყნე შენი „ჩემ შესახებ“ გვერდი GitHub Pages-ით და ბმული მეგობარს გაუგზავნე." },
          note: { en: "Settings → Pages → Source: main → Save. Wait 1–2 minutes and refresh.", ka: "Settings → Pages → Source: main → Save. დაელოდე 1–2 წუთს და განაახლე." }
        },
        {
          task: { en: "Your published site shows a 404 page. List two possible reasons.", ka: "გამოქვეყნებული საიტი 404 გვერდს აჩვენებს. ჩამოთვალე ორი შესაძლო მიზეზი." },
          note: { en: "1) The file is called `Index.html` or `home.html` instead of `index.html`. 2) `index.html` is inside a sub-folder, not in the root. Also: Pages isn't enabled yet, or you need to wait a minute.", ka: "1) ფაილს ჰქვია `Index.html` ან `home.html` და არა `index.html`. 2) `index.html` ქვესაქაღალდეშია და არა ძირში. ასევე: Pages ჯერ არ ჩართულა, ან ერთი წუთი უნდა დაელოდო." }
        },
        {
          task: { en: "Images work on your computer but not on GitHub Pages. The code is `<img src=\"Images/Photo.JPG\">` and the file is `images/photo.jpg`. Fix it.", ka: "სურათები კომპიუტერზე ჩანს, GitHub Pages-ზე კი არა. კოდია `<img src=\"Images/Photo.JPG\">`, ფაილი კი — `images/photo.jpg`. გაასწორე." },
          solution: { lang: "html", src: `<img src="images/photo.jpg" alt="...">` },
          note: { en: "Windows ignores letter case, but GitHub's server doesn't.", ka: "Windows დიდ და პატარა ასოებს არ არჩევს, GitHub-ის სერვერი კი არჩევს." }
        }
      ],
      tips: [
        { t: "do", en: "Use only lowercase letters, numbers and hyphens in file names.", ka: "ფაილის სახელებში მხოლოდ პატარა ასოები, ციფრები და დეფისი გამოიყენე." },
        { t: "do", en: "Use relative paths (`css/style.css`), not `C:\\Users\\...` paths.", ka: "გამოიყენე ფარდობითი მისამართები (`css/style.css`) და არა `C:\\Users\\...`." },
        { t: "note", en: "GitHub Pages hosts static sites (HTML/CSS/JS). A C# or SQL back-end needs a different host.", ka: "GitHub Pages სტატიკურ საიტებს (HTML/CSS/JS) მასპინძლობს. C#-ის ან SQL-ის back-end-ს სხვა ჰოსტინგი სჭირდება." }
      ],
      quiz: [
        { q: { en: "What must the home page file be called?", ka: "რა უნდა ერქვას მთავარი გვერდის ფაილს?" }, a: ["home.html", "main.html", "index.html", "start.html"], c: 2, why: { en: "Servers open `index.html` by default.", ka: "სერვერები ნაგულისხმევად `index.html`-ს ხსნიან." } },
        { q: { en: "Where do you turn on GitHub Pages?", ka: "სად ირთვება GitHub Pages?" }, a: ["Repository → Settings → Pages", "Profile → Pages", "Code → Download"], c: 0, why: { en: "It's a per-repository setting.", ka: "ეს თითოეული რეპოს პარამეტრია." } },
        { q: { en: "How do you update the live site?", ka: "როგორ განვაახლოთ ცოცხალი საიტი?" }, a: [{ en: "`git push` the new commit", ka: "ახალი commit-ის `git push`" }, { en: "Re-create the repo", ka: "რეპოს თავიდან შექმნა" }, { en: "Email GitHub", ka: "GitHub-ისთვის მეილის მიწერა" }], c: 0, why: { en: "Pages rebuilds on every push to the chosen branch.", ka: "Pages ყოველ push-ზე თავიდან აწყობს საიტს." } },
        { q: { en: "Can GitHub Pages run a C# back-end?", ka: "შეუძლია GitHub Pages-ს C#-ის back-end-ის გაშვება?" }, a: [{ en: "Yes", ka: "კი" }, { en: "No, only static files", ka: "არა, მხოლოდ სტატიკური ფაილები" }], c: 1, why: { en: "It only serves HTML, CSS, JS and assets.", ka: "ის მხოლოდ HTML, CSS, JS და მედია ფაილებს ემსახურება." } }
      ],
      links: [{ t: "GitHub Pages docs", u: "https://docs.github.com/en/pages/getting-started-with-github-pages" }]
    },

    /* ---------------------------------------------------- 4 */
    {
      id: "figma",
      title: { en: "Figma for developers", ka: "Figma დეველოპერებისთვის" },
      from: { en: "Lecture 21", ka: "ლექცია 21" },
      keywords: "figma design ui ux mockup inspect export css properties",
      theory: {
        en: [
          "**Figma** is a UI/UX design tool that runs in the browser. Designers draw the screens there, and developers turn them into code.",
          "A big advantage: you can find many **free designs** in the Figma Community, and designers often prepare ready **responsive** versions (desktop, tablet, phone), which makes a developer's life much easier.",
          "As a developer you mostly do three things in Figma:\n- **inspect**: click an element and read its CSS (size, color, font, spacing, border-radius) in the right panel (Dev Mode / Inspect)\n- **measure**: hold Alt (Option on Mac) and hover to see distances between elements\n- **export**: select an image or icon and export it as PNG, JPG or SVG at the bottom of the right panel",
          "Copy values exactly (colors as HEX, sizes in px) and you'll get a pixel-perfect page."
        ],
        ka: [
          "**Figma** UI/UX დიზაინის ხელსაწყოა, რომელიც ბრაუზერში მუშაობს. დიზაინერები იქ ეკრანებს ხატავენ, დეველოპერები კი მათ კოდად აქცევენ.",
          "დიდი უპირატესობა: Figma Community-ში ბევრი **უფასო დიზაინი** იპოვე, და დიზაინერები ხშირად მზა **რესპონსიულ** ვერსიებს ამზადებენ (დესკტოპი, ტაბლეტი, ტელეფონი), რაც დეველოპერის ცხოვრებას ძალიან ამარტივებს.",
          "დეველოპერი Figma-ში ძირითადად სამ რამეს აკეთებს:\n- **inspect**: დააჭირე ელემენტს და მარჯვენა პანელში (Dev Mode / Inspect) წაიკითხე მისი CSS (ზომა, ფერი, შრიფტი, დაშორებები, border-radius)\n- **გაზომვა**: დააჭირე Alt-ს (Mac-ზე Option) და მაუსი მიიტანე, რომ ელემენტებს შორის მანძილი დაინახო\n- **export**: მონიშნე სურათი ან იკონი და მარჯვენა პანელის ბოლოში PNG, JPG ან SVG ფორმატით გადმოწერე",
          "მნიშვნელობები ზუსტად გადაიტანე (ფერები HEX-ით, ზომები px-ით) და pixel-perfect გვერდს მიიღებ."
        ]
      },
      code: {
        lang: "css",
        src: `/* Values copied from Figma's Inspect panel for a "card" */
.card {
  width: 320px;
  padding: 24px;
  border-radius: 16px;
  background: #FFFFFF;
  box-shadow: 0px 4px 24px rgba(0, 0, 0, 0.08);
}

.card h3 {
  font-family: "Inter", sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
  color: #1C1C22;
}`
      },
      explain: [
        { l: "3-4", en: "Width and inner spacing come from the frame's size and padding.", ka: "სიგანე და შიდა დაშორება ჩარჩოს ზომიდან და padding-იდან მოდის." },
        { l: "5", en: "Figma shows corner radius as \"radius\": same as `border-radius`.", ka: "Figma კუთხის მომრგვალებას „radius“-ად აჩვენებს: ეს `border-radius`-ია." },
        { l: "7", en: "\"Drop shadow\" in Figma becomes `box-shadow` in CSS.", ka: "Figma-ს „Drop shadow“ CSS-ში `box-shadow` ხდება." },
        { l: "11-15", en: "Text properties map one-to-one to CSS font properties.", ka: "ტექსტის თვისებები CSS-ის შრიფტის თვისებებს ზუსტად ემთხვევა." }
      ],
      practice: [
        {
          task: { en: "Open any free landing page in Figma Community and write down the main color, the heading font and its size.", ka: "Figma Community-ში გახსენი ნებისმიერი უფასო ლენდინგი და ჩაიწერე მთავარი ფერი, სათაურის შრიფტი და მისი ზომა." },
          note: { en: "Click the heading, then read the Typography section of the right panel.", ka: "დააჭირე სათაურს და წაიკითხე მარჯვენა პანელის Typography განყოფილება." }
        },
        {
          task: { en: "Export the logo from that design as SVG and one photo as JPG (2x).", ka: "გადმოწერე იმ დიზაინიდან ლოგო SVG-ად და ერთი ფოტო JPG-ად (2x)." },
          note: { en: "Select the layer → Export (bottom of the right panel) → choose the format and size → Export.", ka: "მონიშნე ფენა → Export (მარჯვენა პანელის ბოლოში) → აირჩიე ფორმატი და ზომა → Export." }
        },
        {
          task: { en: "Rebuild one card from that design in HTML/CSS using the exact values from Inspect.", ka: "ააწყე ამ დიზაინიდან ერთი ბარათი HTML/CSS-ით, Inspect-ის ზუსტი მნიშვნელობებით." },
          note: { en: "Compare your result with the design side by side; adjust until they match.", ka: "შენი შედეგი დიზაინს გვერდიგვერდ შეადარე და ასწორე, სანამ არ დაემთხვევა." }
        }
      ],
      tips: [
        { t: "do", en: "Export icons as SVG and photos as JPG/WebP.", ka: "იკონები SVG-ად გადმოწერე, ფოტოები კი JPG/WebP-ად." },
        { t: "dont", en: "Don't copy Figma's auto-generated CSS blindly (lots of `position: absolute`). Use the values, but build the layout with Flexbox/Grid.", ka: "Figma-ს ავტომატურ CSS-ს (ბევრი `position: absolute`) ბრმად ნუ დააკოპირებ. მნიშვნელობები გამოიყენე, განლაგება კი Flexbox/Grid-ით ააწყე." },
        { t: "note", en: "Fonts used in the design must also be added to your site (Google Fonts or @font-face).", ka: "დიზაინში გამოყენებული შრიფტები შენს საიტზეც უნდა დაამატო (Google Fonts ან @font-face)." }
      ],
      quiz: [
        { q: { en: "Where do you read an element's CSS values in Figma?", ka: "სად წავიკითხოთ ელემენტის CSS მნიშვნელობები Figma-ში?" }, a: [{ en: "The Inspect / Dev Mode panel on the right", ka: "მარჯვენა Inspect / Dev Mode პანელში" }, { en: "The layers list", ka: "ფენების სიაში" }, { en: "The comments", ka: "კომენტარებში" }], c: 0, why: { en: "Inspect shows sizes, colors, fonts and code.", ka: "Inspect აჩვენებს ზომებს, ფერებს, შრიფტებს და კოდს." } },
        { q: { en: "Best export format for an icon?", ka: "საუკეთესო ფორმატი იკონის გადმოსაწერად?" }, a: ["JPG", "SVG", "GIF", "BMP"], c: 1, why: { en: "SVG stays sharp at any size.", ka: "SVG ნებისმიერ ზომაზე მკვეთრი რჩება." } },
        { q: { en: "How do you see the distance between two elements?", ka: "როგორ დავინახოთ ორ ელემენტს შორის მანძილი?" }, a: [{ en: "Select one, hold Alt/Option and hover the other", ka: "მონიშნე ერთი, დააჭირე Alt/Option და მეორეზე მიიტანე მაუსი" }, { en: "Use a ruler on the screen", ka: "ეკრანზე სახაზავი გამოიყენე" }, { en: "Export both", ka: "ორივე გადმოწერე" }], c: 0, why: { en: "Figma draws red measurement lines.", ka: "Figma წითელ საზომ ხაზებს ხატავს." } }
      ],
      links: [{ t: "Figma Dev Mode", u: "https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode" }, { t: "Figma Community", u: "https://www.figma.com/community" }]
    }
  ]
});
