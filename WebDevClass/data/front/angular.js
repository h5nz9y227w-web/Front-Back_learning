/* =========================================================
   ANGULAR — Front-end track
   Based on class notes (frontend__მასალა, Angular lectures 1–16)
   + angular.dev for the gaps. Template: data/_template.js
   ========================================================= */
Course.subject({
  id: "angular",
  track: "front",
  title: { en: "Angular", ka: "Angular" },
  tagline: { en: "Components, bindings, routing, services, RxJS, signals, forms.", ka: "კომპონენტები, binding, routing, სერვისები, RxJS, signal-ები, ფორმები." },
  intro: {
    en: "Angular is a framework for building large single-page applications from **components**. We follow the class: from `ng new` to signals and reactive forms.",
    ka: "Angular ფრეიმვორკია, რომლითაც დიდ ერთგვერდიან აპლიკაციებს **კომპონენტებისგან** ვაწყობთ. კლასს მივყვებით: `ng new`-დან signal-ებამდე და reactive ფორმებამდე."
  },

  lessons: [
    /* ---------------------------------------------------- 1 */
    {
      id: "setup",
      title: { en: "Angular CLI and a new project", ka: "Angular CLI და ახალი პროექტი" },
      from: { en: "Angular lecture 1", ka: "Angular ლექცია 1" },
      keywords: "ng new ng serve ng s -o npm install node_modules cli setup",
      theory: {
        en: [
          "**Angular** is a framework (made by Google) for building single-page applications (SPA): the page never fully reloads; Angular swaps components as you navigate.",
          "We work with the **Angular CLI** (`ng`). Install Node.js first, then once: `npm install -g @angular/cli`. Create a project: `ng new project_name` (on Mac/Linux you may need `sudo`).",
          "The questions during creation, as we chose in class:\n- CSS or SCSS → **SCSS**\n- SSR (Server Side Rendering) → **No**\n- Zoneless application → **No**",
          "Run the site with `ng s -o` (`ng` = angular, `s` = serve, `-o` = open the browser automatically). It runs at `http://localhost:4200` and reloads on every save.",
          "**Sending a project**: delete the `node_modules/` folder (it's huge), zip and send. After downloading, run `npm i` to download node_modules again."
        ],
        ka: [
          "**Angular** ფრეიმვორკია (Google-ის შექმნილი) ერთგვერდიანი აპლიკაციების (SPA) ასაწყობად: გვერდი არასდროს გადაიტვირთება მთლიანად; ნავიგაციისას Angular კომპონენტებს ცვლის.",
          "ვმუშაობთ **Angular CLI**-ით (`ng`). ჯერ Node.js დააყენე, შემდეგ ერთხელ: `npm install -g @angular/cli`. პროექტის შექმნა: `ng new პროექტის_სახელი` (Mac/Linux-ზე შეიძლება `sudo` დაგჭირდეს).",
          "შექმნისას დასმული კითხვები, როგორც კლასში ავირჩიეთ:\n- CSS ან SCSS → **SCSS**\n- SSR (Server Side Rendering) → **No**\n- Zoneless application → **No**",
          "საიტის გაშვება: `ng s -o` (`ng` = angular, `s` = serve, `-o` = ბრაუზერის ავტომატურად გახსნა). ის `http://localhost:4200`-ზე ეშვება და ყოველ შენახვაზე ახლდება.",
          "**პროექტის გაგზავნა**: წაშალე `node_modules/` საქაღალდე (ძალიან დიდია), დაზიპე და გააგზავნე. გადმოწერის შემდეგ გაუშვი `npm i`, რომ node_modules თავიდან ჩამოიტვირთოს."
        ]
      },
      code: {
        lang: "bash",
        src: `# once per computer
npm install -g @angular/cli

# create a project (Mac/Linux: sudo ng new ...)
ng new my-shop
#  ? Which stylesheet format?          → SCSS
#  ? Server-Side Rendering (SSR)?      → No
#  ? Zoneless application?             → No

cd my-shop
ng s -o        # ng serve --open → http://localhost:4200

# after downloading a project without node_modules
npm i`
      },
      explain: [
        { l: "2", en: "Installs the `ng` command globally.", ka: "`ng` ბრძანებას გლობალურად აყენებს." },
        { l: "5", en: "Creates the folder with a ready project.", ka: "მზა პროექტით საქაღალდეს ქმნის." },
        { l: "6-8", en: "The answers we use in class.", ka: "პასუხები, რომლებსაც კლასში ვიყენებთ." },
        { l: "10-11", en: "Go into the folder and start the dev server.", ka: "საქაღალდეში შედი და dev სერვერი გაუშვი." },
        { l: "14", en: "Re-installs all dependencies from package.json.", ka: "package.json-იდან ყველა დამოკიდებულებას თავიდან აყენებს." }
      ],
      practice: [
        {
          task: { en: "Create a project called `hello-angular` with SCSS and open it in the browser.", ka: "შექმენი პროექტი `hello-angular` SCSS-ით და ბრაუზერში გახსენი." },
          solution: { lang: "bash", src: `ng new hello-angular
cd hello-angular
ng s -o` }
        },
        {
          task: { en: "In `src/app/app.html`, delete the default content and write your own `<h1>`. Watch the browser update.", ka: "`src/app/app.html`-ში წაშალე ნაგულისხმევი კონტენტი და დაწერე შენი `<h1>`. ნახე, როგორ განახლდება ბრაუზერი." },
          note: { en: "The dev server rebuilds and refreshes automatically when you save.", ka: "dev სერვერი შენახვისას ავტომატურად აწყობს და ანახლებს." }
        },
        {
          task: { en: "A classmate sent you a zip without `node_modules`. `ng s` fails with \"Cannot find module\". What do you do?", ka: "კლასელმა გამოგიგზავნა zip `node_modules`-ის გარეშე. `ng s` შეცდომას იძლევა „Cannot find module“. რას გააკეთებ?" },
          note: { en: "Open the folder in the terminal and run `npm i` first, then `ng s -o`.", ka: "ტერმინალში საქაღალდე გახსენი და ჯერ `npm i` გაუშვი, შემდეგ `ng s -o`." }
        }
      ],
      tips: [
        { t: "do", en: "Keep the terminal with `ng s` open: compile errors appear there and in the browser.", ka: "`ng s`-იანი ტერმინალი ღია გქონდეს: კომპილაციის შეცდომები იქ და ბრაუზერში ჩანს." },
        { t: "dont", en: "Never send or commit `node_modules` (`.gitignore` already excludes it).", ka: "`node_modules` არასდროს გააგზავნო ან დააკომიტო (`.gitignore` მას უკვე გამორიცხავს)." },
        { t: "note", en: "Stop the server with Ctrl + C in the terminal.", ka: "სერვერი ტერმინალში Ctrl + C-ით გააჩერე." }
      ],
      quiz: [
        { q: { en: "What does `ng s -o` do?", ka: "რას აკეთებს `ng s -o`?" }, a: [{ en: "Starts the dev server and opens the browser", ka: "dev სერვერს უშვებს და ბრაუზერს ხსნის" }, { en: "Creates a new project", ka: "ახალ პროექტს ქმნის" }, { en: "Installs Angular", ka: "Angular-ს აყენებს" }], c: 0, why: { en: "s = serve, -o = open.", ka: "s = serve, -o = open." } },
        { q: { en: "Before sending a project, which folder do you delete?", ka: "პროექტის გაგზავნამდე რომელ საქაღალდეს შლი?" }, a: ["src", "node_modules", "public"], c: 1, why: { en: "It's huge and can be restored with `npm i`.", ka: "ძალიან დიდია და `npm i`-ით აღდგება." } },
        { q: { en: "Default dev address?", ka: "ნაგულისხმევი dev მისამართი?" }, a: ["localhost:3000", "localhost:4200", "localhost:8080"], c: 1, why: { en: "Angular uses port 4200.", ka: "Angular 4200 პორტს იყენებს." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/tools/cli/setup-local" }]
    },

    /* ---------------------------------------------------- 2 */
    {
      id: "structure",
      title: { en: "Project structure", ka: "პროექტის სტრუქტურა" },
      keywords: "src app main.ts index.html app.ts app.html app.scss app.config.ts app.routes.ts angular.json package.json public",
      theory: {
        en: [
          "The important files of a new project:\n- `src/index.html`: the only real HTML page; it contains `<app-root>`\n- `src/main.ts`: the starting point; it boots the root component `App`\n- `src/styles.scss`: global styles for the whole app\n- `src/app/app.ts`, `app.html`, `app.scss`: the root component (logic, template, styles)\n- `src/app/app.config.ts`: app-wide providers (router, HttpClient…)\n- `src/app/app.routes.ts`: the routes (pages)\n- `public/`: images and files served as they are\n- `angular.json`, `package.json`: project settings and dependencies",
          "Modern Angular uses **standalone components**: each component lists what it needs in its own `imports: []`. No NgModules are required.",
          "Every component lives in its own folder with 3–4 files: `.ts` (logic), `.html` (template), `.scss` (styles), and `.spec.ts` (tests)."
        ],
        ka: [
          "ახალი პროექტის მნიშვნელოვანი ფაილები:\n- `src/index.html`: ერთადერთი ნამდვილი HTML გვერდი; შეიცავს `<app-root>`-ს\n- `src/main.ts`: საწყისი წერტილი; root კომპონენტს `App` უშვებს\n- `src/styles.scss`: გლობალური სტილები მთელი აპლიკაციისთვის\n- `src/app/app.ts`, `app.html`, `app.scss`: root კომპონენტი (ლოგიკა, შაბლონი, სტილი)\n- `src/app/app.config.ts`: აპლიკაციის დონის provider-ები (router, HttpClient…)\n- `src/app/app.routes.ts`: მარშრუტები (გვერდები)\n- `public/`: სურათები და ფაილები, რომლებიც ისე იგზავნება, როგორც არის\n- `angular.json`, `package.json`: პროექტის პარამეტრები და დამოკიდებულებები",
          "თანამედროვე Angular **standalone კომპონენტებს** იყენებს: თითოეული კომპონენტი საჭირო ნაწილებს თავის `imports: []`-ში ჩამოთვლის. NgModule-ები საჭირო არ არის.",
          "ყოველი კომპონენტი საკუთარ საქაღალდეში ცხოვრობს 3–4 ფაილით: `.ts` (ლოგიკა), `.html` (შაბლონი), `.scss` (სტილი) და `.spec.ts` (ტესტები)."
        ]
      },
      code: {
        lang: "ts",
        src: `// src/main.ts — the app starts here
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig);

// src/app/app.config.ts — app-wide providers
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient()]
};

// src/app/app.ts — the root component
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}`
      },
      explain: [
        { l: "6", en: "Starts the root component with the app configuration.", ka: "root კომპონენტს აპლიკაციის კონფიგურაციით უშვებს." },
        { l: "14-16", en: "Router and HttpClient are provided once for the whole app.", ka: "Router და HttpClient მთელი აპლიკაციისთვის ერთხელ ეწოდება." },
        { l: "22-27", en: "The `@Component` decorator: its HTML tag name, imports, template and style files.", ka: "`@Component` დეკორატორი: მისი HTML თეგის სახელი, იმპორტები, შაბლონი და სტილის ფაილები." },
        { l: "23", en: "`app-root` matches `<app-root>` in index.html.", ka: "`app-root` ემთხვევა index.html-ის `<app-root>`-ს." }
      ],
      practice: [
        {
          task: { en: "Find the file where you'd put a style for the whole app (e.g. body font).", ka: "იპოვე ფაილი, სადაც მთელი აპლიკაციის სტილს (მაგ. body-ს შრიფტს) ჩაწერდი." },
          note: { en: "`src/styles.scss`.", ka: "`src/styles.scss`." }
        },
        {
          task: { en: "Put `logo.png` in `public/` and show it in `app.html`.", ka: "ჩასვი `logo.png` `public/`-ში და `app.html`-ში აჩვენე." },
          solution: { lang: "html", src: `<img src="logo.png" alt="Logo" width="120">` },
          note: { en: "Files in `public/` are served from the site root.", ka: "`public/`-ის ფაილები საიტის ძირიდან ემსახურება." }
        },
        {
          task: { en: "Explain in two sentences how `index.html`, `main.ts` and `app.ts` work together.", ka: "ორ წინადადებაში ახსენი, როგორ მუშაობენ ერთად `index.html`, `main.ts` და `app.ts`." },
          note: { en: "index.html has an empty `<app-root>`. main.ts boots the App component (selector `app-root`), which fills that tag with its template.", ka: "index.html-ს ცარიელი `<app-root>` აქვს. main.ts App კომპონენტს (selector `app-root`) უშვებს, რომელიც ამ თეგს თავისი შაბლონით ავსებს." }
        }
      ],
      tips: [
        { t: "do", en: "Keep one component per folder; the CLI does this for you.", ka: "თითო კომპონენტი თითო საქაღალდეში; CLI ამას თავად აკეთებს." },
        { t: "dont", en: "Don't edit `node_modules` or `angular.json` unless you know why.", ka: "`node_modules`-ს ან `angular.json`-ს ნუ შეცვლი, თუ არ იცი, რატომ." },
        { t: "note", en: "Older projects/tutorials use `app.component.ts` names and NgModules; the ideas are the same.", ka: "ძველ პროექტებსა და გაკვეთილებში `app.component.ts` სახელები და NgModule-ებია; იდეა იგივეა." }
      ],
      quiz: [
        { q: { en: "Where does an Angular app start?", ka: "საიდან იწყება Angular აპლიკაცია?" }, a: ["main.ts", "app.html", "styles.scss"], c: 0, why: { en: "main.ts bootstraps the root component.", ka: "main.ts root კომპონენტს უშვებს." } },
        { q: { en: "Where are app-wide providers like the router set?", ka: "სად ყენდება აპლიკაციის დონის provider-ები, მაგ. router?" }, a: ["app.config.ts", "index.html", "app.scss"], c: 0, why: { en: "providers: [provideRouter(routes), ...].", ka: "providers: [provideRouter(routes), ...]." } },
        { q: { en: "In standalone components, where do you list what a component uses?", ka: "standalone კომპონენტებში სად ჩამოთვლი, რას იყენებს კომპონენტი?" }, a: [{ en: "In its `imports: []`", ka: "მის `imports: []`-ში" }, { en: "In index.html", ka: "index.html-ში" }, { en: "In package.json", ka: "package.json-ში" }], c: 0, why: { en: "Each component imports its own dependencies.", ka: "თითოეული კომპონენტი საკუთარ დამოკიდებულებებს აიმპორტებს." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/reference/configs/file-structure" }]
    },

    /* ---------------------------------------------------- 3 */
    {
      id: "components",
      title: { en: "Components", ka: "კომპონენტები" },
      from: { en: "Angular lecture 1", ka: "Angular ლექცია 1" },
      keywords: "component ng g c generate selector template styleUrl app-",
      theory: {
        en: [
          "A **component** is a reusable piece of the UI: a navbar, a product card, a page. It has a TypeScript class (data and logic), an HTML template and its own styles.",
          "Create one with the CLI: `ng g c component_name` (`g` = generate, `c` = component). It makes a folder with `.ts`, `.html`, `.scss` and `.spec.ts` files.",
          "The `selector` is the component's HTML tag. To show the component inside another one: write its tag in the parent's template (`<app-navbar></app-navbar>`) **and** add its class to the parent's `imports: []`.",
          "Component styles are **scoped**: `.title` in `navbar.scss` affects only the navbar, never other components."
        ],
        ka: [
          "**კომპონენტი** UI-ის მრავალჯერადი ნაწილია: ნავბარი, პროდუქტის ბარათი, გვერდი. მას აქვს TypeScript კლასი (მონაცემები და ლოგიკა), HTML შაბლონი და საკუთარი სტილი.",
          "შექმნა CLI-ით: `ng g c component_name` (`g` = generate, `c` = component). ქმნის საქაღალდეს `.ts`, `.html`, `.scss` და `.spec.ts` ფაილებით.",
          "`selector` კომპონენტის HTML თეგია. კომპონენტის სხვაში საჩვენებლად: მშობლის შაბლონში მისი თეგი ჩაწერე (`<app-navbar></app-navbar>`) **და** მისი კლასი მშობლის `imports: []`-ში დაამატე.",
          "კომპონენტის სტილი **იზოლირებულია**: `navbar.scss`-ში `.title` მხოლოდ ნავბარზე მოქმედებს და სხვა კომპონენტებზე არასდროს."
        ]
      },
      code: {
        lang: "ts",
        src: `// terminal:  ng g c navbar

// src/app/navbar/navbar.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  siteName = 'My Shop';
}

// src/app/navbar/navbar.html
// <nav><strong>{{ siteName }}</strong> <a href="#">Home</a></nav>

// src/app/app.ts
import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [Navbar],
  template: \`<app-navbar></app-navbar>
             <h1>Welcome</h1>\`
})
export class App {}`
      },
      explain: [
        { l: "1", en: "The CLI creates the navbar folder and files.", ka: "CLI ნავბარის საქაღალდეს და ფაილებს ქმნის." },
        { l: "7", en: "The tag we'll use: `<app-navbar>`.", ka: "თეგი, რომელსაც გამოვიყენებთ: `<app-navbar>`." },
        { l: "11-13", en: "The class holds the component's data.", ka: "კლასი კომპონენტის მონაცემებს ინახავს." },
        { l: "20", en: "Import the class into the parent file.", ka: "კლასის იმპორტი მშობელ ფაილში." },
        { l: "24", en: "…and list it in the parent's `imports`.", ka: "…და ჩამოთვალე მშობლის `imports`-ში." },
        { l: "25-26", en: "An inline `template` instead of a separate file: fine for tiny components.", ka: "ჩაწერილი `template` ცალკე ფაილის ნაცვლად: პატარა კომპონენტებისთვის კარგია." }
      ],
      practice: [
        {
          task: { en: "Generate a `footer` component and show it at the bottom of `app.html`.", ka: "დააგენერირე `footer` კომპონენტი და `app.html`-ის ბოლოში აჩვენე." },
          solution: { lang: "ts", src: `// ng g c footer
// app.ts
import { Footer } from './footer/footer';
@Component({ selector: 'app-root', imports: [Footer], templateUrl: './app.html' })
export class App {}
// app.html:  <app-footer></app-footer>` }
        },
        {
          task: { en: "Show the same `product-card` component three times on a page.", ka: "გვერდზე ერთი და იგივე `product-card` კომპონენტი სამჯერ აჩვენე." },
          solution: { lang: "html", src: `<app-product-card></app-product-card>
<app-product-card></app-product-card>
<app-product-card></app-product-card>` },
          note: { en: "Reuse is the point of components. Next lessons show how to give each card different data (input()).", ka: "კომპონენტების აზრი სწორედ მრავალჯერადობაა. შემდეგ გაკვეთილებში ვნახავთ, როგორ მივცეთ თითოეულ ბარათს განსხვავებული მონაცემი (input())." }
        },
        {
          task: { en: "You get the error \"'app-footer' is not a known element\". What did you forget?", ka: "იღებ შეცდომას „'app-footer' is not a known element“. რა დაგავიწყდა?" },
          note: { en: "To add `Footer` to the parent component's `imports: []` (and import it at the top of the file).", ka: "`Footer`-ის მშობელი კომპონენტის `imports: []`-ში დამატება (და ფაილის თავში იმპორტი)." }
        }
      ],
      tips: [
        { t: "do", en: "Split the UI into small components with one job each.", ka: "UI პატარა კომპონენტებად დაყავი, თითოეულს ერთი საქმით." },
        { t: "dont", en: "Component names with spaces or capitals in `ng g c`: use `product-card`.", ka: "`ng g c`-ში სფეისიანი ან დიდასოიანი სახელები: გამოიყენე `product-card`." },
        { t: "note", en: "`ng g c pages/home` creates the component inside a `pages` folder.", ka: "`ng g c pages/home` კომპონენტს `pages` საქაღალდეში ქმნის." }
      ],
      quiz: [
        { q: { en: "Which command creates a component?", ka: "რომელი ბრძანება ქმნის კომპონენტს?" }, a: ["ng new c", "ng g c name", "ng create name"], c: 1, why: { en: "generate component.", ka: "generate component." } },
        { q: { en: "What is the `selector`?", ka: "რა არის `selector`?" }, a: [{ en: "The component's HTML tag", ka: "კომპონენტის HTML თეგი" }, { en: "A CSS selector", ka: "CSS სელექტორი" }, { en: "The file name", ka: "ფაილის სახელი" }], c: 0, why: { en: "e.g. `app-navbar` → `<app-navbar>`.", ka: "მაგ. `app-navbar` → `<app-navbar>`." } },
        { q: { en: "Do styles in `navbar.scss` affect other components?", ka: "მოქმედებს `navbar.scss`-ის სტილი სხვა კომპონენტებზე?" }, a: [{ en: "No, they're scoped", ka: "არა, იზოლირებულია" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "Use styles.scss for global styles.", ka: "გლობალური სტილისთვის styles.scss გამოიყენე." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/essentials/components" }]
    },

    /* ---------------------------------------------------- 4 */
    {
      id: "typescript",
      title: { en: "TypeScript for Angular: types, interfaces, enum", ka: "TypeScript Angular-ისთვის: ტიპები, interface, enum" },
      from: { en: "Angular lectures 2, 5", ka: "Angular ლექციები 2, 5" },
      keywords: "typescript type string number boolean interface enum ng g e definite assignment ! optional ? union",
      theory: {
        en: [
          "Angular is written in **TypeScript**: JavaScript plus **types**. Types catch mistakes before the code runs: `price: number = 10;` then `price = \"ten\"` is an error in the editor.",
          "Basic types: `string`, `number`, `boolean`, `string[]` (array of strings), `any` (anything, avoid it). Union: `string | null`. Optional property: `phone?: string`.",
          "An **interface** describes the shape of an object: which fields and which types. When we pass objects between components or get them from an API, both sides should know the same structure.",
          "An **enum** is like an object of named constants whose values we can't change: `UserRole.Admin`. Create one with `ng g e enum_name`. `variable!: type;` creates a variable without a value yet: the `!` promises TypeScript that it will be set later."
        ],
        ka: [
          "Angular **TypeScript**-ზეა დაწერილი: JavaScript + **ტიპები**. ტიპები შეცდომებს კოდის გაშვებამდე იჭერს: `price: number = 10;` და შემდეგ `price = \"ten\"` რედაქტორში შეცდომაა.",
          "ძირითადი ტიპები: `string`, `number`, `boolean`, `string[]` (სტრინგების მასივი), `any` (ნებისმიერი, მოერიდე). Union: `string | null`. არჩევითი თვისება: `phone?: string`.",
          "**interface** ობიექტის ფორმას აღწერს: რა ველები და რა ტიპის. როცა ობიექტებს კომპონენტებს შორის ვაწვდით ან API-დან ვიღებთ, ორივე მხარემ ერთი სტრუქტურა უნდა იცოდეს.",
          "**enum** ობიექტს ჰგავს სახელიანი მუდმივებით, რომელთა value-ს ვერ შევცვლით: `UserRole.Admin`. შექმნა: `ng g e enum_name`. `variable!: type;` ქმნის ცვლადს ჯერ მნიშვნელობის გარეშე: `!` TypeScript-ს პირდება, რომ მოგვიანებით მიენიჭება."
        ]
      },
      code: {
        lang: "ts",
        src: `// user.ts (an interface)
export interface User {
  name: string;
  age: number;
  email?: string;          // optional
}

// user-role.ts  (ng g e user-role)
export enum UserRole {
  Guest = 'GUEST',
  Member = 'MEMBER',
  Admin = 'ADMIN',
  Ceo = 'CEO'
}

// in a component
import { User } from './user';
import { UserRole } from './user-role';

export class Profile {
  title: string = 'Profile';
  likes: number = 0;
  isOnline: boolean = true;
  tags: string[] = ['angular', 'scss'];
  user: User = { name: 'Andro', age: 21 };
  mateRole: UserRole = UserRole.Admin;
  selectedId!: number;           // will be set later
  error: string | null = null;   // union type
}`
      },
      explain: [
        { l: "2-6", en: "The User shape: two required fields and one optional (`?`).", ka: "User-ის ფორმა: ორი სავალდებულო და ერთი არჩევითი (`?`) ველი." },
        { l: "9-14", en: "Named constants. In templates and code we write `UserRole.Admin`, not the raw string.", ka: "სახელიანი მუდმივები. შაბლონსა და კოდში ვწერთ `UserRole.Admin`-ს და არა უბრალო სტრინგს." },
        { l: "21-25", en: "Typed properties of a component.", ka: "კომპონენტის ტიპიზებული თვისებები." },
        { l: "26", en: "The enum used as a type and a value.", ka: "enum ტიპადაც და მნიშვნელობადაც გამოიყენება." },
        { l: "27", en: "`!:` = \"trust me, it will get a value\" (definite assignment).", ka: "`!:` = „მენდე, მნიშვნელობას მიიღებს“ (definite assignment)." }
      ],
      practice: [
        {
          task: { en: "Write an interface `Product` with id (number), title (string), price (number) and inStock (boolean).", ka: "დაწერე interface `Product` id-ით (number), title-ით (string), price-ით (number) და inStock-ით (boolean)." },
          solution: { lang: "ts", src: `export interface Product {
  id: number;
  title: string;
  price: number;
  inStock: boolean;
}` }
        },
        {
          task: { en: "Create an enum `OrderStatus` with New, Shipped, Delivered, Cancelled.", ka: "შექმენი enum `OrderStatus`: New, Shipped, Delivered, Cancelled." },
          solution: { lang: "ts", src: `export enum OrderStatus {
  New = 'New',
  Shipped = 'Shipped',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled'
}` }
        },
        {
          task: { en: "Type a component property `products` as an array of `Product`, start it empty, and write a method `addProduct(p: Product): void`.", ka: "კომპონენტის თვისება `products` `Product`-ების მასივად ტიპიზე, ცარიელით დაიწყე და დაწერე მეთოდი `addProduct(p: Product): void`." },
          solution: { lang: "ts", src: `products: Product[] = [];

addProduct(p: Product): void {
  this.products.push(p);
}` }
        }
      ],
      tips: [
        { t: "do", en: "Create interfaces for API data: autocomplete starts working everywhere.", ka: "API-ს მონაცემებისთვის interface-ები შექმენი: autocomplete ყველგან ამუშავდება." },
        { t: "dont", en: "Avoid `any`: it turns TypeScript's protection off.", ka: "`any`-ს მოერიდე: TypeScript-ის დაცვას თიშავს." },
        { t: "note", en: "Types disappear when compiled; the browser runs plain JavaScript.", ka: "კომპილაციისას ტიპები ქრება; ბრაუზერი ჩვეულებრივ JavaScript-ს უშვებს." }
      ],
      quiz: [
        { q: { en: "What does an interface describe?", ka: "რას აღწერს interface?" }, a: [{ en: "The shape of an object", ka: "ობიექტის ფორმას" }, { en: "A component's style", ka: "კომპონენტის სტილს" }, { en: "A route", ka: "მარშრუტს" }], c: 0, why: { en: "Field names and their types.", ka: "ველების სახელებს და ტიპებს." } },
        { q: { en: "What does `?` mean in `email?: string`?", ka: "რას ნიშნავს `?` `email?: string`-ში?" }, a: [{ en: "Optional field", ka: "არჩევითი ველი" }, { en: "Unknown type", ka: "უცნობი ტიპი" }, { en: "Nullable only", ka: "მხოლოდ null" }], c: 0, why: { en: "The object may not have it.", ka: "ობიექტს შეიძლება არ ჰქონდეს." } },
        { q: { en: "Which command creates an enum file?", ka: "რომელი ბრძანება ქმნის enum ფაილს?" }, a: ["ng g c", "ng g e", "ng g s"], c: 1, why: { en: "e = enum (c = component, s = service).", ka: "e = enum (c = component, s = service)." } },
        { q: { en: "`selectedId!: number;` — the `!` means…", ka: "`selectedId!: number;` — `!` ნიშნავს…" }, a: [{ en: "It will be assigned later", ka: "მოგვიანებით მიენიჭება" }, { en: "It's NOT a number", ka: "რიცხვი არ არის" }, { en: "It's private", ka: "private-ია" }], c: 0, why: { en: "Definite assignment assertion.", ka: "Definite assignment assertion." } }
      ],
      links: [{ t: "TypeScript handbook", u: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html" }]
    },

    /* ---------------------------------------------------- 5 */
    {
      id: "interpolation-property",
      title: { en: "Interpolation and property binding", ka: "Interpolation და property binding" },
      from: { en: "Angular lectures 1, 3", ka: "Angular ლექციები 1, 3" },
      keywords: "interpolation {{ }} property binding [src] [style.color] [disabled] one-way binding",
      theory: {
        en: [
          "**Binding** connects the component's TypeScript data to the HTML template. When the data changes, Angular updates the page automatically.",
          "**Text interpolation** `{{ variable }}` prints a value inside text: `<p>{{ userName }}</p>`. You can use simple expressions: `{{ price * 2 }}`, `{{ age >= 18 ? 'adult' : 'teen' }}`.",
          "**Property binding** `[property]=\"expression\"` sets an HTML property from data: `<img [src]=\"imageLink\">`, `<button [disabled]=\"isLoading\">`, `<h1 [style.color]=\"age >= 18 ? 'green' : 'red'\">`.",
          "Both are **one-way** (data → view). The square brackets mean \"the value is an expression\", not plain text: `src=\"imageLink\"` would literally use the word \"imageLink\"."
        ],
        ka: [
          "**Binding** კომპონენტის TypeScript მონაცემებს HTML შაბლონთან აკავშირებს. როცა მონაცემი იცვლება, Angular გვერდს ავტომატურად ანახლებს.",
          "**Text interpolation** `{{ variable }}` მნიშვნელობას ტექსტში ბეჭდავს: `<p>{{ userName }}</p>`. შეიძლება მარტივი გამოსახულებებიც: `{{ price * 2 }}`, `{{ age >= 18 ? 'adult' : 'teen' }}`.",
          "**Property binding** `[property]=\"გამოსახულება\"` HTML თვისებას მონაცემიდან აყენებს: `<img [src]=\"imageLink\">`, `<button [disabled]=\"isLoading\">`, `<h1 [style.color]=\"age >= 18 ? 'green' : 'red'\">`.",
          "ორივე **ცალმხრივია** (one-way: მონაცემი → ხედი). კვადრატული ფრჩხილები ნიშნავს „მნიშვნელობა გამოსახულებაა“ და არა უბრალო ტექსტი: `src=\"imageLink\"` სიტყვასიტყვით სიტყვა „imageLink“-ს გამოიყენებდა."
        ]
      },
      code: {
        lang: "html",
        src: `<!-- profile.ts:
  userName = 'Mate';
  age = 17;
  imageLink = 'https://picsum.photos/200';
  isLoading = false;
-->

<h2>Hello, {{ userName }}!</h2>
<p>Next year you'll be {{ age + 1 }}</p>

<img [src]="imageLink" [alt]="userName + ' photo'">

<h1 [style.color]="age >= 18 ? 'green' : 'red'">{{ age }}</h1>

<button [disabled]="isLoading">Save</button>`
      },
      explain: [
        { l: "8", en: "Interpolation prints the value of `userName`.", ka: "Interpolation `userName`-ის მნიშვნელობას ბეჭდავს." },
        { l: "9", en: "Simple math is allowed inside `{{ }}`.", ka: "`{{ }}`-ში მარტივი გამოთვლა დაშვებულია." },
        { l: "11", en: "`[src]` and `[alt]` take their values from the component.", ka: "`[src]` და `[alt]` მნიშვნელობებს კომპონენტიდან იღებს." },
        { l: "13", en: "A style bound to a condition: red because 17 < 18.", ka: "პირობაზე მიბმული სტილი: წითელი, რადგან 17 < 18." },
        { l: "15", en: "The button is disabled while `isLoading` is true.", ka: "ღილაკი გამორთულია, სანამ `isLoading` true-ა." }
      ],
      practice: [
        {
          task: { en: "Show a `title` property in an `<h1>` and the current year with `new Date().getFullYear()` stored in a property.", ka: "აჩვენე `title` თვისება `<h1>`-ში და მიმდინარე წელი, `new Date().getFullYear()` თვისებაში შენახული." },
          solution: { lang: "html", src: `<!-- ts: title = 'Shop'; year = new Date().getFullYear(); -->
<h1>{{ title }}</h1>
<footer>&copy; {{ year }}</footer>` }
        },
        {
          task: { en: "Bind an image's `src` and `width` to properties.", ka: "სურათის `src` და `width` თვისებებს მიაბი." },
          solution: { lang: "html", src: `<!-- ts: photo = 'cat.jpg'; size = 150; -->
<img [src]="photo" [width]="size" alt="Cat">` }
        },
        {
          task: { en: "Show a price; if `discount` > 0, show the discounted price in green, otherwise the normal price in black.", ka: "აჩვენე ფასი; თუ `discount` > 0, ფასდაკლებული ფასი მწვანედ, თორემ ჩვეულებრივი ფასი შავად." },
          solution: { lang: "html", src: `<!-- ts: price = 100; discount = 20; -->
<p [style.color]="discount > 0 ? 'green' : 'black'">
  {{ discount > 0 ? price - discount : price }} ₾
</p>` }
        }
      ],
      tips: [
        { t: "do", en: "Keep template expressions short; move logic into a method or getter.", ka: "შაბლონის გამოსახულებები მოკლე შეინარჩუნე; ლოგიკა მეთოდში ან getter-ში გადაიტანე." },
        { t: "dont", en: "`src=\"{{ img }}\"` works, but `[src]=\"img\"` is the Angular way for properties.", ka: "`src=\"{{ img }}\"` მუშაობს, მაგრამ თვისებებისთვის Angular-ის გზა `[src]=\"img\"`-ია." },
        { t: "note", en: "Strings inside a binding need single quotes: `[style.color]=\"'red'\"`.", ka: "binding-ში სტრინგს ერთმაგი ბრჭყალები სჭირდება: `[style.color]=\"'red'\"`." }
      ],
      quiz: [
        { q: { en: "How do you print a component property in text?", ka: "როგორ დავბეჭდოთ კომპონენტის თვისება ტექსტში?" }, a: ["{{ name }}", "[name]", "(name)", "${name}"], c: 0, why: { en: "Double curly braces = interpolation.", ka: "ორმაგი ფიგურული ფრჩხილები = interpolation." } },
        { q: { en: "Which is property binding?", ka: "რომელია property binding?" }, a: ["(src)=\"img\"", "[src]=\"img\"", "{{src}}"], c: 1, why: { en: "Square brackets bind a property.", ka: "კვადრატული ფრჩხილები თვისებას აბამს." } },
        { q: { en: "Interpolation and property binding are…", ka: "Interpolation და property binding არის…" }, a: [{ en: "one-way (data → view)", ka: "ცალმხრივი (მონაცემი → ხედი)" }, { en: "two-way", ka: "ორმხრივი" }], c: 0, why: { en: "Two-way needs [( )].", ka: "ორმხრივს [( )] სჭირდება." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/templates/binding" }]
    },

    /* ---------------------------------------------------- 6 */
    {
      id: "event-binding",
      title: { en: "Event binding", ka: "Event binding" },
      from: { en: "Angular lectures 1, 3", ka: "Angular ლექციები 1, 3" },
      keywords: "event binding (click) (mouseenter) (input) $event method handler",
      theory: {
        en: [
          "**Event binding** `(event)=\"method()\"` runs component code when something happens in the template: `<button (click)=\"changeText()\">`. It's Angular's version of `addEventListener`.",
          "Any DOM event works: `(click)`, `(mouseenter)`, `(mouseleave)`, `(input)`, `(keyup.enter)`, `(submit)`…",
          "`$event` passes the event object to the method: `(input)=\"onType($event)\"`. For input fields we often read `($event.target as HTMLInputElement).value`, but two-way binding (next lesson) is simpler.",
          "When the method changes a property, the template updates automatically: no `querySelector`, no `textContent`."
        ],
        ka: [
          "**Event binding** `(event)=\"method()\"` კომპონენტის კოდს უშვებს, როცა შაბლონში რამე ხდება: `<button (click)=\"changeText()\">`. ეს Angular-ის `addEventListener`-ია.",
          "ნებისმიერი DOM მოვლენა მუშაობს: `(click)`, `(mouseenter)`, `(mouseleave)`, `(input)`, `(keyup.enter)`, `(submit)`…",
          "`$event` მეთოდს event ობიექტს გადასცემს: `(input)=\"onType($event)\"`. ველებიდან ხშირად ვკითხულობთ `($event.target as HTMLInputElement).value`-ს, მაგრამ two-way binding (შემდეგი გაკვეთილი) უფრო მარტივია.",
          "როცა მეთოდი თვისებას ცვლის, შაბლონი ავტომატურად ახლდება: არც `querySelector`, არც `textContent`."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component } from '@angular/core';

@Component({
  selector: 'app-status',
  template: \`
    <p>{{ status }}</p>
    <button (click)="statusChange()">Click me</button>
    <button (mouseenter)="hovered = true" (mouseleave)="hovered = false">Hover me</button>
    @if (hovered) { <span>👋</span> }

    <input (keyup.enter)="search($event)" placeholder="Search + Enter">
  \`
})
export class Status {
  status = 'offline';
  hovered = false;

  statusChange() {
    this.status = this.status === 'offline' ? 'online' : 'offline';
  }

  search(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    console.log('Searching for', value);
  }
}`
      },
      explain: [
        { l: "7", en: "A click calls the component method.", ka: "დაჭერა კომპონენტის მეთოდს იძახებს." },
        { l: "8", en: "Short statements can be written directly in the template.", ka: "მოკლე ბრძანებები შეიძლება პირდაპირ შაბლონში დაიწეროს." },
        { l: "11", en: "`keyup.enter` fires only when Enter is released; `$event` goes to the method.", ka: "`keyup.enter` მხოლოდ Enter-ის აშვებისას ხდება; `$event` მეთოდს გადაეცემა." },
        { l: "18-20", en: "Changing `status` re-renders the `<p>` automatically.", ka: "`status`-ის შეცვლა `<p>`-ს ავტომატურად ხელახლა ასახავს." },
        { l: "22-25", en: "Reading the input's text from the event object.", ka: "input-ის ტექსტის event ობიექტიდან წაკითხვა." }
      ],
      practice: [
        {
          task: { en: "Make a counter: a number and a + button.", ka: "შექმენი მთვლელი: რიცხვი და + ღილაკი." },
          solution: { lang: "html", src: `<!-- ts: count = 0; -->
<p>{{ count }}</p>
<button (click)="count = count + 1">+</button>` }
        },
        {
          task: { en: "A button \"Show details\" toggles a boolean `open` and the button text changes to \"Hide details\".", ka: "ღილაკი „Show details“ boolean `open`-ს გადართავს და ღილაკის ტექსტი „Hide details“-ად იცვლება." },
          solution: { lang: "html", src: `<button (click)="open = !open">{{ open ? 'Hide' : 'Show' }} details</button>
@if (open) { <p>Details here…</p> }` }
        },
        {
          task: { en: "Write a method `addTask(title: string)` that pushes to a `tasks` array, called when the user presses Enter in an input; then clear the input.", ka: "დაწერე მეთოდი `addTask(title: string)`, რომელიც `tasks` მასივში ამატებს და input-ში Enter-ზე იძახება; შემდეგ input გაასუფთავე." },
          solution: { lang: "html", src: `<input #box (keyup.enter)="addTask(box.value); box.value = ''">
<ul>
  @for (t of tasks; track $index) { <li>{{ t }}</li> }
</ul>
<!-- ts:
tasks: string[] = [];
addTask(title: string) {
  if (title.trim()) this.tasks.push(title.trim());
} -->` },
          note: { en: "`#box` is a template reference variable: it points to the input element.", ka: "`#box` შაბლონის reference ცვლადია: input ელემენტზე მიუთითებს." }
        }
      ],
      tips: [
        { t: "do", en: "Name handler methods by what they do: `addToCart()`, `toggleMenu()`.", ka: "დამმუშავებელ მეთოდებს მოქმედების მიხედვით დაარქვი: `addToCart()`, `toggleMenu()`." },
        { t: "dont", en: "`(click)=\"save\"` (without parentheses) does nothing. Write `save()`.", ka: "`(click)=\"save\"` (ფრჩხილების გარეშე) არაფერს აკეთებს. დაწერე `save()`." },
        { t: "note", en: "Round brackets ( ) = events going out; square [ ] = data coming in.", ka: "მრგვალი ( ) = გამავალი მოვლენები; კვადრატული [ ] = შემომავალი მონაცემები." }
      ],
      quiz: [
        { q: { en: "Which is event binding?", ka: "რომელია event binding?" }, a: ["[click]=\"go()\"", "(click)=\"go()\"", "{{click}}"], c: 1, why: { en: "Round brackets for events.", ka: "მოვლენებისთვის მრგვალი ფრჩხილები." } },
        { q: { en: "What is `$event`?", ka: "რა არის `$event`?" }, a: [{ en: "The DOM event object", ka: "DOM event ობიექტი" }, { en: "A component", ka: "კომპონენტი" }, { en: "An Observable", ka: "Observable" }], c: 0, why: { en: "Angular passes the native event.", ka: "Angular ნამდვილ მოვლენას გადასცემს." } },
        { q: { en: "After a method changes a property used in `{{ }}`, you must…", ka: "მას შემდეგ, რაც მეთოდი `{{ }}`-ში გამოყენებულ თვისებას ცვლის, საჭიროა…" }, a: [{ en: "do nothing; Angular updates the view", ka: "არაფერი; Angular ხედს თავად ანახლებს" }, { en: "call querySelector", ka: "querySelector-ის გამოძახება" }, { en: "reload the page", ka: "გვერდის გადატვირთვა" }], c: 0, why: { en: "That's data binding.", ka: "ეს data binding-ია." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/templates/event-listeners" }]
    },

    /* ---------------------------------------------------- 7 */
    {
      id: "two-way",
      title: { en: "Two-way binding: ngModel", ka: "Two-way binding: ngModel" },
      from: { en: "Angular lecture 3", ka: "Angular ლექცია 3" },
      keywords: "two-way binding ngModel FormsModule ngModelChange banana in a box [( )]",
      theory: {
        en: [
          "**Two-way binding** keeps an input and a property in sync both ways: typing changes the property, and changing the property changes the input. The syntax `[(ngModel)]` is nicknamed \"banana in a box\".",
          "It needs `FormsModule`: import it from `@angular/forms` and add it to the component's `imports: []`.",
          "We can bind to fields of an object (`[(ngModel)]=\"user.name\"`) to collect a whole form into one object.",
          "`(ngModelChange)` runs a method on **every value change**. Pass `$event` so the method receives the new value: `(ngModelChange)=\"showInConsole($event)\"`."
        ],
        ka: [
          "**Two-way binding** input-სა და თვისებას ორივე მიმართულებით სინქრონში ინახავს: წერა თვისებას ცვლის, თვისების შეცვლა კი input-ს. სინტაქსს `[(ngModel)]` მეტსახელად „ბანანი ყუთში“ (banana in a box) ჰქვია.",
          "მას `FormsModule` სჭირდება: დააიმპორტე `@angular/forms`-იდან და კომპონენტის `imports: []`-ში დაამატე.",
          "შეგვიძლია ობიექტის ველებზე მივაბათ (`[(ngModel)]=\"user.name\"`), რომ მთელი ფორმა ერთ ობიექტში შევაგროვოთ.",
          "`(ngModelChange)` მეთოდს value-ს **ყოველ შეცვლაზე** უშვებს. გადაეცი `$event`, რომ მეთოდმა ახალი მნიშვნელობა მიიღოს: `(ngModelChange)=\"showInConsole($event)\"`."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  template: \`
    <input type="text" [(ngModel)]="username">
    <p>Your username is {{ username }}</p>

    <form>
      <input [(ngModel)]="user.name" name="name" placeholder="Name">
      <input [(ngModel)]="user.lastname" name="lastname" placeholder="Lastname">
      <input type="email" [(ngModel)]="user.email" name="email" placeholder="Email">
      <button type="button" (click)="showInfo()">Click me</button>
    </form>

    <input [(ngModel)]="firstName" (ngModelChange)="showInConsole($event)">
  \`
})
export class Register {
  username = '';
  user = { name: '', lastname: '', email: '' };
  firstName = '';

  showInfo() { console.log(this.user); }
  showInConsole(info: string) { console.log('current value is:', info); }
}`
      },
      explain: [
        { l: "2, 6", en: "Import FormsModule and add it to imports, or ngModel won't work.", ka: "დააიმპორტე FormsModule და imports-ში დაამატე, თორემ ngModel არ იმუშავებს." },
        { l: "8-9", en: "Typing updates `username`, and the paragraph shows it live.", ka: "წერა `username`-ს ანახლებს და აბზაცი მას ცოცხლად აჩვენებს." },
        { l: "12-14", en: "Each input is bound to a field of `user`. Inside a `<form>`, ngModel needs a `name`.", ka: "თითოეული input `user`-ის ველზეა მიბმული. `<form>`-ში ngModel-ს `name` სჭირდება." },
        { l: "18", en: "`ngModelChange` calls the method with the new value on every change.", ka: "`ngModelChange` ყოველ ცვლილებაზე მეთოდს ახალი მნიშვნელობით იძახებს." }
      ],
      practice: [
        {
          task: { en: "Bind an input to `city` and show \"You live in …\" under it.", ka: "მიაბი input `city`-ს და მის ქვეშ აჩვენე „You live in …“." },
          solution: { lang: "html", src: `<input [(ngModel)]="city">
<p>You live in {{ city }}</p>` }
        },
        {
          task: { en: "Make a \"reset\" button that sets `username` to an empty string, and watch the input clear.", ka: "შექმენი „reset“ ღილაკი, რომელიც `username`-ს ცარიელ სტრინგს ანიჭებს, და ნახე, როგორ სუფთავდება input." },
          solution: { lang: "html", src: `<input [(ngModel)]="username">
<button (click)="username = ''">Reset</button>` },
          note: { en: "That's the \"other way\" of two-way binding: property → input.", ka: "ეს two-way binding-ის „მეორე მიმართულებაა“: თვისება → input." }
        },
        {
          task: { en: "Build a live temperature converter: one input for °C bound with ngModel, and show °F = C × 9/5 + 32 below.", ka: "ააწყე ტემპერატურის ცოცხალი გადამყვანი: ერთი input °C-სთვის ngModel-ით და ქვემოთ აჩვენე °F = C × 9/5 + 32." },
          solution: { lang: "html", src: `<!-- ts: celsius = 0; -->
<input type="number" [(ngModel)]="celsius"> °C
<p>{{ celsius * 9 / 5 + 32 }} °F</p>` }
        }
      ],
      tips: [
        { t: "do", en: "Give every ngModel inside a `<form>` a `name` attribute.", ka: "`<form>`-ში ყოველ ngModel-ს `name` ატრიბუტი მიეცი." },
        { t: "dont", en: "\"Can't bind to 'ngModel'\" error = FormsModule is missing from imports.", ka: "შეცდომა „Can't bind to 'ngModel'“ = imports-ში FormsModule აკლია." },
        { t: "note", en: "`[(x)]` is a shortcut for `[x]=\"v\" (xChange)=\"v = $event\"`.", ka: "`[(x)]` არის `[x]=\"v\" (xChange)=\"v = $event\"`-ის მოკლე ჩანაწერი." }
      ],
      quiz: [
        { q: { en: "Which module does `ngModel` need?", ka: "რომელი მოდული სჭირდება `ngModel`-ს?" }, a: ["HttpClientModule", "FormsModule", "RouterModule"], c: 1, why: { en: "From @angular/forms.", ka: "@angular/forms-იდან." } },
        { q: { en: "Which syntax is two-way binding?", ka: "რომელი სინტაქსია two-way binding?" }, a: ["[ngModel]", "(ngModel)", "[(ngModel)]"], c: 2, why: { en: "Banana in a box: [( )].", ka: "ბანანი ყუთში: [( )]." } },
        { q: { en: "What does `(ngModelChange)` do?", ka: "რას აკეთებს `(ngModelChange)`?" }, a: [{ en: "Runs a method on each value change", ka: "ყოველ ცვლილებაზე მეთოდს უშვებს" }, { en: "Submits the form", ka: "ფორმას აგზავნის" }, { en: "Resets the input", ka: "input-ს ასუფთავებს" }], c: 0, why: { en: "Pass $event to get the value.", ka: "მნიშვნელობისთვის $event გადაეცი." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/templates/two-way-binding" }]
    },

    /* ---------------------------------------------------- 8 */
    {
      id: "control-flow",
      title: { en: "@if, @for, @switch", ka: "@if, @for, @switch" },
      from: { en: "Angular lecture 4", ka: "Angular ლექცია 4" },
      keywords: "@if @else @for track $index @empty @switch @case @default @let ngIf ngFor ng-template CommonModule",
      theory: {
        en: [
          "Control-flow blocks show or repeat HTML based on data.",
          "`@if (condition) { … } @else { … }`: shows a block only when the condition is true.",
          "`@for (item of items; track item.id) { … } @empty { … }`: repeats a block for every item (like JS `forEach`). `track` helps Angular update the DOM correctly when items are added or removed, without re-creating everything. `@empty` shows when the array is empty. Inside, `$index` is the position.",
          "`@switch (value) { @case ('a') { … } @default { … } }`: picks one block. `@let city = person.address.city;` creates a local template variable.",
          "The **old syntax** `*ngIf` / `*ngFor` (with `<ng-template #else>` for else) still exists in older projects. It needs `CommonModule`. The `ng` directives are now deprecated in favor of the new blocks."
        ],
        ka: [
          "კონტროლის ბლოკები HTML-ს მონაცემების მიხედვით აჩვენებს ან იმეორებს.",
          "`@if (პირობა) { … } @else { … }`: ბლოკს მხოლოდ მაშინ აჩვენებს, როცა პირობა true-ა.",
          "`@for (item of items; track item.id) { … } @empty { … }`: ბლოკს მასივის თითოეულ ელემენტზე იმეორებს (როგორც JS-ის `forEach`). `track` Angular-ს ეხმარება, ელემენტის დამატების ან წაშლისას DOM სწორად განაახლოს ყველაფრის თავიდან შექმნის გარეშე. `@empty` ჩანს, როცა მასივი ცარიელია. შიგნით `$index` პოზიციაა.",
          "`@switch (value) { @case ('a') { … } @default { … } }`: ერთ ბლოკს ირჩევს. `@let city = person.address.city;` შაბლონის ლოკალურ ცვლადს ქმნის.",
          "**ძველი სინტაქსი** `*ngIf` / `*ngFor` (else-ისთვის `<ng-template #else>`-ით) ძველ პროექტებში ჯერ კიდევ გვხვდება. მას `CommonModule` სჭირდება. `ng` დირექტივები ახლა deprecated-ია და ახალი ბლოკები სჯობს."
        ]
      },
      code: {
        lang: "html",
        src: `@if (payment) {
  <p>Product visible</p>
} @else {
  <p>You need to pay</p>
}

@for (product of products; track product.id; let i = $index) {
  <p>{{ i + 1 }}. {{ product.name }} - {{ product.price }} ₾</p>
} @empty {
  <p>No products available</p>
}

@for (person of people; track person.id) {
  @let city = person.address.city;
  <p>{{ person.name }} lives in {{ city }}</p>
}

@switch (season) {
  @case ('spring') { <p>🌱 Spring</p> }
  @case ('summer') { <p>☀️ Summer</p> }
  @default { <p>Unknown season</p> }
}

<!-- old syntax (needs CommonModule) -->
<p *ngIf="payment; else notPaid">Product visible</p>
<ng-template #notPaid><p>You need to pay</p></ng-template>
<div *ngFor="let product of products">{{ product.name }}</div>`
      },
      explain: [
        { l: "1-5", en: "Shows one of two paragraphs depending on `payment`.", ka: "`payment`-ის მიხედვით ორი აბზაციდან ერთს აჩვენებს." },
        { l: "7-11", en: "Repeats for every product, numbered with `$index`; `@empty` handles an empty list.", ka: "ყოველ პროდუქტზე მეორდება, `$index`-ით დანომრილი; `@empty` ცარიელ სიას ამუშავებს." },
        { l: "14", en: "`@let` saves a long path into a short local name.", ka: "`@let` გრძელ გზას მოკლე ლოკალურ სახელში ინახავს." },
        { l: "18-22", en: "Exactly one case is shown.", ka: "ზუსტად ერთი case ჩანს." },
        { l: "25-27", en: "The same ideas in the old `*ngIf`/`*ngFor` syntax.", ka: "იგივე იდეები ძველი `*ngIf`/`*ngFor` სინტაქსით." }
      ],
      practice: [
        {
          task: { en: "Show \"Welcome back!\" if `isLoggedIn`, otherwise a Login button.", ka: "აჩვენე „Welcome back!“, თუ `isLoggedIn`, თორემ Login ღილაკი." },
          solution: { lang: "html", src: `@if (isLoggedIn) {
  <p>Welcome back!</p>
} @else {
  <button>Login</button>
}` }
        },
        {
          task: { en: "List `students: string[]` with numbers, and show \"No students\" when empty.", ka: "ჩამოთვალე `students: string[]` ნომრებით და ცარიელის შემთხვევაში აჩვენე „No students“." },
          solution: { lang: "html", src: `@for (s of students; track $index) {
  <p>{{ $index + 1 }}. {{ s }}</p>
} @empty {
  <p>No students</p>
}` }
        },
        {
          task: { en: "From `products` with `inStock`, list them; show \"Sold out\" in red for those not in stock, and a status label with @switch on `product.category` (food/tech/other).", ka: "`inStock`-იანი `products` ჩამოთვალე; მარაგში არარსებულისთვის წითლად აჩვენე „Sold out“, და @switch-ით სტატუსი `product.category`-ს მიხედვით (food/tech/other)." },
          solution: { lang: "html", src: `@for (p of products; track p.id) {
  <div class="product">
    <h3>{{ p.name }}</h3>
    @if (!p.inStock) { <span style="color: red">Sold out</span> }
    @switch (p.category) {
      @case ('food') { <small>🍕 Food</small> }
      @case ('tech') { <small>💻 Tech</small> }
      @default { <small>Other</small> }
    }
  </div>
}` }
        }
      ],
      tips: [
        { t: "do", en: "Track by a unique id (`track p.id`) when items have one; `$index` is fine for simple lists.", ka: "თუ ელემენტებს უნიკალური id აქვთ, მით აკონტროლე (`track p.id`); მარტივი სიებისთვის `$index`-იც კარგია." },
        { t: "dont", en: "Mixing old and new syntax in one template makes it confusing: pick the new blocks.", ka: "ერთ შაბლონში ძველი და ახალი სინტაქსის შერევა დამაბნეველია: ახალი ბლოკები აირჩიე." },
        { t: "note", en: "New blocks need no imports; `*ngIf`/`*ngFor` need CommonModule (or NgIf/NgFor).", ka: "ახალ ბლოკებს იმპორტი არ სჭირდება; `*ngIf`/`*ngFor`-ს CommonModule (ან NgIf/NgFor) სჭირდება." }
      ],
      quiz: [
        { q: { en: "Which block shows content when a list is empty?", ka: "რომელი ბლოკი აჩვენებს კონტენტს, როცა სია ცარიელია?" }, a: ["@else", "@empty", "@default", "@none"], c: 1, why: { en: "@empty belongs to @for.", ka: "@empty @for-ს ეკუთვნის." } },
        { q: { en: "Why is `track` needed in @for?", ka: "რატომ სჭირდება @for-ს `track`?" }, a: [{ en: "To update the DOM efficiently when items change", ka: "ელემენტების ცვლილებისას DOM-ის ეფექტურად განსაახლებლად" }, { en: "To sort the list", ka: "სიის დასალაგებლად" }, { en: "It's optional decoration", ka: "არჩევითი დეკორაციაა" }], c: 0, why: { en: "Angular knows which element is which.", ka: "Angular-მა იცის, რომელი ელემენტი რომელია." } },
        { q: { en: "What does the old `*ngIf` need?", ka: "რა სჭირდება ძველ `*ngIf`-ს?" }, a: ["CommonModule", "FormsModule", "nothing"], c: 0, why: { en: "From @angular/common.", ka: "@angular/common-იდან." } },
        { q: { en: "Inside @for, the current position is…", ka: "@for-ში მიმდინარე პოზიციაა…" }, a: ["$index", "$i", "index()", "$position"], c: 0, why: { en: "$index starts at 0.", ka: "$index 0-დან იწყება." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/templates/control-flow" }]
    },

    /* ---------------------------------------------------- 9 */
    {
      id: "ngstyle-ngclass",
      title: { en: "ngStyle, ngClass, [style], [class]", ka: "ngStyle, ngClass, [style], [class]" },
      from: { en: "Angular lecture 7", ka: "Angular ლექცია 7" },
      keywords: "ngStyle ngClass [class.x] [style.x] dynamic class style getter camelCase",
      theory: {
        en: [
          "**ngStyle** sets styles from the `.ts` code based on some logic. CSS properties are written in **camelCase** (`fontSize`, not `font-size`).",
          "**ngClass** adds or removes classes dynamically: it's Angular's version of `classList`. The object syntax `{ 'class-name': condition }` adds each class whose condition is true.",
          "Best practices from class:\n- one style to change → `[style.color]=\"myColor\"`\n- several styles → `[ngStyle]`\n- one class → `[class.myClass]=\"condition\"`\n- several classes switching → `[ngClass]`",
          "A class added with ngClass does nothing if it isn't defined in the CSS/SCSS file. A **getter** (`get tempColour()`) is handy for computed values: in the template it's used like a normal property."
        ],
        ka: [
          "**ngStyle** ელემენტს სტილს `.ts` კოდიდან, რაღაც ლოგიკაზე დაყრდნობით უწერს. CSS თვისებები **camelCase**-ით იწერება (`fontSize` და არა `font-size`).",
          "**ngClass** კლასებს დინამიკურად ამატებს ან აშორებს: ეს Angular-ის `classList`-ია. ობიექტის სინტაქსი `{ 'class-name': პირობა }` ამატებს ყველა კლასს, რომლის პირობაც true-ა.",
          "საუკეთესო პრაქტიკა კლასიდან:\n- ერთი შესაცვლელი სტილი → `[style.color]=\"myColor\"`\n- რამდენიმე სტილი → `[ngStyle]`\n- ერთი კლასი → `[class.myClass]=\"condition\"`\n- რამდენიმე ერთმანეთის მონაცვლე კლასი → `[ngClass]`",
          "ngClass-ით მინიჭებული კლასი არაფერს აკეთებს, თუ CSS/SCSS ფაილში შექმნილი არ არის. **getter** (`get tempColour()`) გამოთვლილი მნიშვნელობებისთვის მოსახერხებელია: შაბლონში ჩვეულებრივი თვისებასავით გამოიყენება."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-temp-card',
  imports: [CommonModule],
  template: \`
    <p class="temperature"
       [ngStyle]="{ color: tempColour, borderColor: tempColour, fontSize: '35px' }">
      {{ city.temp }}°
    </p>
    <p [style.color]="tempColour">{{ tempLabel }}</p>

    <div class="task"
         [ngClass]="{ 'priority-high': priority === 'high',
                      'priority-low': priority === 'low',
                      'done': done }">
      Task
    </div>
    <button [class.active]="done">Done</button>
  \`
})
export class TempCard {
  @Input() city!: { name: string; temp: number };
  priority = 'high';
  done = false;

  get tempColour(): string {
    if (this.city.temp <= 0) return '#3498db';
    if (this.city.temp <= 20) return '#f39c12';
    if (this.city.temp <= 35) return '#e67e22';
    return '#e74c3c';
  }

  get tempLabel(): string {
    if (this.city.temp <= 0) return 'ყინავს';
    if (this.city.temp <= 20) return 'ცივა';
    if (this.city.temp <= 35) return 'თბილა';
    return 'ვაიმე დედა';
  }
}`
      },
      explain: [
        { l: "8-9", en: "Several styles at once with ngStyle; camelCase names.", ka: "რამდენიმე სტილი ერთდროულად ngStyle-ით; camelCase სახელები." },
        { l: "12", en: "Just one style: `[style.color]` is enough.", ka: "მხოლოდ ერთი სტილი: `[style.color]` საკმარისია." },
        { l: "14-18", en: "ngClass object: each class is added when its condition is true.", ka: "ngClass ობიექტი: თითოეული კლასი ემატება, როცა მისი პირობა true-ა." },
        { l: "20", en: "One class toggled by one condition.", ka: "ერთი კლასი ერთი პირობით." },
        { l: "28-33", en: "A getter: the template reads `tempColour` like a property, and it's recalculated automatically.", ka: "getter: შაბლონი `tempColour`-ს თვისებასავით კითხულობს და ის ავტომატურად გადაითვლება." }
      ],
      practice: [
        {
          task: { en: "Make a paragraph's font size come from a `size` property in px.", ka: "აბზაცის შრიფტის ზომა `size` თვისებიდან აიღე px-ში." },
          solution: { lang: "html", src: `<p [style.fontSize.px]="size">Text</p>` },
          note: { en: "`.px` adds the unit for you.", ka: "`.px` ერთეულს თავად ამატებს." }
        },
        {
          task: { en: "Add the class `error` to an input when `hasError` is true.", ka: "`hasError` true-ს შემთხვევაში input-ს დაამატე კლასი `error`." },
          solution: { lang: "html", src: `<input [class.error]="hasError">` }
        },
        {
          task: { en: "In a todo list, give each item the class `done` if completed and one of `high`/`medium`/`low` by priority, with ngClass. Write matching SCSS.", ka: "to-do სიაში თითოეულ ელემენტს მიეცი კლასი `done`, თუ შესრულებულია, და `high`/`medium`/`low`-დან ერთი პრიორიტეტის მიხედვით, ngClass-ით. დაწერე შესაბამისი SCSS." },
          solution: { lang: "html", src: `@for (t of tasks; track t.id) {
  <li [ngClass]="{ done: t.done, high: t.priority === 'high',
                   medium: t.priority === 'medium', low: t.priority === 'low' }">
    {{ t.title }}
  </li>
}
<!-- scss:
.done { text-decoration: line-through; opacity: .6; }
.high { border-left: 4px solid crimson; }
.medium { border-left: 4px solid orange; }
.low { border-left: 4px solid seagreen; } -->` }
        }
      ],
      tips: [
        { t: "do", en: "Prefer classes (ngClass) over many inline styles: keep design in SCSS.", ka: "ბევრ inline სტილს კლასები (ngClass) ამჯობინე: დიზაინი SCSS-ში შეინახე." },
        { t: "dont", en: "`font-size` inside ngStyle won't work as a key without quotes; use `fontSize`.", ka: "ngStyle-ში `font-size` ბრჭყალების გარეშე key-ად არ იმუშავებს; `fontSize` გამოიყენე." },
        { t: "note", en: "ngClass and ngStyle need `CommonModule` (or NgClass/NgStyle) in imports.", ka: "ngClass-სა და ngStyle-ს imports-ში `CommonModule` (ან NgClass/NgStyle) სჭირდება." }
      ],
      quiz: [
        { q: { en: "Best way to toggle ONE class?", ka: "ერთი კლასის გადართვის საუკეთესო გზა?" }, a: ["[ngClass]", "[class.active]=\"cond\"", "[style]"], c: 1, why: { en: "Class binding is simplest for one class.", ka: "ერთი კლასისთვის class binding ყველაზე მარტივია." } },
        { q: { en: "In ngStyle, `background-color` is written…", ka: "ngStyle-ში `background-color` იწერება…" }, a: ["backgroundColor", "background_color", "bg-color"], c: 0, why: { en: "camelCase.", ka: "camelCase-ით." } },
        { q: { en: "A getter in the template is used…", ka: "getter შაბლონში გამოიყენება…" }, a: [{ en: "like a property, without ()", ka: "თვისებასავით, ()-ის გარეშე" }, { en: "with ()", ka: "()-ით" }], c: 0, why: { en: "`get tempColour()` → `{{ tempColour }}`.", ka: "`get tempColour()` → `{{ tempColour }}`." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/templates/binding#css-class-and-style-property-bindings" }]
    },

    /* ---------------------------------------------------- 10 */
    {
      id: "pipes",
      title: { en: "Pipes", ka: "Pipe-ები" },
      keywords: "pipe | uppercase lowercase titlecase date currency number percent json async slice custom pipe ng g p transform",
      theory: {
        en: [
          "A **pipe** formats a value in the template without changing the data: `{{ value | pipeName }}`. Some take arguments after a colon: `{{ price | currency:'GEL' }}`.",
          "Built-in pipes:\n- `uppercase`, `lowercase`, `titlecase`\n- `date`: `{{ today | date:'dd.MM.yyyy' }}`\n- `currency`, `number` (`'1.0-2'` = at least 1 digit, 0–2 decimals), `percent`\n- `slice`: `{{ text | slice:0:50 }}`\n- `json`: prints an object, great for debugging\n- `async`: subscribes to an Observable (RxJS lesson)",
          "Pipes can be chained: `{{ name | slice:0:10 | uppercase }}`. Import the pipes you use in `imports` (e.g. `DatePipe`, `CurrencyPipe`, or `CommonModule` for all).",
          "**Custom pipe**: `ng g p shorten` creates a class with a `transform(value, ...args)` method that returns the formatted value."
        ],
        ka: [
          "**Pipe** შაბლონში მნიშვნელობას აფორმატებს მონაცემის შეცვლის გარეშე: `{{ value | pipeName }}`. ზოგი ორწერტილის შემდეგ არგუმენტებს იღებს: `{{ price | currency:'GEL' }}`.",
          "ჩაშენებული pipe-ები:\n- `uppercase`, `lowercase`, `titlecase`\n- `date`: `{{ today | date:'dd.MM.yyyy' }}`\n- `currency`, `number` (`'1.0-2'` = მინიმუმ 1 ციფრი, 0–2 ათწილადი), `percent`\n- `slice`: `{{ text | slice:0:50 }}`\n- `json`: ობიექტს ბეჭდავს, debug-ისთვის შესანიშნავია\n- `async`: Observable-ზე subscribe-ს აკეთებს (RxJS-ის გაკვეთილი)",
          "pipe-ები ჯაჭვად შეიძლება: `{{ name | slice:0:10 | uppercase }}`. გამოყენებული pipe-ები `imports`-ში დააიმპორტე (მაგ. `DatePipe`, `CurrencyPipe`, ან ყველასთვის `CommonModule`).",
          "**საკუთარი pipe**: `ng g p shorten` ქმნის კლასს `transform(value, ...args)` მეთოდით, რომელიც დაფორმატებულ მნიშვნელობას აბრუნებს."
        ]
      },
      code: {
        lang: "ts",
        src: `// shorten.ts  (ng g p shorten)
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'shorten' })
export class ShortenPipe implements PipeTransform {
  transform(value: string, max = 20): string {
    return value.length > max ? value.slice(0, max) + '…' : value;
  }
}

// product.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShortenPipe } from './shorten';

@Component({
  selector: 'app-product',
  imports: [CommonModule, ShortenPipe],
  template: \`
    <h3>{{ title | titlecase }}</h3>
    <p>{{ price | currency:'GEL':'symbol':'1.2-2' }}</p>
    <p>Added: {{ added | date:'dd.MM.yyyy HH:mm' }}</p>
    <p>{{ description | shorten:40 }}</p>
    <pre>{{ product | json }}</pre>
  \`
})
export class Product {
  title = 'wireless mouse';
  price = 49.5;
  added = new Date();
  description = 'A very comfortable wireless mouse with a long battery life.';
  product = { title: this.title, price: this.price };
}`
      },
      explain: [
        { l: "4-9", en: "A custom pipe: `transform` gets the value and an optional `max` argument.", ka: "საკუთარი pipe: `transform` იღებს მნიშვნელობას და არჩევით `max` არგუმენტს." },
        { l: "18", en: "Import CommonModule (built-in pipes) and our pipe.", ka: "დააიმპორტე CommonModule (ჩაშენებული pipe-ები) და ჩვენი pipe." },
        { l: "20", en: "\"wireless mouse\" → \"Wireless Mouse\".", ka: "„wireless mouse“ → „Wireless Mouse“." },
        { l: "21", en: "Currency with the GEL symbol and exactly 2 decimals.", ka: "ვალუტა GEL სიმბოლოთი და ზუსტად 2 ათწილადით." },
        { l: "22", en: "A date formatted day.month.year hour:minute.", ka: "თარიღი ფორმატით დღე.თვე.წელი საათი:წუთი." },
        { l: "23-24", en: "Our custom pipe with an argument, and the json pipe for debugging.", ka: "ჩვენი pipe არგუმენტით და json pipe debug-ისთვის." }
      ],
      practice: [
        {
          task: { en: "Show a name in capitals and today's date as `14.12.2026`.", ka: "აჩვენე სახელი დიდი ასოებით და დღევანდელი თარიღი ფორმატით `14.12.2026`." },
          solution: { lang: "html", src: `<p>{{ name | uppercase }}</p>
<p>{{ today | date:'dd.MM.yyyy' }}</p>` }
        },
        {
          task: { en: "Show a number `0.256` as a percentage with one decimal.", ka: "რიცხვი `0.256` პროცენტად აჩვენე ერთი ათწილადით." },
          solution: { lang: "html", src: `{{ 0.256 | percent:'1.1-1' }}  <!-- 25.6% -->` }
        },
        {
          task: { en: "Write a custom pipe `gel` that turns `12.5` into \"12.50 ₾\".", ka: "დაწერე საკუთარი pipe `gel`, რომელიც `12.5`-ს „12.50 ₾“-ად აქცევს." },
          solution: { lang: "ts", src: `@Pipe({ name: 'gel' })
export class GelPipe implements PipeTransform {
  transform(value: number): string {
    return value.toFixed(2) + ' ₾';
  }
}
// template: {{ price | gel }}` }
        }
      ],
      tips: [
        { t: "do", en: "Use pipes for display formatting; keep the raw data unchanged.", ka: "pipe-ები ჩვენების ფორმატირებისთვის გამოიყენე; ნედლი მონაცემები უცვლელი დატოვე." },
        { t: "dont", en: "\"The pipe 'date' could not be found\" = it's missing from `imports`.", ka: "„The pipe 'date' could not be found“ = `imports`-ში აკლია." },
        { t: "note", en: "Pipes are pure by default: they re-run only when the input value changes, so they're fast.", ka: "pipe-ები ნაგულისხმევად pure-ია: მხოლოდ შესავალი მნიშვნელობის ცვლილებისას ეშვება, ამიტომ სწრაფია." }
      ],
      quiz: [
        { q: { en: "What does `{{ 'hi' | uppercase }}` show?", ka: "რას აჩვენებს `{{ 'hi' | uppercase }}`?" }, a: ["hi", "HI", "Hi"], c: 1, why: { en: "uppercase pipe.", ka: "uppercase pipe." } },
        { q: { en: "How are pipe arguments passed?", ka: "როგორ გადაეცემა pipe-ს არგუმენტები?" }, a: [{ en: "After a colon: `date:'dd.MM'`", ka: "ორწერტილის შემდეგ: `date:'dd.MM'`" }, { en: "In parentheses", ka: "ფრჩხილებში" }, { en: "With a comma", ka: "მძიმით" }], c: 0, why: { en: "Each argument after `:`.", ka: "თითოეული არგუმენტი `:`-ის შემდეგ." } },
        { q: { en: "Which method must a custom pipe have?", ka: "რომელი მეთოდი უნდა ჰქონდეს საკუთარ pipe-ს?" }, a: ["format()", "transform()", "pipe()"], c: 1, why: { en: "PipeTransform requires transform().", ka: "PipeTransform transform()-ს მოითხოვს." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/templates/pipes" }]
    },

    /* ---------------------------------------------------- 11 */
    {
      id: "input-output",
      title: { en: "input() and output()", ka: "input() და output()" },
      from: { en: "Angular lecture 5", ka: "Angular ლექცია 5" },
      keywords: "input output parent child emit signal interface component communication",
      theory: {
        en: [
          "Components need to talk to each other. **input()** passes data from **parent ➝ child**; **output()** sends events from **child ➝ parent**.",
          "`name = input<string>('')`: the child declares an input with a **default value**, used until the parent sends something (both a visual and a logical safety). In the child's template, use it with parentheses, `{{ name() }}`, because it's a **signal**; without `()` you get the signal, not its value.",
          "The parent passes the value with square brackets: `<app-child [name]=\"'Andro'\">` or `[name]=\"userName\"`.",
          "`sendData = output<string>()`: the child emits with `this.sendData.emit(\"hello from child\")`. The parent **listens** with round brackets and receives the value as `$event`: `<app-child (sendData)=\"handleMessage($event)\">`. To pass an object, both sides should share an **interface**."
        ],
        ka: [
          "კომპონენტებს ერთმანეთთან საუბარი სჭირდებათ. **input()** მონაცემს **მშობლიდან ➝ შვილს** გადასცემს; **output()** მოვლენას **შვილიდან ➝ მშობელს** აგზავნის.",
          "`name = input<string>('')`: შვილი input-ს **default მნიშვნელობით** აცხადებს, რომელიც მანამდე გამოიყენება, სანამ მშობელი რამეს გადასცემს (ვიზუალური და ლოგიკური დაზღვევაც). შვილის შაბლონში მას ფრჩხილებით ვიყენებთ, `{{ name() }}`, რადგან ის **signal**-ია; `()`-ის გარეშე signal-ს მიიღებ და არა მის მნიშვნელობას.",
          "მშობელი მნიშვნელობას კვადრატული ფრჩხილებით გადასცემს: `<app-child [name]=\"'Andro'\">` ან `[name]=\"userName\"`.",
          "`sendData = output<string>()`: შვილი `this.sendData.emit(\"hello from child\")`-ით აგზავნის. მშობელი მრგვალი ფრჩხილებით **უსმენს** და მნიშვნელობას `$event`-ად იღებს: `<app-child (sendData)=\"handleMessage($event)\">`. ობიექტის გადასაცემად ორივე მხარეს საერთო **interface** უნდა ჰქონდეს."
        ]
      },
      code: {
        lang: "ts",
        src: `// user.interface.ts
export interface User { name: string; age: number; }

// child.ts
import { Component, input, output } from '@angular/core';
import { User } from './user.interface';

@Component({
  selector: 'app-child',
  template: \`
    <p>Hello, {{ name() }}</p>
    <button (click)="sendMessage()">Send text</button>
    <button (click)="sendUser()">Send user</button>
  \`
})
export class Child {
  name = input<string>('');
  sendData = output<string>();
  userEvent = output<User>();

  sendMessage() { this.sendData.emit('hello from child'); }
  sendUser() { this.userEvent.emit({ name: 'Andro', age: 21 }); }
}

// parent.html
// <app-child [name]="userName"
//            (sendData)="handleMessage($event)"
//            (userEvent)="getUser($event)"></app-child>

// parent.ts
// userName = 'Nino';
// handleMessage(message: string) { console.log(message); }
// getUser(user: User) { console.log(user.name, user.age); }`
      },
      explain: [
        { l: "2", en: "A shared interface so parent and child agree on the object's shape.", ka: "საერთო interface, რომ მშობელი და შვილი ობიექტის ფორმაზე შეთანხმდნენ." },
        { l: "11", en: "`name()` with parentheses: it's a signal.", ka: "`name()` ფრჩხილებით: ეს signal-ია." },
        { l: "17", en: "An input with a default empty string.", ka: "input ნაგულისხმევი ცარიელი სტრინგით." },
        { l: "18-19", en: "Two outputs: one sends text, one sends a User object.", ka: "ორი output: ერთი ტექსტს აგზავნის, მეორე User ობიექტს." },
        { l: "21-22", en: "`emit` sends the value up to the parent.", ka: "`emit` მნიშვნელობას მშობლისკენ აგზავნის." },
        { l: "26-28", en: "Parent: `[ ]` sends data down, `( )` listens to events coming up.", ka: "მშობელი: `[ ]` მონაცემს ქვემოთ აგზავნის, `( )` ზემოთ მომავალ მოვლენებს უსმენს." }
      ],
      practice: [
        {
          task: { en: "Make a `greeting` child with an input `name` and use it twice with different names.", ka: "შექმენი `greeting` შვილი input `name`-ით და ორჯერ გამოიყენე სხვადასხვა სახელით." },
          solution: { lang: "ts", src: `// greeting.ts
name = input<string>('guest');
// template: <h2>Hello, {{ name() }}!</h2>

// parent.html
// <app-greeting [name]="'Nino'"></app-greeting>
// <app-greeting [name]="'Saba'"></app-greeting>` }
        },
        {
          task: { en: "A `like-button` child emits `liked` when clicked; the parent counts the likes.", ka: "`like-button` შვილი დაჭერისას `liked`-ს აგზავნის; მშობელი მოწონებებს ითვლის." },
          solution: { lang: "ts", src: `// like-button.ts
liked = output<void>();
// template: <button (click)="liked.emit()">❤</button>

// parent
// <app-like-button (liked)="likes = likes + 1"></app-like-button> {{ likes }}` }
        },
        {
          task: { en: "A `product-card` gets a `Product` object via input and emits `addToCart` with that product. The parent keeps a cart array.", ka: "`product-card` input-ით `Product` ობიექტს იღებს და `addToCart`-ით ამ პროდუქტს აგზავნის. მშობელი კალათის მასივს ინახავს." },
          solution: { lang: "ts", src: `// product-card.ts
product = input.required<Product>();
addToCart = output<Product>();
// template:
// <h3>{{ product().title }}</h3>
// <button (click)="addToCart.emit(product())">Add</button>

// parent.html
// @for (p of products; track p.id) {
//   <app-product-card [product]="p" (addToCart)="cart.push($event)" />
// }` },
          note: { en: "`input.required<T>()` has no default: the parent must always pass a value.", ka: "`input.required<T>()`-ს default არ აქვს: მშობელმა მნიშვნელობა ყოველთვის უნდა გადასცეს." }
        }
      ],
      tips: [
        { t: "do", en: "Data flows down with inputs, events flow up with outputs.", ka: "მონაცემი input-ებით ქვემოთ მიდის, მოვლენები output-ებით ზემოთ." },
        { t: "dont", en: "`{{ name }}` instead of `{{ name() }}` prints the signal function, not the value.", ka: "`{{ name() }}`-ის ნაცვლად `{{ name }}` signal ფუნქციას ბეჭდავს და არა მნიშვნელობას." },
        { t: "note", en: "A string literal needs inner quotes: `[name]=\"'Andro'\"`; a variable doesn't: `[name]=\"userName\"`.", ka: "ტექსტურ მნიშვნელობას შიდა ბრჭყალები სჭირდება: `[name]=\"'Andro'\"`; ცვლადს — არა: `[name]=\"userName\"`." }
      ],
      quiz: [
        { q: { en: "Which direction does `input()` go?", ka: "რა მიმართულებით მუშაობს `input()`?" }, a: [{ en: "parent ➝ child", ka: "მშობელი ➝ შვილი" }, { en: "child ➝ parent", ka: "შვილი ➝ მშობელი" }], c: 0, why: { en: "output() goes child ➝ parent.", ka: "output() შვილიდან მშობლისკენ მიდის." } },
        { q: { en: "How does the child send a value with an output?", ka: "როგორ აგზავნის შვილი მნიშვნელობას output-ით?" }, a: ["this.out.send(v)", "this.out.emit(v)", "return v"], c: 1, why: { en: "emit().", ka: "emit()." } },
        { q: { en: "In the parent, the emitted value is available as…", ka: "მშობელში გაგზავნილი მნიშვნელობა ხელმისაწვდომია როგორც…" }, a: ["$event", "$value", "this.value"], c: 0, why: { en: "(sendData)=\"handle($event)\".", ka: "(sendData)=\"handle($event)\"." } },
        { q: { en: "Why `name()` with parentheses in the template?", ka: "რატომ `name()` ფრჩხილებით შაბლონში?" }, a: [{ en: "input() is a signal", ka: "input() signal-ია" }, { en: "It's a method", ka: "მეთოდია" }, { en: "Typo", ka: "შეცდომაა" }], c: 0, why: { en: "Signals are read by calling them.", ka: "signal-ს გამოძახებით ვკითხულობთ." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/components/inputs" }]
    },

    /* ---------------------------------------------------- 12 */
    {
      id: "decorators-old",
      title: { en: "@Input / @Output (old syntax)", ka: "@Input / @Output (ძველი სინტაქსი)" },
      from: { en: "Angular lecture 6", ka: "Angular ლექცია 6" },
      keywords: "@Input @Output EventEmitter decorator old syntax comparison",
      theory: {
        en: [
          "Before signals, Angular used **decorators**: `@Input()` for parent ➝ child and `@Output()` with an `EventEmitter` for child ➝ parent. You'll meet them in many projects and tutorials.",
          "Main differences:\n- declaration: old `@Input() name!: string;` / `@Output() event = new EventEmitter<string>();` · new `name = input<string>('');` / `event = output<string>();`\n- in HTML: old `{{ name }}` · new `{{ name() }}` (signal)\n- old values are plain data; new ones are **reactive signals** that track changes automatically",
          "The parent's HTML is **the same** in both: `[data]=\"value\"` and `(event)=\"method($event)\"`.",
          "Important: the old syntax still works and is **not deprecated**; the new syntax is recommended for new projects (less code, more readable, more modern)."
        ],
        ka: [
          "signal-ებამდე Angular **დეკორატორებს** იყენებდა: `@Input()` მშობელი ➝ შვილისთვის და `@Output()` `EventEmitter`-თან ერთად შვილი ➝ მშობლისთვის. მათ ბევრ პროექტსა და გაკვეთილში შეხვდები.",
          "მთავარი განსხვავებები:\n- დეკლარაცია: ძველი `@Input() name!: string;` / `@Output() event = new EventEmitter<string>();` · ახალი `name = input<string>('');` / `event = output<string>();`\n- HTML-ში: ძველი `{{ name }}` · ახალი `{{ name() }}` (signal)\n- ძველი მნიშვნელობები ჩვეულებრივი მონაცემებია; ახლები **რეაქტიული signal-ებია**, რომლებიც ცვლილებებს ავტომატურად აკონტროლებენ",
          "მშობლის HTML ორივეში **ერთნაირია**: `[data]=\"value\"` და `(event)=\"method($event)\"`.",
          "მნიშვნელოვანი: ძველი სინტაქსი ჯერ კიდევ მუშაობს და **არ არის deprecated**; ახალი სინტაქსი რეკომენდებულია ახალ პროექტებში (ნაკლები კოდი, უფრო წაკითხვადი, უფრო თანამედროვე)."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-alert',
  template: \`
    <div class="alert">
      {{ message }}
      <button (click)="dismiss()">✕</button>
    </div>
  \`
})
export class Alert {
  @Input() message!: string;
  @Input() products!: { id: number; name: string; price: number; inStock: boolean }[];

  @Output() dismissed = new EventEmitter<void>();
  @Output() profileSaved = new EventEmitter<{ name: string; email: string; city: string }>();

  dismiss() {
    this.dismissed.emit();
  }
}

// parent.html (same as with the new syntax)
// <app-alert [message]="text" (dismissed)="showAlert = false"></app-alert>`
      },
      explain: [
        { l: "1", en: "Input, Output and EventEmitter are imported from @angular/core.", ka: "Input, Output და EventEmitter @angular/core-იდან იმპორტდება." },
        { l: "7", en: "Old style: no parentheses, `{{ message }}`.", ka: "ძველი სტილი: ფრჩხილების გარეშე, `{{ message }}`." },
        { l: "13-14", en: "Decorated inputs; `!` because the parent will set them.", ka: "დეკორირებული input-ები; `!`, რადგან მშობელი დააყენებს." },
        { l: "16-17", en: "Outputs are EventEmitters with the type of what they send.", ka: "output-ები EventEmitter-ებია იმის ტიპით, რასაც აგზავნიან." },
        { l: "19-21", en: "Emitting works exactly like with output().", ka: "emit ზუსტად ისე მუშაობს, როგორც output()-ით." }
      ],
      practice: [
        {
          task: { en: "Convert to the new syntax: `@Input() title!: string;`", ka: "გადაიყვანე ახალ სინტაქსზე: `@Input() title!: string;`" },
          solution: { lang: "ts", src: `title = input<string>('');
// template: {{ title() }}` }
        },
        {
          task: { en: "Convert to the new syntax: `@Output() saved = new EventEmitter<number>();`", ka: "გადაიყვანე ახალ სინტაქსზე: `@Output() saved = new EventEmitter<number>();`" },
          solution: { lang: "ts", src: `saved = output<number>();
// this.saved.emit(5) stays the same` }
        },
        {
          task: { en: "Write a child with the OLD syntax: input `count`, output `changed` emitting `count + 1` on click.", ka: "დაწერე შვილი ძველი სინტაქსით: input `count`, output `changed`, რომელიც დაჭერისას `count + 1`-ს აგზავნის." },
          solution: { lang: "ts", src: `@Input() count = 0;
@Output() changed = new EventEmitter<number>();
increment() { this.changed.emit(this.count + 1); }
// template: <button (click)="increment()">{{ count }}</button>` }
        }
      ],
      tips: [
        { t: "do", en: "Recognize both styles; write new code with input()/output().", ka: "ორივე სტილი ამოიცანი; ახალი კოდი input()/output()-ით დაწერე." },
        { t: "dont", en: "Mixing: `@Input()` value read as `message()` fails, and a signal read as `message` prints a function.", ka: "შერევა: `@Input()` მნიშვნელობის `message()`-ით წაკითხვა შეცდომაა, signal-ის `message`-ით წაკითხვა კი ფუნქციას ბეჭდავს." },
        { t: "note", en: "With @Input, use the ngOnChanges hook to react to changes; with input(), use computed() or effect().", ka: "@Input-თან ცვლილებებზე რეაგირებისთვის ngOnChanges hook გამოიყენე; input()-თან — computed() ან effect()." }
      ],
      quiz: [
        { q: { en: "In the old syntax, what sends events to the parent?", ka: "ძველ სინტაქსში რა აგზავნის მოვლენებს მშობელთან?" }, a: ["EventEmitter with @Output", "@Input", "output()"], c: 0, why: { en: "@Output() x = new EventEmitter().", ka: "@Output() x = new EventEmitter()." } },
        { q: { en: "Is the old @Input syntax deprecated?", ka: "ძველი @Input სინტაქსი deprecated-ია?" }, a: [{ en: "No, it still works", ka: "არა, ისევ მუშაობს" }, { en: "Yes, it's removed", ka: "კი, ამოღებულია" }], c: 0, why: { en: "But the new one is recommended for new projects.", ka: "მაგრამ ახალ პროექტებში ახალი რეკომენდებულია." } },
        { q: { en: "Does the parent's HTML change between old and new syntax?", ka: "იცვლება მშობლის HTML ძველ და ახალ სინტაქსს შორის?" }, a: [{ en: "No", ka: "არა" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "`[x]` and `(y)` stay the same.", ka: "`[x]` და `(y)` იგივე რჩება." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/components/inputs#declaring-inputs-with-the-input-decorator" }]
    },

    /* ---------------------------------------------------- 13 */
    {
      id: "lifecycle",
      title: { en: "Lifecycle hooks", ka: "Lifecycle hook-ები" },
      from: { en: "Angular lecture 7", ka: "Angular ლექცია 7" },
      keywords: "lifecycle hook ngOnInit ngOnChanges ngOnDestroy constructor OnInit SimpleChanges unsubscribe clearInterval",
      theory: {
        en: [
          "Every Angular component goes through a **lifecycle**: it's created, it changes and it dies. Angular lets us \"catch\" these moments and run code exactly then.",
          "**ngOnInit**: runs **only once**, when the component is created, after all inputs have arrived. One of the most used hooks: load data from an API, set initial values based on inputs, start a timer.",
          "**constructor vs ngOnInit**: the constructor runs before Angular has fully set up the component; use it only for class setup and injecting services. ngOnInit runs after; use it for everything else.",
          "**ngOnChanges(changes)**: runs every time an `@Input` changes; the `changes` object tells you the old and new value. Use it to react to new data from the parent, recalculate values, validate incoming data.\n**ngOnDestroy**: runs when the component disappears from the screen. Clean up everything it started: stop a `setInterval`, unsubscribe, cancel running API calls."
        ],
        ka: [
          "ყველა Angular კომპონენტი გადის **სიცოცხლის ციკლს**: იქმნება, იცვლება და კვდება. Angular საშუალებას გვაძლევს, ეს მომენტები „დავიჭიროთ“ და ზუსტად მაშინ გავუშვათ კოდი.",
          "**ngOnInit**: ეშვება **მხოლოდ ერთხელ**, კომპონენტის შექმნისას, მას შემდეგ რაც ყველა input მოვა. ერთ-ერთი ყველაზე ხშირად გამოყენებული hook: API-დან მონაცემების წამოღება, input-ებზე დაყრდნობით საწყისი მნიშვნელობები, ტაიმერის დაწყება.",
          "**constructor და ngOnInit**: კონსტრუქტორი Angular-ის სრულ ჩატვირთვამდე ეშვება; მხოლოდ კლასის სეტაპისა და სერვისების შემოტანისთვის გამოიყენე. ngOnInit სრული ჩატვირთვის შემდეგ ეშვება; ყველაფერ დანარჩენში გამოიყენე.",
          "**ngOnChanges(changes)**: ეშვება ყოველ ჯერზე, როცა `@Input` მნიშვნელობას იცვლის; `changes` ობიექტი ძველ და ახალ მნიშვნელობას გეუბნება. გამოიყენე მშობლიდან ახალ ინფოზე რეაგირებისთვის, გამოთვლებისთვის, შემომავალი მონაცემის ვალიდაციისთვის.\n**ngOnDestroy**: ეშვება, როცა კომპონენტი ეკრანიდან ქრება. გაასუფთავე ყველაფერი, რაც კომპონენტმა დაიწყო: `setInterval`-ის გაჩერება, unsubscribe, მიმდინარე API ქოლების გაწყვეტა."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component, Input, OnInit, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';

interface User { id: number; name: string; role: string; }

@Component({
  selector: 'app-user-profile',
  template: \`
    @if (user) { <h2>{{ user.name }} · {{ user.role }}</h2> }
    @else { <p>{{ errorMessage }}</p> }
    <small>Seconds on page: {{ seconds }}</small>
  \`
})
export class UserProfile implements OnInit, OnChanges, OnDestroy {
  @Input() userId!: number;
  user: User | null = null;
  errorMessage = '';
  seconds = 0;
  private timerId?: ReturnType<typeof setInterval>;
  private fakeDatabase: User[] = [{ id: 1, name: 'Nino', role: 'Admin' }];

  ngOnInit() {
    this.timerId = setInterval(() => this.seconds++, 1000);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['userId']) {
      const found = this.fakeDatabase.find(u => u.id === this.userId);
      this.user = found ?? null;
      this.errorMessage = found ? '' : 'User not found.';
    }
  }

  ngOnDestroy() {
    clearInterval(this.timerId);
  }
}`
      },
      explain: [
        { l: "13", en: "`implements` lists the hooks we use (helps TypeScript check the names).", ka: "`implements` გამოყენებულ hook-ებს ჩამოთვლის (TypeScript-ს სახელების შემოწმებაში ეხმარება)." },
        { l: "21-23", en: "ngOnInit: start a timer once, when the component appears.", ka: "ngOnInit: ტაიმერი ერთხელ იწყება, როცა კომპონენტი ჩნდება." },
        { l: "25-31", en: "ngOnChanges: whenever the parent sends a new `userId`, look the user up again.", ka: "ngOnChanges: როცა მშობელი ახალ `userId`-ს გადასცემს, მომხმარებელს თავიდან ვეძებთ." },
        { l: "28", en: "`??` gives `null` if nothing was found.", ka: "`??` იძლევა `null`-ს, თუ ვერაფერი მოიძებნა." },
        { l: "33-35", en: "ngOnDestroy: stop the timer so it doesn't keep running in the background.", ka: "ngOnDestroy: ტაიმერს ვაჩერებთ, რომ ფონზე არ გააგრძელოს მუშაობა." }
      ],
      practice: [
        {
          task: { en: "Log \"created\" in ngOnInit and \"destroyed\" in ngOnDestroy. Show/hide the component with @if to watch it.", ka: "ngOnInit-ში დაბეჭდე „created“, ngOnDestroy-ში — „destroyed“. კომპონენტი @if-ით აჩვენე/დამალე და დააკვირდი." },
          solution: { lang: "ts", src: `ngOnInit() { console.log('created'); }
ngOnDestroy() { console.log('destroyed'); }
// parent: <button (click)="show = !show">Toggle</button>
//         @if (show) { <app-demo /> }` }
        },
        {
          task: { en: "Load posts from jsonplaceholder in ngOnInit (with fetch) and show their titles.", ka: "ngOnInit-ში jsonplaceholder-იდან პოსტები ჩატვირთე (fetch-ით) და სათაურები აჩვენე." },
          solution: { lang: "ts", src: `posts: { id: number; title: string }[] = [];

async ngOnInit() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  this.posts = (await res.json()).slice(0, 5);
}
// template: @for (p of posts; track p.id) { <p>{{ p.title }}</p> }` },
          note: { en: "In real Angular apps we use HttpClient in a service (later lesson).", ka: "რეალურ Angular აპლიკაციებში სერვისში HttpClient-ს ვიყენებთ (შემდეგი გაკვეთილი)." }
        },
        {
          task: { en: "In ngOnChanges, log the previous and current value of an input `price`.", ka: "ngOnChanges-ში დაბეჭდე input `price`-ის წინა და მიმდინარე მნიშვნელობა." },
          solution: { lang: "ts", src: `ngOnChanges(changes: SimpleChanges) {
  const c = changes['price'];
  if (c) console.log('from', c.previousValue, 'to', c.currentValue);
}` }
        }
      ],
      tips: [
        { t: "do", en: "Every `setInterval` or manual `subscribe` started in a component should be cleaned up in ngOnDestroy.", ka: "კომპონენტში დაწყებული ყველა `setInterval` ან ხელით `subscribe` ngOnDestroy-ში უნდა გასუფთავდეს." },
        { t: "dont", en: "Don't load data in the constructor; inputs aren't ready yet.", ka: "კონსტრუქტორში მონაცემებს ნუ ჩატვირთავ; input-ები ჯერ მზად არ არის." },
        { t: "note", en: "ngOnChanges runs before ngOnInit for the first input values.", ka: "პირველი input მნიშვნელობებისთვის ngOnChanges ngOnInit-მდე ეშვება." }
      ],
      quiz: [
        { q: { en: "Which hook runs once, after inputs are set?", ka: "რომელი hook ეშვება ერთხელ, input-ების დაყენების შემდეგ?" }, a: ["ngOnChanges", "ngOnInit", "ngOnDestroy", "constructor"], c: 1, why: { en: "The classic place to load data.", ka: "მონაცემების ჩასატვირთად კლასიკური ადგილი." } },
        { q: { en: "Where do you stop a setInterval?", ka: "სად აჩერებ setInterval-ს?" }, a: ["ngOnInit", "ngOnDestroy", "constructor"], c: 1, why: { en: "When the component is removed.", ka: "როცა კომპონენტი იშლება." } },
        { q: { en: "When does ngOnChanges run?", ka: "როდის ეშვება ngOnChanges?" }, a: [{ en: "Every time an @Input changes", ka: "ყოველ ჯერზე, როცა @Input იცვლება" }, { en: "On every click", ka: "ყოველ დაჭერაზე" }, { en: "Only once", ka: "მხოლოდ ერთხელ" }], c: 0, why: { en: "It receives old and new values.", ka: "ძველ და ახალ მნიშვნელობებს იღებს." } },
        { q: { en: "What should the constructor be used for?", ka: "რისთვის უნდა გამოვიყენოთ კონსტრუქტორი?" }, a: [{ en: "Class setup and injecting services", ka: "კლასის სეტაპისა და სერვისების შემოტანისთვის" }, { en: "Loading API data", ka: "API მონაცემების ჩასატვირთად" }, { en: "Reading inputs", ka: "input-ების წასაკითხად" }], c: 0, why: { en: "Everything else goes in ngOnInit.", ka: "დანარჩენი ngOnInit-ში." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/components/lifecycle" }]
    },

    /* ---------------------------------------------------- 14 */
    {
      id: "routing",
      title: { en: "Routing basics", ka: "Routing-ის საფუძვლები" },
      from: { en: "Angular lecture 8", ka: "Angular ლექცია 8" },
      keywords: "routing routes router-outlet routerLink routerLinkActive app.routes.ts 404 ** path component exact",
      theory: {
        en: [
          "**Routing** is the improved version of navigation, the replacement for `href`: different URLs show different components **without reloading** the page.",
          "Components come in two kinds:\n- **permanent**: always shown (e.g. the navbar); they get no path\n- **changing**: different per page; these appear inside `<router-outlet>`",
          "Paths are written as objects in the `routes` array in `app.routes.ts`. The home path must be **empty** (`\"\"`). `\"**\"` matches any other path, so put it **last** to show a 404 (NotFound) page.",
          "`routerLink=\"/about\"` navigates instead of `href` (no reload). `routerLinkActive=\"active\"` adds a CSS class to the link of the current page. Because `/` matches every path, the home link needs `[routerLinkActiveOptions]=\"{exact: true}\"`. Import `RouterLink`, `RouterLinkActive`, `RouterOutlet` where you use them."
        ],
        ka: [
          "**Routing** ნავიგაციის გაუმჯობესებული ვარიანტია, `href`-ის შემცვლელი: სხვადასხვა URL სხვადასხვა კომპონენტს აჩვენებს გვერდის **გადატვირთვის გარეშე**.",
          "კომპონენტები ორ ტიპად იყოფა:\n- **მუდმივი**: ყოველთვის გამოსახულია (მაგ. ნავბარი); მათთვის path-ებს არ ვწერთ\n- **ბრუნვაში მყოფი**: სხვადასხვა გვერდზე იცვლება; სწორედ ეს ჩანს `<router-outlet>`-ში",
          "path-ები `app.routes.ts`-ის `routes` მასივში ობიექტებად იწერება. home-ის path აუცილებლად **ცარიელი** უნდა იყოს (`\"\"`). `\"**\"` ნებისმიერ სხვა path-ს ემთხვევა, ამიტომ **ბოლოს** ჩაწერე 404 (NotFound) გვერდისთვის.",
          "`routerLink=\"/about\"` `href`-ის ნაცვლად ნავიგაციას აკეთებს (გადატვირთვის გარეშე). `routerLinkActive=\"active\"` მიმდინარე გვერდის ბმულს CSS კლასს ანიჭებს. რადგან `/` ყველა path-ს ემთხვევა, home-ის ბმულს სჭირდება `[routerLinkActiveOptions]=\"{exact: true}\"`. `RouterLink`, `RouterLinkActive`, `RouterOutlet` იქ დააიმპორტე, სადაც იყენებ."
        ]
      },
      code: {
        lang: "ts",
        src: `// app.routes.ts
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '**', component: NotFound }
];

// app.html
// <app-navbar></app-navbar>          ← permanent
// <router-outlet></router-outlet>     ← changing pages appear here

// navbar.html
// <nav>
//   <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
//   <a routerLink="/about" routerLinkActive="active">About</a>
//   <a routerLink="/contact" routerLinkActive="active">Contact</a>
// </nav>

// navbar.ts → imports: [RouterLink, RouterLinkActive]`
      },
      explain: [
        { l: "9", en: "Home: the empty path.", ka: "Home: ცარიელი path." },
        { l: "10-11", en: "`/about` shows About, `/contact` shows Contact.", ka: "`/about` About-ს აჩვენებს, `/contact` — Contact-ს." },
        { l: "12", en: "Any other address → the 404 page. Must be last.", ka: "ნებისმიერი სხვა მისამართი → 404 გვერდი. ბოლოს უნდა იყოს." },
        { l: "16-17", en: "The navbar stays; the outlet swaps the page component.", ka: "ნავბარი რჩება; outlet გვერდის კომპონენტს ცვლის." },
        { l: "21", en: "`exact: true` so Home isn't marked active on every page.", ka: "`exact: true`, რომ Home ყველა გვერდზე აქტიურად არ მოინიშნოს." }
      ],
      practice: [
        {
          task: { en: "Add a `services` page with its route and a link in the navbar.", ka: "დაამატე `services` გვერდი მისი route-ით და ნავბარში ბმულით." },
          solution: { lang: "ts", src: `// ng g c services
{ path: 'services', component: Services },   // before '**'
// navbar: <a routerLink="/services" routerLinkActive="active">Services</a>` }
        },
        {
          task: { en: "Style the active link: bold with your accent color.", ka: "აქტიური ბმული გასტილე: მსხვილი, შენი აქცენტის ფერით." },
          solution: { lang: "css", src: `nav a.active {
  font-weight: 700;
  color: #4f46e5;
}` }
        },
        {
          task: { en: "Your `**` route is first in the array and every page shows 404. Why? Fix it, and also redirect `/home` to `/`.", ka: "შენი `**` route მასივში პირველია და ყველა გვერდი 404-ს აჩვენებს. რატომ? გაასწორე და `/home` `/`-ზე გადაამისამართე." },
          solution: { lang: "ts", src: `export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: 'about', component: About },
  { path: '**', component: NotFound }   // always last
];` },
          note: { en: "The router checks routes top to bottom and uses the first match; `**` matches everything.", ka: "router route-ებს ზემოდან ქვემოთ ამოწმებს და პირველ დამთხვევას იყენებს; `**` ყველაფერს ემთხვევა." }
        }
      ],
      tips: [
        { t: "do", en: "Use `routerLink` for internal pages, `href` only for external sites.", ka: "შიდა გვერდებისთვის `routerLink`, გარე საიტებისთვის მხოლოდ `href`." },
        { t: "dont", en: "Paths in `routes` have no leading slash: `'about'`, not `'/about'`.", ka: "`routes`-ში path-ებს წინ დახრილი ხაზი არ აქვს: `'about'` და არა `'/about'`." },
        { t: "note", en: "`routerLink` can be on any element, not only `<a>` (in class we used it on `<li>` and `<button>`).", ka: "`routerLink` ნებისმიერ ელემენტზე შეიძლება და არა მხოლოდ `<a>`-ზე (კლასში `<li>`-სა და `<button>`-ზე ვიყენებდით)." }
      ],
      quiz: [
        { q: { en: "Where do routed components appear?", ka: "სად ჩანს route-ის კომპონენტები?" }, a: ["<router-outlet>", "<app-root>", "<main>"], c: 0, why: { en: "The outlet is the placeholder.", ka: "outlet ადგილის დამჭერია." } },
        { q: { en: "What path does the home page have?", ka: "რა path აქვს მთავარ გვერდს?" }, a: ["'/'", "''", "'home'"], c: 1, why: { en: "An empty string.", ka: "ცარიელი სტრინგი." } },
        { q: { en: "What does `'**'` do?", ka: "რას აკეთებს `'**'`?" }, a: [{ en: "Matches any unknown path (404)", ka: "ნებისმიერ უცნობ path-ს ემთხვევა (404)" }, { en: "Matches the home page", ka: "მთავარ გვერდს ემთხვევა" }, { en: "Nothing", ka: "არაფერს" }], c: 0, why: { en: "Wildcard route; keep it last.", ka: "wildcard route; ბოლოს დატოვე." } },
        { q: { en: "Why `{exact: true}` on the home link?", ka: "რატომ `{exact: true}` home-ის ბმულზე?" }, a: [{ en: "`/` would match every path", ka: "`/` ყველა path-ს დაემთხვეოდა" }, { en: "It's faster", ka: "უფრო სწრაფია" }], c: 0, why: { en: "Only a full match marks it active.", ka: "მხოლოდ სრული დამთხვევა მონიშნავს აქტიურად." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/routing" }]
    },

    /* ---------------------------------------------------- 15 */
    {
      id: "route-params",
      title: { en: "Route parameters", ka: "Route-ის პარამეტრები" },
      from: { en: "Angular lecture 8", ka: "Angular ლექცია 8" },
      keywords: "route parameter :id ActivatedRoute params subscribe dynamic route details page",
      theory: {
        en: [
          "An **inner navigation** (dynamic route) is needed when clicking a card or button should open a details page and pass a parameter in the URL: `/details/red`, `/products/15`.",
          "In the route, `:` makes a part of the path dynamic: `{ path: 'details/:parametri', component: Details }`. The colon is required.",
          "The link builds the URL: `routerLink=\"/details/{{color}}\"` or `[routerLink]=\"['/details', color]\"`.",
          "In the details component, **ActivatedRoute** catches the parameter from the URL. `this.route.params.subscribe(data => …)` works like a Promise's `.then()`, and keeps listening if the parameter changes. If it won't change while you're on the page, `this.route.snapshot.params['parametri']` reads it once."
        ],
        ka: [
          "**შიდა ნავიგაცია** (dynamic route) გვჭირდება, როცა ქარდზე/ღილაკზე დაჭერით შიდა გვერდზე უნდა გადავიდეთ და URL-ში პარამეტრი გავატანოთ: `/details/red`, `/products/15`.",
          "route-ში `:` path-ის ნაწილს დინამიურს ხდის: `{ path: 'details/:parametri', component: Details }`. ორწერტილი აუცილებელია.",
          "ბმული URL-ს აწყობს: `routerLink=\"/details/{{color}}\"` ან `[routerLink]=\"['/details', color]\"`.",
          "details კომპონენტში **ActivatedRoute** URL-ში მიმავალ პარამეტრს იჭერს. `this.route.params.subscribe(data => …)` Promise-ის `.then()`-ის ანალოგია და აგრძელებს მოსმენას, თუ პარამეტრი შეიცვლება. თუ გვერდზე ყოფნისას არ შეიცვლება, `this.route.snapshot.params['parametri']` მას ერთხელ წაიკითხავს."
        ]
      },
      code: {
        lang: "ts",
        src: `// app.routes.ts
// { path: 'details/:parametri', component: Details }

// home.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: \`
    @for (color of colorArr; track $index) {
      <button [style.backgroundColor]="color" routerLink="/details/{{ color }}">{{ color }}</button>
    }
  \`
})
export class Home {
  colorArr: string[] = ['red', 'blue', 'green', 'pink', 'purple'];
}

// details.ts
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  template: \`<h1 [style.color]="feri">{{ feri }}</h1>\`
})
export class Details {
  feri!: string;

  constructor(private route: ActivatedRoute) {
    this.route.params.subscribe((data: any) => {
      this.feri = data.parametri;
    });
  }
}`
      },
      explain: [
        { l: "2", en: "`:parametri` is the dynamic part of the path.", ka: "`:parametri` path-ის დინამიური ნაწილია." },
        { l: "12-14", en: "Each button links to `/details/<its color>`.", ka: "თითოეული ღილაკი `/details/<მისი ფერი>`-ზე მიდის." },
        { l: "31", en: "Inject ActivatedRoute through the constructor.", ka: "ActivatedRoute კონსტრუქტორით შემოგვაქვს." },
        { l: "32-34", en: "Subscribe to the params and save the one named `parametri`.", ka: "params-ზე subscribe და `parametri` სახელის მქონე პარამეტრის შენახვა." }
      ],
      practice: [
        {
          task: { en: "Create a route `user/:id` and a page that shows \"User #id\".", ka: "შექმენი route `user/:id` და გვერდი, რომელიც აჩვენებს „User #id“-ს." },
          solution: { lang: "ts", src: `// routes: { path: 'user/:id', component: UserPage }
export class UserPage {
  id = '';
  constructor(route: ActivatedRoute) {
    this.id = route.snapshot.params['id'];
  }
}
// template: <h1>User #{{ id }}</h1>` }
        },
        {
          task: { en: "From a list of products, link each title to `/products/:id` using the array syntax of routerLink.", ka: "პროდუქტების სიიდან თითოეული სათაური `/products/:id`-ზე მიაბი routerLink-ის მასივის სინტაქსით." },
          solution: { lang: "html", src: `@for (p of products; track p.id) {
  <a [routerLink]="['/products', p.id]">{{ p.title }}</a>
}` }
        },
        {
          task: { en: "On the product details page, find the product by id in an array and show \"Not found\" if it doesn't exist. Use the modern `inject()` instead of the constructor.", ka: "პროდუქტის დეტალების გვერდზე მასივში id-ით იპოვე პროდუქტი და აჩვენე „Not found“, თუ არ არსებობს. კონსტრუქტორის ნაცვლად თანამედროვე `inject()` გამოიყენე." },
          solution: { lang: "ts", src: `import { inject } from '@angular/core';

export class ProductDetails {
  private route = inject(ActivatedRoute);
  products = [{ id: 1, title: 'Mouse' }, { id: 2, title: 'Laptop' }];
  product = this.products.find(p => p.id === Number(this.route.snapshot.params['id']));
}
// template:
// @if (product) { <h1>{{ product.title }}</h1> } @else { <p>Not found</p> }` },
          note: { en: "URL params are always strings, so convert with `Number()` before comparing to a numeric id.", ka: "URL-ის პარამეტრები ყოველთვის სტრინგია, ამიტომ რიცხვით id-სთან შედარებამდე `Number()`-ით გარდაქმენი." }
        }
      ],
      tips: [
        { t: "do", en: "Use `params.subscribe` when the user can go from one details page to another without leaving the component.", ka: "`params.subscribe` გამოიყენე, როცა მომხმარებელს კომპონენტის დატოვების გარეშე ერთი დეტალების გვერდიდან მეორეზე გადასვლა შეუძლია." },
        { t: "dont", en: "Forgetting the `:` in the route makes it a fixed path.", ka: "route-ში `:`-ის დავიწყება მას ფიქსირებულ path-ად აქცევს." },
        { t: "note", en: "The parameter name in the route must match what you read: `:parametri` → `params['parametri']`.", ka: "route-ში პარამეტრის სახელი უნდა ემთხვეოდეს წაკითხულს: `:parametri` → `params['parametri']`." }
      ],
      quiz: [
        { q: { en: "Which route has a dynamic id?", ka: "რომელ route-ს აქვს დინამიური id?" }, a: ["products/id", "products/:id", "products/{id}"], c: 1, why: { en: "The colon marks a parameter.", ka: "ორწერტილი პარამეტრს აღნიშნავს." } },
        { q: { en: "Which service reads URL parameters?", ka: "რომელი სერვისი კითხულობს URL-ის პარამეტრებს?" }, a: ["Router", "ActivatedRoute", "HttpClient"], c: 1, why: { en: "ActivatedRoute = the current route.", ka: "ActivatedRoute = მიმდინარე route." } },
        { q: { en: "URL parameters are always of type…", ka: "URL-ის პარამეტრები ყოველთვის ამ ტიპისაა…" }, a: ["number", "string", "any object"], c: 1, why: { en: "Convert with Number() if needed.", ka: "საჭიროების შემთხვევაში Number()-ით გარდაქმენი." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/routing/read-route-state" }]
    },

    /* ---------------------------------------------------- 16 */
    {
      id: "query-params",
      title: { en: "Query params", ka: "Query params" },
      from: { en: "Angular lecture 9", ka: "Angular ლექცია 9" },
      keywords: "query params ?category= snapshot observable router.navigate queryParams subscribe filter",
      theory: {
        en: [
          "**Query params** pass data between components through the URL after `?`, as `key=value`: `http://localhost:4200/items?category=books`. Unlike route params, they're optional and great for filters, search and sorting.",
          "Send them with `router.navigate`, which navigates from code: `this.router.navigate(['/items'], { queryParams: { category: 'books' } })`.",
          "Two ways to read them:\n- **Snapshot**: `this.route.snapshot.queryParams['name']`. Reads **once**, when the component is created. If the parameter changes later, the display won't update. Good when you set the params in one component and then go to a results page.\n- **Observable**: `this.route.queryParams.subscribe(params => …)`. **Always listens**; when the parameter changes, the display updates right away. Good when the parameter can change while staying on the same component.",
          "`??` (nullish coalescing) gives a fallback if the value is null/undefined: `params['category'] ?? ''`."
        ],
        ka: [
          "**Query params** კომპონენტებს შორის მონაცემებს URL-ის სახით, `?`-ის შემდეგ `key=value` ფორმით გადასცემს: `http://localhost:4200/items?category=books`. route-ის პარამეტრებისგან განსხვავებით არჩევითია და ფილტრებისთვის, ძებნისა და დალაგებისთვის შესანიშნავია.",
          "გაგზავნა `router.navigate`-ით, რომელიც კოდიდან ნავიგაციას აკეთებს: `this.router.navigate(['/items'], { queryParams: { category: 'books' } })`.",
          "წაკითხვის 2 მიდგომა:\n- **Snapshot**: `this.route.snapshot.queryParams['name']`. **ერთხელ** კითხულობს, კომპონენტის შექმნისას. თუ შემდეგ პარამეტრი შეიცვლება, დისპლეი არ განახლდება. გამოიყენება, როცა პარამეტრი სხვა კომპონენტში ერთხელ სეტდება და შემდეგ შედეგების გვერდზე გადადიხარ.\n- **Observable**: `this.route.queryParams.subscribe(params => …)`. მუდმივად **„უსმენს“**; თუ პარამეტრი შეიცვლება, დისპლეი იქვე განახლდება. გამოიყენება, როცა პარამეტრის შეცვლა იმავე კომპონენტზე ყოფნისასაც შეიძლება.",
          "`??` (nullish coalescing) სათადარიგო მნიშვნელობას იძლევა, თუ მნიშვნელობა null/undefined-ია: `params['category'] ?? ''`."
        ]
      },
      code: {
        lang: "ts",
        src: `// search.ts — choose a category, then navigate
export class Search {
  selectedCategory = '';
  categories = ['books', 'music', 'gym', 'games', 'sports'];
  constructor(private router: Router) {}

  filter() {
    this.router.navigate(['/items'], {
      queryParams: { category: this.selectedCategory }
    });
  }
}

// items.ts — listens, so buttons on this page also update the list
export class Items {
  allItems = [
    { name: 'Harry Potter', category: 'books' },
    { name: 'Guitar', category: 'music' },
    { name: 'Chess', category: 'games' }
  ];
  filteredItems: { name: string; category: string }[] = [];
  activeCategory = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.activeCategory = params['category'] ?? '';
      this.filteredItems = this.activeCategory
        ? this.allItems.filter(item => item.category === this.activeCategory)
        : [...this.allItems];
    });
  }

  changeCategory(category: string) {
    this.router.navigate(['/items'], { queryParams: { category } });
  }
}

// results.ts — snapshot: read once
// ngOnInit() { this.name = this.route.snapshot.queryParams['name'] ?? ''; }`
      },
      explain: [
        { l: "7-11", en: "Programmatic navigation with `?category=…` in the URL.", ka: "პროგრამული ნავიგაცია URL-ში `?category=…`-ით." },
        { l: "26-33", en: "Subscribe: every time the query changes, recompute the filtered list.", ka: "subscribe: query-ის ყოველ ცვლილებაზე გაფილტრული სია თავიდან ითვლება." },
        { l: "28", en: "No category → empty string → show everything.", ka: "კატეგორიის გარეშე → ცარიელი სტრინგი → ყველაფრის ჩვენება." },
        { l: "35-37", en: "Buttons on the same page change the URL; the subscription updates the list.", ka: "იმავე გვერდზე ღილაკები URL-ს ცვლის; subscription სიას ანახლებს." },
        { l: "41", en: "Snapshot version: reads the value only once.", ka: "Snapshot ვერსია: მნიშვნელობას მხოლოდ ერთხელ კითხულობს." }
      ],
      practice: [
        {
          task: { en: "Navigate to `/search?q=angular` from a button.", ka: "ღილაკიდან გადადი `/search?q=angular`-ზე." },
          solution: { lang: "ts", src: `go() {
  this.router.navigate(['/search'], { queryParams: { q: 'angular' } });
}` }
        },
        {
          task: { en: "On `/result`, read `name`, `age` and `email` once with snapshot (form → results example from class).", ka: "`/result`-ზე snapshot-ით ერთხელ წაიკითხე `name`, `age` და `email` (კლასის form → results მაგალითი)." },
          solution: { lang: "ts", src: `ngOnInit() {
  const q = this.route.snapshot.queryParams;
  this.name = q['name'] ?? '';
  this.age = q['age'] ?? '';
  this.email = q['email'] ?? '';
}` }
        },
        {
          task: { en: "Keep a select box in sync with the URL: choosing a subject updates `?subject=`, and opening a URL with `?subject=Maths` pre-selects it (students example from class).", ka: "select სინქრონში შეინახე URL-თან: საგნის არჩევა `?subject=`-ს ანახლებს, `?subject=Maths`-იანი URL-ის გახსნა კი მას წინასწარ ირჩევს (კლასის students მაგალითი)." },
          solution: { lang: "ts", src: `// template:
// <select [(ngModel)]="currentSubject" (ngModelChange)="onSubjectChange()">…</select>

ngOnInit() {
  this.route.queryParams.subscribe(params => {
    this.currentSubject = params['subject'] ?? '';
  });
}
onSubjectChange() {
  this.router.navigate(['/students'], {
    queryParams: this.currentSubject ? { subject: this.currentSubject } : {}
  });
}` }
        }
      ],
      tips: [
        { t: "do", en: "Put filters in query params: users can bookmark and share the filtered page.", ka: "ფილტრები query params-ში ჩაწერე: მომხმარებელს გაფილტრული გვერდის შენახვა და გაზიარება შეეძლება." },
        { t: "dont", en: "Using snapshot when the param changes on the same page: the view won't update.", ka: "snapshot-ის გამოყენება, როცა პარამეტრი იმავე გვერდზე იცვლება: ხედი არ განახლდება." },
        { t: "note", en: "Route params identify *which* item (`/products/5`); query params describe *how* to show a list (`?sort=price`).", ka: "route-ის პარამეტრი ამბობს, *რომელი* ელემენტი (`/products/5`); query params — *როგორ* აჩვენოს სია (`?sort=price`)." }
      ],
      quiz: [
        { q: { en: "In `/items?category=books`, what is the query param?", ka: "`/items?category=books`-ში რა არის query param?" }, a: ["items", "category=books", "/items"], c: 1, why: { en: "Everything after `?`.", ka: "ყველაფერი `?`-ის შემდეგ." } },
        { q: { en: "Which approach updates the view when the param changes on the same page?", ka: "რომელი მიდგომა ანახლებს ხედს, როცა პარამეტრი იმავე გვერდზე იცვლება?" }, a: ["snapshot", "queryParams.subscribe"], c: 1, why: { en: "The observable keeps listening.", ka: "observable მუდმივად უსმენს." } },
        { q: { en: "How do you navigate from TypeScript code?", ka: "როგორ გადავიდეთ TypeScript კოდიდან?" }, a: ["router.navigate([...])", "window.href", "routerLink()"], c: 0, why: { en: "Router.navigate does programmatic navigation.", ka: "Router.navigate პროგრამულ ნავიგაციას აკეთებს." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/routing/read-route-state#query-parameters" }]
    },

    /* ---------------------------------------------------- 17 */
    {
      id: "nested-routes",
      title: { en: "Nested routes", ka: "შიდა (nested) მარშრუტები" },
      from: { en: "Angular lecture 9", ka: "Angular ლექცია 9" },
      keywords: "nested routes children redirectTo pathMatch full child router-outlet tabs",
      theory: {
        en: [
          "**Nested routes** let a component have its **own** `<router-outlet>` and inner navigation, like tabs inside a profile page: `/user/info`, `/user/hobbies`.",
          "In the routes, `children` lists the parent component's inner paths. `redirectTo` sends the user to another path automatically; with `pathMatch: 'full'` it only fires on an exact match.",
          "The parent component's template contains its own `<router-outlet>`, where the child components appear. Its links can be relative: `routerLink=\"info\"` (no leading `/`) means \"inside the current route\"."
        ],
        ka: [
          "**Nested routes** კომპონენტს **საკუთარ** `<router-outlet>`-ს და შიდა ნავიგაციას აძლევს, როგორც ტაბები პროფილის გვერდზე: `/user/info`, `/user/hobbies`.",
          "route-ებში `children` მშობელი კომპონენტის შიდა path-ებს ჩამოთვლის. `redirectTo` მომხმარებელს ავტომატურად სხვა path-ზე გადაამისამართებს; `pathMatch: 'full'`-ით მხოლოდ ზუსტ დამთხვევაზე მუშაობს.",
          "მშობელი კომპონენტის შაბლონი საკუთარ `<router-outlet>`-ს შეიცავს, სადაც children კომპონენტები ჩანს. მისი ბმულები შეიძლება ფარდობითი იყოს: `routerLink=\"info\"` (წინ `/`-ის გარეშე) ნიშნავს „მიმდინარე route-ის შიგნით“."
        ]
      },
      code: {
        lang: "ts",
        src: `// app.routes.ts
export const routes: Routes = [
  {
    path: 'user',
    component: UserComponent,
    children: [
      { path: '', redirectTo: 'info', pathMatch: 'full' },
      { path: 'info', component: InfoComponent },
      { path: 'hobbies', component: HobbiesComponent }
    ]
  },
  { path: '', redirectTo: 'user', pathMatch: 'full' }
];

// user.html (the parent has its own outlet)
// <h2>Andro Kutateladze</h2>
// <nav>
//   <a routerLink="info" routerLinkActive="active">Info</a>
//   <a routerLink="hobbies" routerLinkActive="active">Hobbies</a>
// </nav>
// <hr>
// <router-outlet></router-outlet>

// hobbies.ts
// hobbies = ['exercising', 'swimming', 'eating', 'sleeping'];`
      },
      explain: [
        { l: "4-5", en: "The parent route `/user` shows UserComponent.", ka: "მშობელი route `/user` UserComponent-ს აჩვენებს." },
        { l: "6-10", en: "Its children: `/user` alone redirects to `/user/info`.", ka: "მისი შვილები: მხოლოდ `/user` `/user/info`-ზე გადამისამართდება." },
        { l: "12", en: "The site root redirects to `/user`.", ka: "საიტის ძირი `/user`-ზე გადამისამართდება." },
        { l: "18-19", en: "Relative links: they stay inside `/user`.", ka: "ფარდობითი ბმულები: `/user`-ის შიგნით რჩება." },
        { l: "22", en: "The child pages appear in this inner outlet.", ka: "შვილი გვერდები ამ შიდა outlet-ში ჩანს." }
      ],
      practice: [
        {
          task: { en: "Add a third tab `skills` to the user page.", ka: "მომხმარებლის გვერდს მესამე ტაბი `skills` დაამატე." },
          solution: { lang: "ts", src: `// children: { path: 'skills', component: SkillsComponent }
// user.html: <a routerLink="skills" routerLinkActive="active">Skills</a>` }
        },
        {
          task: { en: "Make `/user` open the `hobbies` tab by default instead of `info`.", ka: "`/user` ნაგულისხმევად `info`-ს ნაცვლად `hobbies` ტაბზე გახსენი." },
          solution: { lang: "ts", src: `{ path: '', redirectTo: 'hobbies', pathMatch: 'full' }` }
        },
        {
          task: { en: "Build `/settings` with children `profile`, `password`, `notifications`, a side menu in the parent, and `/settings` redirecting to `profile`.", ka: "ააწყე `/settings` შვილებით `profile`, `password`, `notifications`, მშობელში გვერდითი მენიუთი და `/settings`-ის `profile`-ზე გადამისამართებით." },
          solution: { lang: "ts", src: `{
  path: 'settings', component: Settings,
  children: [
    { path: '', redirectTo: 'profile', pathMatch: 'full' },
    { path: 'profile', component: ProfileSettings },
    { path: 'password', component: PasswordSettings },
    { path: 'notifications', component: NotificationSettings }
  ]
}
// settings.html:
// <aside> <a routerLink="profile">Profile</a> … </aside>
// <section><router-outlet /></section>` }
        }
      ],
      tips: [
        { t: "do", en: "Use nested routes for tabs and dashboards that share a layout.", ka: "nested routes გამოიყენე ტაბებისა და dashboard-ებისთვის, რომლებსაც საერთო განლაგება აქვთ." },
        { t: "dont", en: "Forgetting the `<router-outlet>` in the parent: children have nowhere to appear.", ka: "მშობელში `<router-outlet>`-ის დავიწყება: შვილებს გამოსაჩენი ადგილი არ აქვთ." },
        { t: "note", en: "A redirect from `''` needs `pathMatch: 'full'`, otherwise it would match every path.", ka: "`''`-იდან გადამისამართებას `pathMatch: 'full'` სჭირდება, თორემ ყველა path-ს დაემთხვეოდა." }
      ],
      quiz: [
        { q: { en: "Which property lists a route's inner paths?", ka: "რომელი თვისება ჩამოთვლის route-ის შიდა path-ებს?" }, a: ["routes", "children", "nested"], c: 1, why: { en: "children: [...].", ka: "children: [...]." } },
        { q: { en: "Where do child components appear?", ka: "სად ჩანს შვილი კომპონენტები?" }, a: [{ en: "In the parent component's own router-outlet", ka: "მშობელი კომპონენტის საკუთარ router-outlet-ში" }, { en: "In app.html's outlet", ka: "app.html-ის outlet-ში" }], c: 0, why: { en: "Each level has its own outlet.", ka: "ყოველ დონეს საკუთარი outlet აქვს." } },
        { q: { en: "`routerLink=\"info\"` (no slash) is…", ka: "`routerLink=\"info\"` (დახრილი ხაზის გარეშე) არის…" }, a: [{ en: "relative to the current route", ka: "მიმდინარე route-ის მიმართ ფარდობითი" }, { en: "an error", ka: "შეცდომა" }, { en: "an external link", ka: "გარე ბმული" }], c: 0, why: { en: "It becomes /user/info.", ka: "ის /user/info ხდება." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/routing/define-routes#nested-routes" }]
    },

    /* ---------------------------------------------------- 18 */
    {
      id: "services",
      title: { en: "Services and dependency injection", ka: "სერვისები და dependency injection" },
      from: { en: "Angular lecture 10", ka: "Angular ლექცია 10" },
      keywords: "service injectable providedIn root inject constructor dependency injection ng g s shared state cart",
      theory: {
        en: [
          "A **service** is a simple and safe way to share data and logic between components. It's created **once** and then **injected** into whichever components need it, so they all see the same data (e.g. a cart).",
          "Create one with `ng g s MyService`. Inject it in two ways:\n- through the constructor: `constructor(private myService: MyService) {}`\n- with the `inject` function: `myService = inject(MyService);`",
          "Best practices from class:\n- one service = one responsibility\n- components contain only display logic; calculations, filtering and processing go in the service\n- the name says what it does: `CartService`, `AuthService`, `StudentService`\n- always `providedIn: 'root'`, so it's global (one shared instance)",
          "Make the service `public` in the constructor if the template uses it directly (`{{ cartService.getTotal() }}`)."
        ],
        ka: [
          "**სერვისი** კომპონენტებს შორის ინფორმაციისა და ლოგიკის გაცვლის მარტივი და უსაფრთხო გზაა. ის **ერთხელ** იქმნება და შემდეგ სასურველ კომპონენტებში **inject-დება**, ამიტომ ყველა ერთსა და იმავე მონაცემს ხედავს (მაგ. კალათა).",
          "შექმნა: `ng g s MyService`. კომპონენტში ორი გზით ჩაინჯექთება:\n- კონსტრუქტორით: `constructor(private myService: MyService) {}`\n- `inject` ფუნქციით: `myService = inject(MyService);`",
          "საუკეთესო პრაქტიკა კლასიდან:\n- ერთი სერვისი = ერთი პასუხისმგებლობა\n- კომპონენტში მხოლოდ დისპლეის ლოგიკა; გამოთვლა, ფილტრაცია, დამუშავება სერვისში\n- სახელი ასახავდეს ფუნქციას: `CartService`, `AuthService`, `StudentService`\n- ყოველთვის `providedIn: 'root'` — რომ გლობალური იყოს (ერთი საერთო ეგზემპლარი)",
          "სერვისი კონსტრუქტორში `public` გახადე, თუ შაბლონი მას პირდაპირ იყენებს (`{{ cartService.getTotal() }}`)."
        ]
      },
      code: {
        lang: "ts",
        src: `// cart-service.ts  (ng g s cart-service)
import { Injectable } from '@angular/core';

interface CartItem { name: string; price: number; }

@Injectable({ providedIn: 'root' })
export class CartService {
  items: CartItem[] = [];

  addItem(item: CartItem) { this.items.push(item); }
  removeItem(index: number) { this.items.splice(index, 1); }
  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}

// products.ts — inject with the constructor
export class Products {
  products = [{ name: 'Pizza', price: 18 }, { name: 'Cola', price: 3 }];
  constructor(public cartService: CartService) {}
  addToCart(p: CartItem) { this.cartService.addItem(p); }
}

// cart.ts — inject with inject()
export class Cart {
  cartService = inject(CartService);
}
// cart.html
// @for (item of cartService.items; track $index) {
//   <p>{{ item.name }} {{ item.price }} <button (click)="cartService.removeItem($index)">delete</button></p>
// }
// <h1>{{ cartService.getTotal() }}</h1>`
      },
      explain: [
        { l: "6", en: "`providedIn: 'root'`: one instance for the whole app.", ka: "`providedIn: 'root'`: ერთი ეგზემპლარი მთელი აპლიკაციისთვის." },
        { l: "8-15", en: "The data and all the logic live in the service.", ka: "მონაცემები და მთელი ლოგიკა სერვისშია." },
        { l: "20", en: "Constructor injection; `public` so the template can use it too.", ka: "კონსტრუქტორით inject; `public`, რომ შაბლონმაც გამოიყენოს." },
        { l: "26", en: "The modern `inject()` way: no constructor needed.", ka: "თანამედროვე `inject()` გზა: კონსტრუქტორი საჭირო არ არის." },
        { l: "28-32", en: "Products and Cart are separate components but see the same items.", ka: "Products და Cart ცალკე კომპონენტებია, მაგრამ ერთსა და იმავე items-ს ხედავენ." }
      ],
      practice: [
        {
          task: { en: "Create a `CounterService` with `count`, `increment()`, `decrement()`, `reset()`.", ka: "შექმენი `CounterService` `count`-ით, `increment()`, `decrement()`, `reset()` მეთოდებით." },
          solution: { lang: "ts", src: `@Injectable({ providedIn: 'root' })
export class CounterService {
  count = 0;
  increment() { this.count++; }
  decrement() { this.count--; }
  reset() { this.count = 0; }
}` }
        },
        {
          task: { en: "Show the count in one component (`upper`) and the buttons in another (`panel`): both use the same service.", ka: "რიცხვი ერთ კომპონენტში აჩვენე (`upper`), ღილაკები კი მეორეში (`panel`): ორივე ერთ სერვისს იყენებს." },
          solution: { lang: "ts", src: `// upper.ts:  constructor(public counter: CounterService) {}
//   <h1>count is {{ counter.count }}</h1>
// panel.ts:  counter = inject(CounterService);
//   <button (click)="counter.increment()">add</button>
//   <button (click)="counter.decrement()">subtract</button>` }
        },
        {
          task: { en: "Write a `StudentService` with a private list of students `{name, subject, grade}`, `getStudents()`, `addStudent()`, `removeStudent(index)`, and `getBySubject(subject)` using filter.", ka: "დაწერე `StudentService` სტუდენტების private სიით `{name, subject, grade}`, `getStudents()`, `addStudent()`, `removeStudent(index)` და `getBySubject(subject)` filter-ით." },
          solution: { lang: "ts", src: `interface Student { name: string; subject: string; grade: number; }

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { name: 'sandro', subject: 'Maths', grade: 88 },
    { name: 'nika', subject: 'Science', grade: 45 }
  ];
  getStudents(): Student[] { return this.students; }
  addStudent(s: Student) { this.students.push(s); }
  removeStudent(index: number) { this.students.splice(index, 1); }
  getBySubject(subject: string) {
    return this.students.filter(s => s.subject === subject);
  }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Move API calls and calculations out of components into services.", ka: "API გამოძახებები და გამოთვლები კომპონენტებიდან სერვისებში გადაიტანე." },
        { t: "dont", en: "Creating a service with `new CartService()` gives a separate copy: always inject it.", ka: "სერვისის `new CartService()`-ით შექმნა ცალკე ასლს იძლევა: ყოველთვის inject გამოიყენე." },
        { t: "note", en: "Dependency injection = Angular creates the object and hands it to you.", ka: "Dependency injection = Angular ქმნის ობიექტს და გაწვდის." }
      ],
      quiz: [
        { q: { en: "Which command creates a service?", ka: "რომელი ბრძანება ქმნის სერვისს?" }, a: ["ng g c", "ng g s", "ng g e"], c: 1, why: { en: "s = service.", ka: "s = service." } },
        { q: { en: "What does `providedIn: 'root'` mean?", ka: "რას ნიშნავს `providedIn: 'root'`?" }, a: [{ en: "One shared instance for the whole app", ka: "ერთი საერთო ეგზემპლარი მთელი აპლიკაციისთვის" }, { en: "Only the root component can use it", ka: "მხოლოდ root კომპონენტს შეუძლია გამოყენება" }], c: 0, why: { en: "It's global.", ka: "ის გლობალურია." } },
        { q: { en: "Two ways to get a service in a component?", ka: "სერვისის კომპონენტში შემოტანის ორი გზა?" }, a: [{ en: "constructor injection and inject()", ka: "კონსტრუქტორით inject და inject()" }, { en: "import and new", ka: "import და new" }, { en: "@Input and @Output", ka: "@Input და @Output" }], c: 0, why: { en: "Both are dependency injection.", ka: "ორივე dependency injection-ია." } },
        { q: { en: "Where should filtering logic go?", ka: "სად უნდა იყოს ფილტრაციის ლოგიკა?" }, a: [{ en: "In the service", ka: "სერვისში" }, { en: "In the template", ka: "შაბლონში" }, { en: "In index.html", ka: "index.html-ში" }], c: 0, why: { en: "Components handle display only.", ka: "კომპონენტები მხოლოდ ჩვენებას ამუშავებენ." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/di" }]
    },

    /* ---------------------------------------------------- 19 */
    {
      id: "rxjs",
      title: { en: "RxJS: Observable, Subject, BehaviorSubject", ka: "RxJS: Observable, Subject, BehaviorSubject" },
      from: { en: "Angular lecture 10", ka: "Angular ლექცია 10" },
      keywords: "rxjs observable subscribe pipe map filter tap debounceTime subject behaviorsubject asObservable async pipe takeUntilDestroyed $",
      theory: {
        en: [
          "**RxJS** (Reactive Extensions for JavaScript) is a reactive programming library. `subscribe` \"connects\" to a data source and tells us about every change, like a YouTube subscription notification. Angular uses it in routing, forms and HTTP requests.",
          "An **Observable** is like a function that gives answers little by little: one, several, an error, or nothing. `subscribe({ next, error, complete })`; usually we use only `next`: `obs$.subscribe(value => …)`.",
          "Operators inside `.pipe(...)`:\n- `map`: transforms each value\n- `filter`: lets only some values through\n- `tap`: for debugging, shows the value without changing it\n- `debounceTime(300)`: doesn't let events through too often (search boxes)",
          "**Subject vs BehaviorSubject**: a `Subject` gives late subscribers nothing from before. A `BehaviorSubject` remembers the **last value**, so even a late subscriber gets it immediately. In services, BehaviorSubject is the better choice. Expose it with `asObservable()` so outsiders can only read, not `.next()`."
        ],
        ka: [
          "**RxJS** (Reactive Extensions for JavaScript) რეაქტიული პროგრამირების ბიბლიოთეკაა. `subscribe` ინფოს წყაროს „უერთდება“ და ყოველ ცვლილებას გვატყობინებს (YouTube-ის გამოწერის შეტყობინების მსგავსად). Angular მას იყენებს routing-ში, ფორმებში, HTTP request-ებში.",
          "**Observable** ფუნქციის მსგავსია, რომელიც ნელ-ნელა აბრუნებს პასუხებს: ერთს, რამდენიმეს, ერორს ან არაფერს. `subscribe({ next, error, complete })`; ძირითადად მხოლოდ `next`-ს ვიყენებთ: `obs$.subscribe(value => …)`.",
          "ოპერატორები `.pipe(...)`-ში:\n- `map`: თითოეულ მნიშვნელობას გარდაქმნის\n- `filter`: მხოლოდ ზოგს ატარებს\n- `tap`: debug-ისთვის, მნიშვნელობას შეუცვლელად აჩვენებს\n- `debounceTime(300)`: event-ს ზედმეტად ხშირად არ უშვებს (ძებნის ველი)",
          "**Subject და BehaviorSubject**: `Subject` გვიან დასაბსქრაიბებულს წინა მონაცემს არ აძლევს. `BehaviorSubject` **ბოლო value-ს** იმახსოვრებს, ამიტომ გვიან მოსულიც მაშინვე იღებს. სერვისებში BehaviorSubject სჯობია. გარეთ `asObservable()`-ით გაიტანე, რომ გარედან მხოლოდ კითხვა შეიძლებოდეს და `.next()` — არა."
        ]
      },
      code: {
        lang: "ts",
        src: `import { of, Subject, BehaviorSubject } from 'rxjs';
import { map, filter, tap } from 'rxjs/operators';

of(1, 2, 3).pipe(map(n => n * 2)).subscribe(console.log);          // 2 4 6
of(1, 2, 3, 4, 5).pipe(filter(n => n > 3)).subscribe(console.log); // 4 5
of(1, 2).pipe(tap(n => console.log('before:', n)), map(n => n * 10)).subscribe(console.log);

const subject = new Subject<string>();
subject.next('hello');
subject.subscribe(v => console.log('subject:', v));   // nothing: it came too late

const bSubject = new BehaviorSubject<string>('first');
bSubject.next('hello');
bSubject.subscribe(v => console.log('behavior:', v)); // "hello"

// notification-service.ts
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private message$ = new BehaviorSubject<string>('');
  notification$ = this.message$.asObservable();
  send(message: string) { this.message$.next(message); }
}

// banner.ts — the async pipe subscribes and unsubscribes for us
// notification$ = inject(NotificationService).notification$;
// template: <p>{{ notification$ | async }}</p>`
      },
      explain: [
        { l: "4-6", en: "`of` creates an Observable of values; operators transform them in the pipe.", ka: "`of` მნიშვნელობების Observable-ს ქმნის; ოპერატორები მათ pipe-ში გარდაქმნის." },
        { l: "8-10", en: "A plain Subject: subscribing after `next` misses the value.", ka: "ჩვეულებრივი Subject: `next`-ის შემდეგ subscribe მნიშვნელობას ვეღარ იღებს." },
        { l: "12-14", en: "A BehaviorSubject replays the latest value to the new subscriber.", ka: "BehaviorSubject ახალ subscriber-ს ბოლო მნიშვნელობას აძლევს." },
        { l: "19-20", en: "Private subject, public read-only observable. The `$` suffix marks an Observable.", ka: "private subject, public მხოლოდ წასაკითხი observable. `$` სუფიქსი Observable-ს აღნიშნავს." },
        { l: "24-26", en: "`| async` shows the latest value and unsubscribes automatically when the component dies.", ka: "`| async` ბოლო მნიშვნელობას აჩვენებს და კომპონენტის სიკვდილისას ავტომატურად unsubscribe-ს აკეთებს." }
      ],
      practice: [
        {
          task: { en: "With `of(5, 10, 15, 20)`, keep values above 8 and add 1 to each.", ka: "`of(5, 10, 15, 20)`-ით დატოვე 8-ზე მეტი მნიშვნელობები და თითოეულს 1 მიუმატე." },
          solution: { lang: "ts", src: `of(5, 10, 15, 20)
  .pipe(filter(n => n > 8), map(n => n + 1))
  .subscribe(console.log); // 11 16 21` }
        },
        {
          task: { en: "Build trigger/banner components: buttons in one send \"success\"/\"error\" through NotificationService, the other shows it with the async pipe.", ka: "ააწყე trigger/banner კომპონენტები: ერთში ღილაკები NotificationService-ით „success“/„error“-ს აგზავნის, მეორე async pipe-ით აჩვენებს." },
          solution: { lang: "ts", src: `// trigger.ts
constructor(private notificationService: NotificationService) {}
sendSuccess() { this.notificationService.send('we got success'); }
sendError() { this.notificationService.send('we have an error'); }

// banner.ts
private notificationService = inject(NotificationService);
notification$ = this.notificationService.notification$;
// <p>{{ notification$ | async }}</p>` }
        },
        {
          task: { en: "Search with debounce: listen to an input's changes, wait 300 ms after typing stops, then log the value. Clean up automatically.", ka: "ძებნა debounce-ით: input-ის ცვლილებებს მოუსმინე, წერის შეწყვეტიდან 300 მწ დაელოდე და მნიშვნელობა დაბეჭდე. ავტომატურად გაასუფთავე." },
          solution: { lang: "ts", src: `import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export class SearchBox {
  query = new FormControl('');
  constructor() {
    this.query.valueChanges
      .pipe(debounceTime(300), takeUntilDestroyed())
      .subscribe(value => console.log('search', value));
  }
}
// template: <input [formControl]="query">` },
          note: { en: "`takeUntilDestroyed()` unsubscribes when the component is destroyed.", ka: "`takeUntilDestroyed()` unsubscribe-ს აკეთებს, როცა კომპონენტი ნადგურდება." }
        }
      ],
      tips: [
        { t: "do", en: "Add `$` to the end of Observable names: `notification$`, `items$`.", ka: "Observable-ის სახელს ბოლოში `$` დაურთე: `notification$`, `items$`." },
        { t: "do", en: "When the component dies, unsubscribe: use `takeUntilDestroyed()` or the `async` pipe.", ka: "კომპონენტის სიკვდილისას გააკეთე unsubscribe: `takeUntilDestroyed()` ან `async` pipe გამოიყენე." },
        { t: "do", en: "Always write an error handler for HTTP subscriptions.", ka: "HTTP subscription-ებისთვის ყოველთვის დაწერე error handler." }
      ],
      quiz: [
        { q: { en: "Which remembers the last value for new subscribers?", ka: "რომელი იმახსოვრებს ბოლო მნიშვნელობას ახალი subscriber-ებისთვის?" }, a: ["Subject", "BehaviorSubject", "of()"], c: 1, why: { en: "BehaviorSubject always has a current value.", ka: "BehaviorSubject-ს ყოველთვის აქვს მიმდინარე მნიშვნელობა." } },
        { q: { en: "Which operator is for debugging without changing values?", ka: "რომელი ოპერატორია debug-ისთვის, მნიშვნელობის შეუცვლელად?" }, a: ["map", "tap", "filter"], c: 1, why: { en: "tap just looks.", ka: "tap უბრალოდ უყურებს." } },
        { q: { en: "What does `| async` do in a template?", ka: "რას აკეთებს `| async` შაბლონში?" }, a: [{ en: "Subscribes, shows the value, unsubscribes on destroy", ka: "subscribe-ს აკეთებს, მნიშვნელობას აჩვენებს, განადგურებისას unsubscribe-ს აკეთებს" }, { en: "Makes the page async", ka: "გვერდს ასინქრონულს ხდის" }], c: 0, why: { en: "No manual subscription needed.", ka: "ხელით subscription საჭირო არ არის." } },
        { q: { en: "Why expose `asObservable()` from a service?", ka: "რატომ ვაჩენთ სერვისიდან `asObservable()`-ს?" }, a: [{ en: "So outsiders can read but not call `.next()`", ka: "რომ გარედან წაკითხვა შეიძლებოდეს და `.next()` — არა" }, { en: "It's faster", ka: "უფრო სწრაფია" }], c: 0, why: { en: "Only the service changes the state.", ka: "მდგომარეობას მხოლოდ სერვისი ცვლის." } }
      ],
      links: [{ t: "RxJS docs", u: "https://rxjs.dev/guide/overview" }, { t: "angular.dev", u: "https://angular.dev/ecosystem/rxjs-interop" }]
    },

    /* ---------------------------------------------------- 20 */
    {
      id: "httpclient",
      title: { en: "HttpClient", ka: "HttpClient" },
      from: { en: "Angular lecture 11", ka: "Angular ლექცია 11" },
      keywords: "HttpClient provideHttpClient get post put delete subscribe next error api service basket",
      theory: {
        en: [
          "To work with an API, Angular uses **HttpClient**. Turn it on once in `app.config.ts` with `provideHttpClient()`. It's injected into a **service** and returns an **Observable**, which we subscribe to in the component.",
          "HTTP methods: `get` (load data), `post` (send new data), `put` (update existing data), `delete` (delete data). With generics we say what type comes back: `this.http.get<Product[]>(url)`.",
          "Nothing is sent until someone **subscribes**. In the component: `.subscribe({ next: data => …, error: err => … })`.",
          "Cart logic from class: before adding a product, check whether it's already in the basket: if yes, `updateProduct` increases the quantity by 1; if not, `addProduct` adds it with `quantity: 1`. When decreasing, if the quantity is already 1, call `deleteProduct` instead, because quantity 0 makes no sense. `totalPrice` is a getter, recalculated automatically."
        ],
        ka: [
          "API-სთან სამუშაოდ Angular **HttpClient**-ს იყენებს. ერთხელ ჩართე `app.config.ts`-ში `provideHttpClient()`-ით. ის **სერვისში** inject-დება და **Observable**-ს აბრუნებს, რომელსაც კომპონენტში ვასაბსქრაიბებთ.",
          "HTTP მეთოდები: `get` (მონაცემების წამოღება), `post` (ახალი მონაცემის გაგზავნა), `put` (არსებულის განახლება), `delete` (წაშლა). generic-ით ვამბობთ, რა ტიპი ბრუნდება: `this.http.get<Product[]>(url)`.",
          "არაფერი იგზავნება, სანამ ვინმე **subscribe-ს** არ გააკეთებს. კომპონენტში: `.subscribe({ next: data => …, error: err => … })`.",
          "კალათის ლოგიკა კლასიდან: კალათაში დამატებამდე ვამოწმებთ, არსებობს თუ არა პროდუქტი უკვე კალათაში: თუ კი, `updateProduct`-ით რაოდენობა 1-ით იზრდება; თუ არა, `addProduct`-ით ახლად ემატება `quantity: 1`-ით. შემცირებისას, თუ რაოდენობა უკვე 1-ია, `deleteProduct` იძახება, რადგან quantity 0 აზრს მოკლებულია. `totalPrice` getter-ია და ავტომატურად გადაითვლება."
        ]
      },
      code: {
        lang: "ts",
        src: `// products-service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Product { id: number; name: string; price: number; }
export interface BasketItem { product: Product; quantity: number; price: number; }

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private url = 'https://restaurant.stepprojects.ge/api';

  getAll() { return this.http.get<Product[]>(\`\${this.url}/Products/GetAll\`); }
  getBasket() { return this.http.get<BasketItem[]>(\`\${this.url}/Baskets/GetAll\`); }
  addProduct(id: number, price: number) {
    return this.http.post(\`\${this.url}/Baskets/AddToBasket\`, { quantity: 1, price, productId: id });
  }
  updateProduct(id: number, quantity: number, price: number) {
    return this.http.put(\`\${this.url}/Baskets/UpdateBasket\`, { quantity, price, productId: id });
  }
  deleteProduct(id: number) {
    return this.http.delete(\`\${this.url}/Baskets/DeleteProduct/\${id}\`);
  }
}

// products.ts (component)
export class Products {
  private service = inject(ProductsService);
  items: Product[] = [];

  ngOnInit() {
    this.service.getAll().subscribe({
      next: data => this.items = data,
      error: err => console.log(err)
    });
  }
}`
      },
      explain: [
        { l: "10", en: "Inject HttpClient into the service (it must be provided in app.config.ts).", ka: "HttpClient სერვისში inject-დება (app.config.ts-ში უნდა იყოს provide-ებული)." },
        { l: "13-14", en: "GET with the expected type: autocomplete knows the fields.", ka: "GET მოსალოდნელი ტიპით: autocomplete ველებს იცნობს." },
        { l: "15-23", en: "POST, PUT and DELETE return Observables; nothing happens until subscribe.", ka: "POST, PUT და DELETE Observable-ს აბრუნებს; subscribe-მდე არაფერი ხდება." },
        { l: "31-36", en: "The component subscribes in ngOnInit and handles both data and errors.", ka: "კომპონენტი ngOnInit-ში subscribe-ს აკეთებს და მონაცემსაც და შეცდომასაც ამუშავებს." }
      ],
      practice: [
        {
          task: { en: "Add `provideHttpClient()` to your app config.", ka: "დაამატე `provideHttpClient()` აპლიკაციის კონფიგურაციაში." },
          solution: { lang: "ts", src: `// app.config.ts
providers: [provideRouter(routes), provideHttpClient()]` }
        },
        {
          task: { en: "Make a `PostsService.getPosts()` for jsonplaceholder and show the titles in a component.", ka: "შექმენი `PostsService.getPosts()` jsonplaceholder-ისთვის და კომპონენტში სათაურები აჩვენე." },
          solution: { lang: "ts", src: `// service
getPosts() {
  return this.http.get<{ id: number; title: string }[]>('https://jsonplaceholder.typicode.com/posts');
}
// component
posts: { id: number; title: string }[] = [];
ngOnInit() { this.service.getPosts().subscribe(p => this.posts = p); }
// @for (p of posts; track p.id) { <p>{{ p.title }}</p> }` }
        },
        {
          task: { en: "Write the basket component's `increase(item)` and `decrease(item)` following the class logic, plus a `totalPrice` getter.", ka: "დაწერე კალათის კომპონენტის `increase(item)` და `decrease(item)` კლასის ლოგიკით, და `totalPrice` getter." },
          solution: { lang: "ts", src: `increase(item: BasketItem) {
  this.service.updateProduct(item.product.id, item.quantity + 1, item.price)
    .subscribe(() => this.load());
}

decrease(item: BasketItem) {
  if (item.quantity === 1) {
    this.service.deleteProduct(item.product.id).subscribe(() => this.load());
  } else {
    this.service.updateProduct(item.product.id, item.quantity - 1, item.price)
      .subscribe(() => this.load());
  }
}

get totalPrice(): number {
  return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}` }
        }
      ],
      tips: [
        { t: "do", en: "Keep URLs and HTTP calls in services; components only subscribe.", ka: "URL-ები და HTTP გამოძახებები სერვისებში შეინახე; კომპონენტები მხოლოდ subscribe-ს აკეთებენ." },
        { t: "dont", en: "\"No provider for HttpClient\" = you forgot `provideHttpClient()`.", ka: "„No provider for HttpClient“ = `provideHttpClient()` დაგავიწყდა." },
        { t: "note", en: "Forgetting `.subscribe()` means the request is never sent.", ka: "`.subscribe()`-ის დავიწყება ნიშნავს, რომ მოთხოვნა არასდროს გაიგზავნება." }
      ],
      quiz: [
        { q: { en: "What does `http.get()` return?", ka: "რას აბრუნებს `http.get()`?" }, a: [{ en: "An Observable", ka: "Observable-ს" }, { en: "A Promise", ka: "Promise-ს" }, { en: "The data", ka: "მონაცემს" }], c: 0, why: { en: "You must subscribe to get the data.", ka: "მონაცემის მისაღებად subscribe აუცილებელია." } },
        { q: { en: "Where do you enable HttpClient?", ka: "სად ირთვება HttpClient?" }, a: ["app.config.ts → provideHttpClient()", "index.html", "every component"], c: 0, why: { en: "Once, for the whole app.", ka: "ერთხელ, მთელი აპლიკაციისთვის." } },
        { q: { en: "Which method updates existing data?", ka: "რომელი მეთოდი ანახლებს არსებულ მონაცემს?" }, a: ["get", "post", "put", "delete"], c: 2, why: { en: "PUT = update.", ka: "PUT = განახლება." } },
        { q: { en: "In the basket, decreasing a quantity of 1 should…", ka: "კალათაში 1 რაოდენობის შემცირებისას უნდა…" }, a: [{ en: "delete the product", ka: "პროდუქტი წაიშალოს" }, { en: "set quantity to 0", ka: "რაოდენობა 0 გახდეს" }], c: 0, why: { en: "quantity: 0 makes no sense in a basket.", ka: "quantity: 0 კალათაში აზრს მოკლებულია." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/http" }]
    },

    /* ---------------------------------------------------- 21 */
    {
      id: "signals",
      title: { en: "Signals: signal, set, update, computed", ka: "Signal-ები: signal, set, update, computed" },
      from: { en: "Angular lecture 12", ka: "Angular ლექცია 12" },
      keywords: "signal set update computed asReadonly reactive state spread",
      theory: {
        en: [
          "A **signal** is Angular's new way to manage reactive state. It holds a value, and on every change Angular automatically updates **only** the parts of the page that use it.",
          "Read a signal by calling it like a function: `count()`. Change it with:\n- `set(value)`: writes a new value directly\n- `update(fn)`: changes it based on the old value: `count.update(c => c + 1)`\n- `computed(() => …)`: a value calculated automatically from other signals; it can't be changed by hand",
          "When a signal holds an object, use spread to keep the old fields and change only one: `this.user.set({ ...this.user(), age: 22 })`.",
          "**Signals in services**: create them `private` and expose them with `asReadonly()`, so components can't change the service's state directly. `computed()` works in services too (e.g. `totalPrice`, `totalItems`). Compared with storing HTTP data in a normal variable, `this.articles.set(data)` lets Angular catch the change automatically, without `detectChanges()`."
        ],
        ka: [
          "**Signal** Angular-ის რეაქტიული მდგომარეობის მართვის ახალი მიდგომაა. ის ინახავს მნიშვნელობას და ყოველ ცვლილებაზე Angular ავტომატურად ანახლებს **მხოლოდ** იმ ნაწილს, სადაც ის გამოიყენება.",
          "signal-ის წასაკითხად ფუნქციასავით ვიძახებთ: `count()`. შესაცვლელად:\n- `set(value)`: პირდაპირ ახალ მნიშვნელობას უწერს\n- `update(fn)`: ძველ მნიშვნელობაზე დაყრდნობით ცვლის: `count.update(c => c + 1)`\n- `computed(() => …)`: სხვა signal-ებზე დაყრდნობით ავტომატურად გამოთვლილი მნიშვნელობა; თავად ვერ შეიცვლება",
          "როცა signal ობიექტს ინახავს, spread გამოიყენე, რომ ძველი ველები შეინახო და მხოლოდ საჭირო შეცვალო: `this.user.set({ ...this.user(), age: 22 })`.",
          "**Signal-ები სერვისში**: შექმენი `private`-ად და გაიტანე `asReadonly()`-ით, რომ კომპონენტმა სერვისის state პირდაპირ ვერ შეცვალოს. `computed()` სერვისშიც მუშაობს (მაგ. `totalPrice`, `totalItems`). HTTP მონაცემის ჩვეულებრივ ცვლადში შენახვასთან შედარებით, `this.articles.set(data)` Angular-ს ცვლილებას ავტომატურად აჭერინებს, `detectChanges()`-ის გარეშე."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component, Injectable, signal, computed, inject } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: \`
    <p>{{ count() }} × {{ price() }} = {{ total() }}</p>
    <button (click)="count.update(c => c + 1)">+</button>
    <button (click)="count.set(0)">reset</button>
    <p>{{ user().name }}, {{ user().age }}</p>
    <button (click)="birthday()">🎂</button>
  \`
})
export class Counter {
  count = signal(0);
  price = signal(5);
  total = computed(() => this.price() * this.count());
  user = signal({ name: 'andro', age: 21 });

  birthday() {
    this.user.set({ ...this.user(), age: this.user().age + 1 });
  }
}

interface BasketItem { name: string; price: number; quantity: number; }

@Injectable({ providedIn: 'root' })
export class BasketService {
  private itemsSignal = signal<BasketItem[]>([]);
  items = this.itemsSignal.asReadonly();
  totalPrice = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  add(item: BasketItem) { this.itemsSignal.update(list => [...list, item]); }
}
// in a component: items = inject(BasketService).items;`
      },
      explain: [
        { l: "6", en: "Signals are read with `()` in the template.", ka: "შაბლონში signal-ს `()`-ით ვკითხულობთ." },
        { l: "7-8", en: "`update` uses the old value; `set` writes a new one.", ka: "`update` ძველ მნიშვნელობას იყენებს; `set` ახალს წერს." },
        { l: "16", en: "`total` recalculates automatically when price or count changes.", ka: "`total` ავტომატურად გადაითვლება, როცა price ან count იცვლება." },
        { l: "19-21", en: "Spread keeps `name` and changes only `age`.", ka: "spread `name`-ს ინარჩუნებს და მხოლოდ `age`-ს ცვლის." },
        { l: "28-29", en: "Private writable signal, public read-only view.", ka: "private ჩასაწერი signal, public მხოლოდ წასაკითხი ხედი." },
        { l: "33", en: "`update` with spread adds an item by creating a new array.", ka: "`update` spread-ით ელემენტს ახალი მასივის შექმნით ამატებს." }
      ],
      practice: [
        {
          task: { en: "Make a `likes = signal(0)` with a button that adds 1.", ka: "შექმენი `likes = signal(0)` ღილაკით, რომელიც 1-ს ამატებს." },
          solution: { lang: "html", src: `<!-- ts: likes = signal(0); -->
<button (click)="likes.update(n => n + 1)">❤ {{ likes() }}</button>` }
        },
        {
          task: { en: "Signals `firstName` and `lastName`, and a computed `fullName`.", ka: "signal-ები `firstName` და `lastName` და computed `fullName`." },
          solution: { lang: "ts", src: `firstName = signal('Nino');
lastName = signal('Beridze');
fullName = computed(() => \`\${this.firstName()} \${this.lastName()}\`);` }
        },
        {
          task: { en: "Load articles with HttpClient and store them in a signal: `articles = signal<Article[]>([])`, set it in subscribe, and show a computed `count`.", ka: "HttpClient-ით სტატიები ჩატვირთე და signal-ში შეინახე: `articles = signal<Article[]>([])`, subscribe-ში set გააკეთე და computed `count` აჩვენე." },
          solution: { lang: "ts", src: `articles = signal<Article[]>([]);
count = computed(() => this.articles().length);

ngOnInit() {
  this.service.getArticles().subscribe(data => this.articles.set(data));
}
// template: <p>{{ count() }} articles</p>
// @for (a of articles(); track a.id) { <h3>{{ a.title }}</h3> }` }
        }
      ],
      tips: [
        { t: "do", en: "Use `computed` for anything derived (totals, filtered lists, counts).", ka: "`computed` გამოიყენე ყველაფრისთვის, რაც გამოითვლება (ჯამები, გაფილტრული სიები, რაოდენობები)." },
        { t: "dont", en: "`this.items().push(x)` changes the array without telling Angular. Use `update(list => [...list, x])`.", ka: "`this.items().push(x)` მასივს Angular-ის გაუფრთხილებლად ცვლის. `update(list => [...list, x])` გამოიყენე." },
        { t: "note", en: "A computed signal is read-only: there's no `set` on it.", ka: "computed signal მხოლოდ წასაკითხია: მას `set` არ აქვს." }
      ],
      quiz: [
        { q: { en: "How do you read a signal's value?", ka: "როგორ წავიკითხოთ signal-ის მნიშვნელობა?" }, a: ["count", "count()", "count.value"], c: 1, why: { en: "Call it like a function.", ka: "ფუნქციასავით გამოიძახე." } },
        { q: { en: "Which changes a signal based on its old value?", ka: "რომელი ცვლის signal-ს ძველ მნიშვნელობაზე დაყრდნობით?" }, a: ["set", "update", "computed"], c: 1, why: { en: "update(old => new).", ka: "update(old => new)." } },
        { q: { en: "Can you `set` a computed signal?", ka: "შეიძლება computed signal-ის `set`?" }, a: [{ en: "No, it's derived", ka: "არა, ის გამოთვლილია" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "It's calculated from other signals.", ka: "სხვა signal-ებიდან ითვლება." } },
        { q: { en: "Why expose `asReadonly()` from a service?", ka: "რატომ ვაჩენთ სერვისიდან `asReadonly()`-ს?" }, a: [{ en: "So components can't change the state directly", ka: "რომ კომპონენტებმა state პირდაპირ ვერ შეცვალონ" }, { en: "It's faster", ka: "უფრო სწრაფია" }], c: 0, why: { en: "Only service methods change it.", ka: "მას მხოლოდ სერვისის მეთოდები ცვლის." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/signals" }]
    },

    /* ---------------------------------------------------- 22 */
    {
      id: "effect",
      title: { en: "effect() and signals in practice", ka: "effect() და signal-ები პრაქტიკაში" },
      from: { en: "Angular lectures 12–13", ka: "Angular ლექციები 12–13" },
      keywords: "effect computed side effect localStorage todo toggle map spread signal",
      theory: {
        en: [
          "`effect()` is a function that runs automatically every time a signal used inside it changes. It's written in the **constructor**.",
          "Use it when a signal change should cause a **side effect**: saving to localStorage, changing the DOM, logging…",
          "The difference from `computed()`: computed **returns a value**; effect **performs an action** (and returns nothing).",
          "Two patterns from class:\n- **Todo**: three computed values update automatically when the list changes: `total()`, `completed()`, `current()` = total − completed. `toggle(id)` changes one field: `map()` over the list, find the matching id, keep the other fields with `...spread` and flip only `completed`.\n- **Note**: the signal's starting value comes from localStorage, and an effect saves on every change, so manual saving isn't needed."
        ],
        ka: [
          "`effect()` ფუნქციაა, რომელიც ავტომატურად ეშვება ყოველ ჯერზე, როცა მასში გამოყენებული signal იცვლება. ის **კონსტრუქტორში** იწერება.",
          "გამოიყენება მაშინ, როცა signal-ის ცვლილებაზე **გვერდითი ეფექტი** უნდა მოხდეს: localStorage-ში შენახვა, DOM-ის ცვლილება, console.log…",
          "განსხვავება `computed()`-სგან: computed **მნიშვნელობას აბრუნებს**; effect **მოქმედებას ახორციელებს** (და არაფერს აბრუნებს).",
          "ორი პატერნი კლასიდან:\n- **Todo**: სამი computed ავტომატურად განახლდება სიის ცვლილებისას: `total()`, `completed()`, `current()` = total − completed. `toggle(id)` ერთ ველს ცვლის: `map()`-ით მთელ სიაზე გავდივართ, შესაბამის id-ს ვპოულობთ, დანარჩენ ველებს `...spread`-ით ვინახავთ და მხოლოდ `completed`-ს ვაბრუნებთ.\n- **Note**: signal-ის საწყისი მნიშვნელობა localStorage-იდან მოდის, effect კი ყოველ ცვლილებაზე ინახავს, ამიტომ ხელით შენახვა საჭირო არ არის."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Todo { id: number; title: string; completed: boolean; }

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  template: \`
    <p>{{ completed() }} / {{ total() }} done · {{ current() }} left</p>
    @for (t of todos(); track t.id) {
      <label><input type="checkbox" [checked]="t.completed" (change)="toggle(t.id)"> {{ t.title }}</label>
    }
    <textarea [ngModel]="noteText()" (ngModelChange)="noteText.set($event)"></textarea>
  \`
})
export class TodoPage {
  todos = signal<Todo[]>([
    { id: 1, title: 'Learn signals', completed: false },
    { id: 2, title: 'Build a project', completed: true }
  ]);
  total = computed(() => this.todos().length);
  completed = computed(() => this.todos().filter(t => t.completed).length);
  current = computed(() => this.total() - this.completed());

  noteText = signal(localStorage.getItem('savedNote') ?? '');
  theme = signal('light');

  constructor() {
    effect(() => {
      localStorage.setItem('savedNote', this.noteText());
    });
    effect(() => {
      document.body.className = this.theme();
    });
  }

  toggle(id: number) {
    this.todos.set(
      this.todos().map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }
}`
      },
      explain: [
        { l: "22-24", en: "Three computed values follow the list automatically.", ka: "სამი computed სიას ავტომატურად მიჰყვება." },
        { l: "26", en: "The note starts with whatever was saved before (or empty).", ka: "შენიშვნა იწყება იმით, რაც ადრე იყო შენახული (ან ცარიელით)." },
        { l: "29-36", en: "Effects in the constructor: save the note, apply the theme, on every change.", ka: "effect-ები კონსტრუქტორში: შენიშვნის შენახვა, თემის გამოყენება ყოველ ცვლილებაზე." },
        { l: "38-42", en: "`map` + spread: a new list where only the clicked todo's `completed` is flipped.", ka: "`map` + spread: ახალი სია, სადაც მხოლოდ დაჭერილი todo-ს `completed` ბრუნდება." }
      ],
      practice: [
        {
          task: { en: "Log the count to the console every time a `count` signal changes.", ka: "`count` signal-ის ყოველ ცვლილებაზე რიცხვი console-ში დაბეჭდე." },
          solution: { lang: "ts", src: `constructor() {
  effect(() => console.log('count is', this.count()));
}` }
        },
        {
          task: { en: "Add a `remove(id)` method to the todo page using `filter`.", ka: "todo გვერდს დაუმატე `remove(id)` მეთოდი `filter`-ით." },
          solution: { lang: "ts", src: `remove(id: number) {
  this.todos.update(list => list.filter(t => t.id !== id));
}` }
        },
        {
          task: { en: "Persist the whole todo list: initialize from localStorage (JSON) and save it with an effect on every change.", ka: "მთელი todo სია მუდმივი გახადე: localStorage-იდან (JSON) დაიწყე და effect-ით ყოველ ცვლილებაზე შეინახე." },
          solution: { lang: "ts", src: `todos = signal<Todo[]>(JSON.parse(localStorage.getItem('todos') ?? '[]'));

constructor() {
  effect(() => {
    localStorage.setItem('todos', JSON.stringify(this.todos()));
  });
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use effect for syncing with the outside world (storage, DOM, logging).", ka: "effect გამოიყენე გარე სამყაროსთან სინქრონიზაციისთვის (storage, DOM, ლოგირება)." },
        { t: "dont", en: "Don't calculate values in an effect and set another signal: use `computed` instead.", ka: "effect-ში მნიშვნელობას ნუ გამოთვლი და სხვა signal-ს ნუ დააყენებ: `computed` გამოიყენე." },
        { t: "note", en: "An effect runs once at the start, then again after each change of the signals it reads.", ka: "effect ერთხელ თავიდან ეშვება, შემდეგ კი მის მიერ წაკითხული signal-ების ყოველი ცვლილების შემდეგ." }
      ],
      quiz: [
        { q: { en: "computed vs effect?", ka: "computed და effect?" }, a: [{ en: "computed returns a value, effect performs an action", ka: "computed მნიშვნელობას აბრუნებს, effect მოქმედებას ასრულებს" }, { en: "They're the same", ka: "ერთნაირია" }], c: 0, why: { en: "Use the right one for the job.", ka: "საქმისთვის შესაფერისი გამოიყენე." } },
        { q: { en: "Where is `effect()` usually written?", ka: "სად იწერება ჩვეულებრივ `effect()`?" }, a: [{ en: "In the constructor", ka: "კონსტრუქტორში" }, { en: "In the template", ka: "შაბლონში" }, { en: "In app.routes.ts", ka: "app.routes.ts-ში" }], c: 0, why: { en: "It needs the injection context.", ka: "მას injection context სჭირდება." } },
        { q: { en: "In `{ ...t, completed: !t.completed }`, what does spread do?", ka: "`{ ...t, completed: !t.completed }`-ში რას აკეთებს spread?" }, a: [{ en: "Keeps the other fields", ka: "დანარჩენ ველებს ინარჩუნებს" }, { en: "Deletes the object", ka: "ობიექტს შლის" }], c: 0, why: { en: "Only `completed` is replaced.", ka: "მხოლოდ `completed` იცვლება." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/signals#effects" }]
    },

    /* ---------------------------------------------------- 23 */
    {
      id: "template-forms",
      title: { en: "Template-driven forms", ka: "Template-driven ფორმები" },
      from: { en: "Angular lecture 14", ka: "Angular ლექცია 14" },
      keywords: "template driven form ngForm ngModel name required minlength email touched errors viewChild resetForm disabled invalid",
      theory: {
        en: [
          "**Template-driven forms** are one approach to forms in Angular: most of the logic is written in the HTML template. They need `FormsModule`.",
          "Main parts:\n- `#myForm=\"ngForm\"`: a local reference to the form, to read its state\n- `[(ngModel)]`: two-way binding between the input and a ts variable\n- `name`: required for ngModel\n- `#inputRef=\"ngModel\"`: a reference to one input, for validation messages",
          "Validators are written as attributes on the input: `required`, `minlength=\"3\"`, `email`… Errors come from `#inputRef.errors`. We add `touched` so the error appears only after the user has touched the input. Disable the submit button with `[disabled]=\"myForm.invalid\"`.",
          "`viewChild()` lets the ts code use an element marked with a local reference (`#contactForm`): we get the `NgForm` to check validity and clear it. `form.resetForm()` clears the fields **and** resets touched/dirty, so the validation messages disappear too; just emptying the variables isn't enough."
        ],
        ka: [
          "**Template-driven ფორმები** Angular-ში ფორმებთან მუშაობის ერთ-ერთი მიდგომაა: ლოგიკის უმეტესი ნაწილი HTML შაბლონში იწერება. საჭიროებს `FormsModule`-ს.",
          "ძირითადი ნაწილები:\n- `#myForm=\"ngForm\"`: ფორმაზე local reference, რომლითაც მის მდგომარეობას ვიღებთ\n- `[(ngModel)]`: two-way binding input-სა და ts ცვლადს შორის\n- `name`: აუცილებელი ატრიბუტი ngModel-ისთვის\n- `#inputRef=\"ngModel\"`: input-ზე local reference, ვალიდაციის შეტყობინებებისთვის",
          "ვალიდატორები input-ზე ატრიბუტებად იწერება: `required`, `minlength=\"3\"`, `email`… შეცდომები `#inputRef.errors`-იდან მოდის. `touched` პირობა იმიტომ ემატება, რომ შეცდომა მხოლოდ მას შემდეგ გამოჩნდეს, რაც მომხმარებელი input-ს შეეხება. Submit ღილაკს ვბლოკავთ `[disabled]=\"myForm.invalid\"`-ით.",
          "`viewChild()` საშუალებას გვაძლევს, local reference-ით (`#contactForm`) მონიშნული ელემენტი ts კოდში გამოვიყენოთ: ვიღებთ `NgForm`-ს ვალიდურობის შესამოწმებლად და გასასუფთავებლად. `form.resetForm()` ველებს ასუფთავებს **და** touched/dirty მდგომარეობებს აბრუნებს, ამიტომ ვალიდაციის შეტყობინებებიც ქრება; მხოლოდ ცვლადების დაცლა საკმარისი არ არის."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  template: \`
    <form #contactForm="ngForm" (ngSubmit)="submit()">
      <input name="name" [(ngModel)]="name" #nameRef="ngModel" required minlength="3" placeholder="Name">
      @if (nameRef.touched && nameRef.errors?.['required']) {
        <p style="color: red">Name is required</p>
      }
      @if (nameRef.touched && nameRef.errors?.['minlength']) {
        <p style="color: red">Min 3 characters</p>
      }

      <input name="email" type="email" [(ngModel)]="email" #emailRef="ngModel" required email placeholder="Email">
      @if (emailRef.touched && emailRef.invalid) {
        <p style="color: red">Enter a valid email</p>
      }

      <button type="submit" [disabled]="contactForm.invalid">Submit</button>
    </form>
  \`
})
export class Contact {
  name = '';
  email = '';
  contactForm = viewChild<NgForm>('contactForm');

  submit() {
    const form = this.contactForm();
    if (!form || form.invalid) return;
    console.log({ name: this.name, email: this.email });
    form.resetForm();
  }
}`
      },
      explain: [
        { l: "8", en: "`#contactForm=\"ngForm\"` gives the whole form a name; `(ngSubmit)` runs on submit.", ka: "`#contactForm=\"ngForm\"` მთელ ფორმას სახელს აძლევს; `(ngSubmit)` გაგზავნისას ეშვება." },
        { l: "9", en: "ngModel + name + a reference + validator attributes.", ka: "ngModel + name + reference + ვალიდატორის ატრიბუტები." },
        { l: "10-15", en: "Messages appear only after the input was touched, one per error type.", ka: "შეტყობინებები მხოლოდ input-თან შეხების შემდეგ ჩნდება, თითო შეცდომის ტიპზე." },
        { l: "22", en: "The button is disabled while the form is invalid.", ka: "ღილაკი გამორთულია, სანამ ფორმა არავალიდურია." },
        { l: "29", en: "`viewChild` gets the NgForm from the template reference.", ka: "`viewChild` შაბლონის reference-იდან NgForm-ს იღებს." },
        { l: "31-36", en: "Check validity, use the data, then `resetForm()` clears values and validation state.", ka: "ვალიდურობის შემოწმება, მონაცემის გამოყენება, შემდეგ `resetForm()` მნიშვნელობებს და ვალიდაციის მდგომარეობას ასუფთავებს." }
      ],
      practice: [
        {
          task: { en: "Make a required `city` input with a \"City is required\" message after touch.", ka: "შექმენი სავალდებულო `city` input შეტყობინებით „City is required“ შეხების შემდეგ." },
          solution: { lang: "html", src: `<input name="city" [(ngModel)]="city" #cityRef="ngModel" required>
@if (cityRef.touched && cityRef.errors?.['required']) {
  <p class="error">City is required</p>
}` }
        },
        {
          task: { en: "Print the whole form's value and validity under the form for debugging.", ka: "debug-ისთვის ფორმის ქვეშ დაბეჭდე მთელი ფორმის მნიშვნელობა და ვალიდურობა." },
          solution: { lang: "html", src: `<pre>{{ contactForm.value | json }}</pre>
<p>Valid: {{ contactForm.valid }}</p>` }
        },
        {
          task: { en: "Add a password field (required, min 8) and a \"show password\" checkbox that switches the input type.", ka: "დაამატე პაროლის ველი (სავალდებულო, მინ. 8) და „პაროლის ჩვენების“ checkbox, რომელიც input-ის ტიპს ცვლის." },
          solution: { lang: "html", src: `<input name="password" [type]="show ? 'text' : 'password'"
       [(ngModel)]="password" #passRef="ngModel" required minlength="8">
<label><input type="checkbox" [(ngModel)]="show" name="show"> show password</label>
@if (passRef.touched && passRef.errors?.['minlength']) {
  <p class="error">At least 8 characters</p>
}` }
        }
      ],
      tips: [
        { t: "do", en: "Show errors only after `touched` (or after a submit attempt), not while the page loads.", ka: "შეცდომები მხოლოდ `touched`-ის შემდეგ (ან გაგზავნის მცდელობის შემდეგ) აჩვენე და არა გვერდის ჩატვირთვისას." },
        { t: "dont", en: "ngModel inside a form without `name` throws an error.", ka: "ფორმაში ngModel `name`-ის გარეშე შეცდომას აგდებს." },
        { t: "note", en: "Template-driven = simple forms. Complex logic → reactive forms (next lessons).", ka: "Template-driven = მარტივი ფორმები. რთული ლოგიკა → reactive ფორმები (შემდეგი გაკვეთილები)." }
      ],
      quiz: [
        { q: { en: "What does `#nameRef=\"ngModel\"` give you?", ka: "რას გაძლევს `#nameRef=\"ngModel\"`?" }, a: [{ en: "Access to that input's state and errors", ka: "ამ input-ის მდგომარეობასა და შეცდომებზე წვდომას" }, { en: "The input's CSS", ka: "input-ის CSS-ს" }], c: 0, why: { en: "e.g. nameRef.touched, nameRef.errors.", ka: "მაგ. nameRef.touched, nameRef.errors." } },
        { q: { en: "Why add `touched` to the error condition?", ka: "რატომ ემატება `touched` შეცდომის პირობას?" }, a: [{ en: "So the error shows only after the user touched the input", ka: "რომ შეცდომა მხოლოდ input-თან შეხების შემდეგ გამოჩნდეს" }, { en: "It's required syntax", ka: "სავალდებულო სინტაქსია" }], c: 0, why: { en: "Otherwise errors show on page load.", ka: "თორემ შეცდომები გვერდის ჩატვირთვისას გამოჩნდება." } },
        { q: { en: "What does `resetForm()` do that clearing variables doesn't?", ka: "რას აკეთებს `resetForm()`, რასაც ცვლადების დაცლა არ აკეთებს?" }, a: [{ en: "Resets touched/dirty, so messages disappear", ka: "touched/dirty-ს აბრუნებს, ამიტომ შეტყობინებები ქრება" }, { en: "Sends the form", ka: "ფორმას აგზავნის" }], c: 0, why: { en: "It resets values AND state.", ka: "მნიშვნელობებსაც და მდგომარეობასაც აბრუნებს." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/forms/template-driven-forms" }]
    },

    /* ---------------------------------------------------- 24 */
    {
      id: "reactive-forms",
      title: { en: "Reactive forms: FormControl, FormGroup", ka: "Reactive ფორმები: FormControl, FormGroup" },
      from: { en: "Angular lecture 16", ka: "Angular ლექცია 16" },
      keywords: "reactive forms ReactiveFormsModule FormControl FormGroup Validators formControlName formGroup valueChanges getter errors",
      theory: {
        en: [
          "**Reactive forms** are the second approach: the logic is written in the **ts** file instead of the template. They need `ReactiveFormsModule`. Compared with template-driven forms they're more flexible and better for complex logic.",
          "**FormControl** manages one input. Create it in ts and connect it in HTML with `[formControl]`: `username = new FormControl('', [Validators.required, Validators.minLength(5)]);`. Useful properties: `.value`, `.valid` / `.invalid`, `.touched`, `.errors` (an error object, or null).",
          "**FormGroup** combines several FormControls into one object. In HTML: `[formGroup]` on the form, and `formControlName` on each input. Read data with `loginForm.value` (whole form), `loginForm.get('email')?.value` / `?.errors` (one field), and clear with `loginForm.reset()`.",
          "Getters make the template shorter: `get email() { return this.loginForm.get('email'); }` → `email?.errors?.['required']`. A FormControl also has a **valueChanges** Observable that emits on every change: perfect for a search bar."
        ],
        ka: [
          "**Reactive ფორმები** მეორე მიდგომაა: ლოგიკა შაბლონის ნაცვლად **ts** ფაილში იწერება. საჭიროებს `ReactiveFormsModule`-ს. Template-driven ფორმებთან შედარებით უფრო მოქნილია და რთული ლოგიკისთვის უკეთესია.",
          "**FormControl** ერთი input-ის სამართავადაა. ვქმნით ts-ში და HTML-ში `[formControl]`-ით ვაკავშირებთ: `username = new FormControl('', [Validators.required, Validators.minLength(5)]);`. მნიშვნელოვანი property-ები: `.value`, `.valid` / `.invalid`, `.touched`, `.errors` (ერორების ობიექტი ან null).",
          "**FormGroup** რამდენიმე FormControl-ს ერთ ობიექტში აერთიანებს. HTML-ში: ფორმაზე `[formGroup]`, input-ებზე კი `formControlName`. ინფოს წამოღება: `loginForm.value` (მთლიანი ფორმა), `loginForm.get('email')?.value` / `?.errors` (ერთი ველი), გასუფთავება `loginForm.reset()`-ით.",
          "getter-ები შაბლონს ამოკლებს: `get email() { return this.loginForm.get('email'); }` → `email?.errors?.['required']`. FormControl-ს ასევე აქვს **valueChanges** Observable, რომელიც ყოველ ცვლილებაზე emit-ს აკეთებს: search bar-ისთვის იდეალურია."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  template: \`
    <input [formControl]="username" placeholder="Username">
    @if (username.touched && username.errors?.['minlength']) { <p>Min 5 characters</p> }

    <form [formGroup]="loginForm" (ngSubmit)="login()">
      <input formControlName="email" placeholder="Email">
      @if (email?.touched && email?.errors?.['email']) { <p>Invalid email</p> }

      <input formControlName="password" type="password" placeholder="Password">
      @if (password?.touched && password?.errors?.['minlength']) { <p>Min 8 characters</p> }

      <button [disabled]="loginForm.invalid">Login</button>
    </form>
  \`
})
export class Login {
  username = new FormControl('', [Validators.required, Validators.minLength(5)]);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)])
  });

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  constructor() {
    this.username.valueChanges.subscribe(value => console.log(value));
  }

  login() {
    console.log(this.loginForm.value);
    this.loginForm.reset();
  }
}`
      },
      explain: [
        { l: "8-9", en: "A single FormControl connected with `[formControl]`, with a message after touch.", ka: "ერთი FormControl `[formControl]`-ით მიბმული, შეხების შემდეგ შეტყობინებით." },
        { l: "11-12", en: "`[formGroup]` on the form, `formControlName` matches a key of the group.", ka: "ფორმაზე `[formGroup]`, `formControlName` ჯგუფის key-ს ემთხვევა." },
        { l: "23", en: "Initial value '' and validators in an array.", ka: "საწყისი მნიშვნელობა '' და ვალიდატორები მასივში." },
        { l: "25-28", en: "A FormGroup: an object of controls.", ka: "FormGroup: კონტროლების ობიექტი." },
        { l: "30-31", en: "Getters so the template can write `email?.errors`.", ka: "getter-ები, რომ შაბლონში `email?.errors` დაიწეროს." },
        { l: "34", en: "`valueChanges` emits on every keystroke.", ka: "`valueChanges` ყოველ დაჭერაზე emit-ს აკეთებს." },
        { l: "37-40", en: "Read the whole form, then reset it.", ka: "მთელი ფორმის წაკითხვა და შემდეგ გასუფთავება." }
      ],
      practice: [
        {
          task: { en: "Create a FormControl `search` and log its value on every change.", ka: "შექმენი FormControl `search` და ყოველ ცვლილებაზე მისი მნიშვნელობა დაბეჭდე." },
          solution: { lang: "ts", src: `search = new FormControl('');
constructor() {
  this.search.valueChanges.subscribe(v => console.log(v));
}
// <input [formControl]="search">` }
        },
        {
          task: { en: "Build a FormGroup with `name` (required) and `age` (required, min 18) and disable the button while invalid.", ka: "ააწყე FormGroup `name`-ით (სავალდებულო) და `age`-ით (სავალდებულო, მინ. 18) და ღილაკი არავალიდურობისას გამორთე." },
          solution: { lang: "ts", src: `form = new FormGroup({
  name: new FormControl('', Validators.required),
  age: new FormControl(0, [Validators.required, Validators.min(18)])
});
// <form [formGroup]="form">
//   <input formControlName="name"> <input type="number" formControlName="age">
//   <button [disabled]="form.invalid">Save</button>
// </form>` }
        },
        {
          task: { en: "Show the email error messages for both `required` and `email` using a getter.", ka: "getter-ის გამოყენებით email-ის შეცდომის შეტყობინებები აჩვენე როგორც `required`-ისთვის, ისე `email`-ისთვის." },
          solution: { lang: "html", src: `@if (email?.touched) {
  @if (email?.errors?.['required']) { <p>Email is required</p> }
  @if (email?.errors?.['email']) { <p>Invalid email format</p> }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Prefer reactive forms for complex forms (dynamic fields, cross-field rules, live preview).", ka: "რთული ფორმებისთვის reactive ფორმები ამჯობინე (დინამიური ველები, ველებს შორის წესები, live preview)." },
        { t: "dont", en: "Mixing `[(ngModel)]` and `formControlName` on the same input.", ka: "ერთ input-ზე `[(ngModel)]`-ისა და `formControlName`-ის შერევა." },
        { t: "note", en: "`formControlName` must exactly match a key in the FormGroup.", ka: "`formControlName` FormGroup-ის key-ს ზუსტად უნდა ემთხვეოდეს." }
      ],
      quiz: [
        { q: { en: "Which module do reactive forms need?", ka: "რომელი მოდული სჭირდება reactive ფორმებს?" }, a: ["FormsModule", "ReactiveFormsModule", "HttpClientModule"], c: 1, why: { en: "From @angular/forms.", ka: "@angular/forms-იდან." } },
        { q: { en: "How do you connect an input to a control inside a FormGroup?", ka: "როგორ დავაკავშიროთ input FormGroup-ის კონტროლთან?" }, a: ["formControlName=\"email\"", "[(ngModel)]=\"email\"", "name=\"email\""], c: 0, why: { en: "formControlName matches the key.", ka: "formControlName key-ს ემთხვევა." } },
        { q: { en: "What is `valueChanges`?", ka: "რა არის `valueChanges`?" }, a: [{ en: "An Observable that emits on every value change", ka: "Observable, რომელიც ყოველ ცვლილებაზე emit-ს აკეთებს" }, { en: "A validator", ka: "ვალიდატორი" }], c: 0, why: { en: "Great for search and live preview.", ka: "ძებნისა და live preview-სთვის შესანიშნავია." } },
        { q: { en: "`control.errors` when the control is valid is…", ka: "`control.errors`, როცა კონტროლი ვალიდურია, არის…" }, a: ["null", "{}", "false"], c: 0, why: { en: "null means no errors.", ka: "null ნიშნავს, რომ შეცდომა არ არის." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/forms/reactive-forms" }]
    },

    /* ---------------------------------------------------- 25 */
    {
      id: "formbuilder",
      title: { en: "FormBuilder and valueChanges", ka: "FormBuilder და valueChanges" },
      from: { en: "Angular lecture 16", ka: "Angular ლექცია 16" },
      keywords: "FormBuilder fb.group inject valueChanges live preview JSON.stringify validators register",
      theory: {
        en: [
          "**FormBuilder** is a simpler way to create a FormGroup. Bring it in with `inject(FormBuilder)` and create the form with `fb.group()`: each field is an array `[initialValue, validators]`.",
          "The result is the same as `new FormGroup({ … })`; it's just shorter to write.",
          "A **FormGroup** also has a `valueChanges` Observable: it emits whenever **any** field of the form changes. It's used for a live preview, e.g. `JSON.stringify(value, null, 2)` printed next to the form."
        ],
        ka: [
          "**FormBuilder** FormGroup-ის შექმნის გამარტივებული ვარიანტია. `inject(FormBuilder)`-ით შემოგვყავს და ფორმას `fb.group()`-ით ვქმნით: თითოეული ველი მასივია `[საწყისი_მნიშვნელობა, ვალიდატორები]`.",
          "შედეგი იგივეა, რაც `new FormGroup({ … })`, უბრალოდ ჩასაწერად მოკლეა.",
          "**FormGroup**-საც აქვს `valueChanges` Observable: მთლიანი ფორმის **ნებისმიერი** ველის ცვლილებისას emit-ს აკეთებს. გამოიყენება live preview-სთვის, მაგ. ფორმის გვერდით დაბეჭდილი `JSON.stringify(value, null, 2)`."
        ]
      },
      code: {
        lang: "ts",
        src: `import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="registerForm" (ngSubmit)="save()">
      <input formControlName="name" placeholder="Name">
      <input formControlName="email" placeholder="Email">
      <input formControlName="age" type="number" placeholder="Age">
      <button [disabled]="registerForm.invalid">Register</button>
    </form>
    <pre>{{ realTimeForm }}</pre>
  \`
})
export class Register {
  private fb = inject(FormBuilder);

  registerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    age: [0, [Validators.required, Validators.min(18)]]
  });

  realTimeForm = '';

  constructor() {
    this.registerForm.valueChanges.subscribe(value => {
      this.realTimeForm = JSON.stringify(value, null, 2);
    });
  }

  save() {
    console.log(this.registerForm.value);
  }
}`
      },
      explain: [
        { l: "18", en: "FormBuilder injected with `inject()`.", ka: "FormBuilder `inject()`-ით შემოტანილი." },
        { l: "20-24", en: "Each field: `[initial value, validators]`. Same result as new FormGroup.", ka: "თითოეული ველი: `[საწყისი მნიშვნელობა, ვალიდატორები]`. იგივე შედეგი, რაც new FormGroup-ს." },
        { l: "28-32", en: "Every change in any field updates the live JSON preview.", ka: "ნებისმიერი ველის ყოველი ცვლილება ცოცხალ JSON პრევიუს ანახლებს." },
        { l: "14", en: "The preview is shown with `<pre>` so the indentation is kept.", ka: "პრევიუ `<pre>`-ით ჩანს, რომ დაშორებები შენარჩუნდეს." }
      ],
      practice: [
        {
          task: { en: "Rewrite with FormBuilder: `new FormGroup({ title: new FormControl('', Validators.required) })`.", ka: "გადაწერე FormBuilder-ით: `new FormGroup({ title: new FormControl('', Validators.required) })`." },
          solution: { lang: "ts", src: `form = this.fb.group({
  title: ['', Validators.required]
});` }
        },
        {
          task: { en: "Add a `phone` field that must match the Georgian mobile format (starts with 5, 9 digits).", ka: "დაამატე `phone` ველი, რომელიც ქართული მობილურის ფორმატს უნდა ემთხვეოდეს (5-ით იწყება, 9 ციფრი)." },
          solution: { lang: "ts", src: `phone: ['', [Validators.required, Validators.pattern(/^5\\d{8}$/)]]` }
        },
        {
          task: { en: "Show a live \"profile card\" preview next to the register form (name, email, age), updated through valueChanges, and only show it when the form is valid.", ka: "რეგისტრაციის ფორმის გვერდით აჩვენე ცოცხალი „პროფილის ბარათის“ პრევიუ (name, email, age), valueChanges-ით განახლებული, და მხოლოდ მაშინ, როცა ფორმა ვალიდურია." },
          solution: { lang: "ts", src: `preview: { name?: string | null; email?: string | null; age?: number | null } = {};

constructor() {
  this.registerForm.valueChanges.subscribe(v => this.preview = v);
}
// template:
// @if (registerForm.valid) {
//   <div class="card"><h3>{{ preview.name }}</h3><p>{{ preview.email }} · {{ preview.age }}</p></div>
// }` }
        }
      ],
      tips: [
        { t: "do", en: "Use FormBuilder for forms with more than two or three fields.", ka: "ორ-სამ ველზე მეტ ფორმებში FormBuilder გამოიყენე." },
        { t: "dont", en: "Forgetting the inner array for validators: `[\'\', Validators.required, Validators.email]` puts the email validator in the async slot. Write `[\'\', [Validators.required, Validators.email]]`.", ka: "ვალიდატორების შიდა მასივის დავიწყება: `[\'\', Validators.required, Validators.email]` email ვალიდატორს async ადგილზე სვამს. დაწერე `[\'\', [Validators.required, Validators.email]]`." },
        { t: "note", en: "In C# you'll see the same validation ideas as attributes: `[Required]`, `[EmailAddress]`, `[Range]`.", ka: "C#-ში იგივე ვალიდაციის იდეებს ატრიბუტებად ნახავ: `[Required]`, `[EmailAddress]`, `[Range]`." }
      ],
      quiz: [
        { q: { en: "Which method creates a group with FormBuilder?", ka: "რომელი მეთოდი ქმნის ჯგუფს FormBuilder-ით?" }, a: ["fb.form()", "fb.group()", "fb.create()"], c: 1, why: { en: "fb.group({...}).", ka: "fb.group({...})." } },
        { q: { en: "In `name: ['', Validators.required]`, what is `''`?", ka: "`name: ['', Validators.required]`-ში რა არის `''`?" }, a: [{ en: "The initial value", ka: "საწყისი მნიშვნელობა" }, { en: "The field name", ka: "ველის სახელი" }, { en: "An error message", ka: "შეცდომის შეტყობინება" }], c: 0, why: { en: "First item = initial value.", ka: "პირველი ელემენტი = საწყისი მნიშვნელობა." } },
        { q: { en: "FormGroup.valueChanges emits when…", ka: "FormGroup.valueChanges emit-ს აკეთებს, როცა…" }, a: [{ en: "any field changes", ka: "ნებისმიერი ველი იცვლება" }, { en: "the form is submitted", ka: "ფორმა იგზავნება" }, { en: "only the first field changes", ka: "მხოლოდ პირველი ველი იცვლება" }], c: 0, why: { en: "It watches the whole form.", ka: "მთელ ფორმას აკვირდება." } }
      ],
      links: [{ t: "angular.dev", u: "https://angular.dev/guide/forms/reactive-forms#using-the-formbuilder-service-to-generate-controls" }]
    }
  ]
});
