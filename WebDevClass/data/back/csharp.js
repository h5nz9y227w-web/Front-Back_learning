/* =========================================================
   C# — Back-end track
   Based on class notes (backend__მასალა, lectures 1–21)
   + Microsoft Learn (C# docs) for the gaps. Template: data/_template.js
   ========================================================= */
Course.subject({
  id: "csharp",
  track: "back",
  title: { en: "C#", ka: "C#" },
  tagline: { en: "Types, conditions, loops, OOP, generics, exceptions, LINQ, files, JSON.", ka: "ტიპები, პირობები, ციკლები, OOP, generic-ები, exception-ები, LINQ, ფაილები, JSON." },
  intro: {
    en: "C# is the language of the .NET back-end. We follow the class from console programs to OOP, LINQ, files, JSON and attributes.",
    ka: "C# .NET back-end-ის ენაა. კლასს მივყვებით: კონსოლის პროგრამებიდან OOP-მდე, LINQ-მდე, ფაილებამდე, JSON-მდე და ატრიბუტებამდე."
  },

  lessons: [
    /* ---------------------------------------------------- 1 */
    {
      id: "intro",
      title: { en: ".NET and your first program", ka: ".NET და პირველი პროგრამა" },
      keywords: "dotnet visual studio console app program.cs main top-level statements namespace using",
      theory: {
        en: [
          "**C#** (C-sharp) is a modern, strongly-typed language by Microsoft. It runs on **.NET**, a free platform for console apps, websites and APIs (ASP.NET), desktop and mobile apps, and games (Unity).",
          "We write C# in **Visual Studio** (Windows) or VS Code / Rider. A new project: *Create a new project → Console App*. Or in the terminal: `dotnet new console -n MyApp`, then `dotnet run`.",
          "Every program starts from `Program.cs`. Modern templates use **top-level statements**: you just write code and it runs. Older templates show the full structure: a `namespace`, a `class Program` and the `static void Main()` method, the entry point.",
          "Every statement ends with `;`. Code blocks are in `{ }`. C# is **case-sensitive**: `Console` ≠ `console`."
        ],
        ka: [
          "**C#** (სი-შარპი) Microsoft-ის თანამედროვე, მკაცრად ტიპიზებული ენაა. ის **.NET**-ზე მუშაობს: უფასო პლატფორმაზე კონსოლის აპლიკაციებისთვის, საიტებისა და API-ებისთვის (ASP.NET), დესკტოპისა და მობილური აპლიკაციებისთვის და თამაშებისთვის (Unity).",
          "C#-ს **Visual Studio**-ში (Windows) ან VS Code / Rider-ში ვწერთ. ახალი პროექტი: *Create a new project → Console App*. ან ტერმინალში: `dotnet new console -n MyApp`, შემდეგ `dotnet run`.",
          "ყველა პროგრამა `Program.cs`-იდან იწყება. თანამედროვე შაბლონები **top-level statements**-ს იყენებენ: უბრალოდ წერ კოდს და ის ეშვება. ძველ შაბლონებში სრული სტრუქტურა ჩანს: `namespace`, `class Program` და `static void Main()` მეთოდი, შესასვლელი წერტილი.",
          "ყოველი ბრძანება `;`-ით მთავრდება. კოდის ბლოკები `{ }`-შია. C#-ში ასოების ზომას **მნიშვნელობა აქვს**: `Console` ≠ `console`."
        ]
      },
      code: {
        lang: "cs",
        src: `// Program.cs — modern style (top-level statements)
Console.WriteLine("Hello, World!");

// The same program in the classic style:
using System;

namespace MyApp
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello, World!");
        }
    }
}`
      },
      explain: [
        { l: "2", en: "Prints a line to the console. This one line is a full program.", ka: "კონსოლში ხაზს ბეჭდავს. ეს ერთი ხაზი სრული პროგრამაა." },
        { l: "5", en: "`using System;` lets us write `Console` instead of `System.Console`.", ka: "`using System;` საშუალებას გვაძლევს, `System.Console`-ის ნაცვლად `Console` დავწეროთ." },
        { l: "7", en: "A namespace groups related classes (like a folder).", ka: "namespace დაკავშირებულ კლასებს აჯგუფებს (საქაღალდესავით)." },
        { l: "11", en: "`Main` is where the program starts in the classic style.", ka: "კლასიკურ სტილში პროგრამა `Main`-იდან იწყება." }
      ],
      practice: [
        {
          task: { en: "Create a console app and print your name and your city on two lines.", ka: "შექმენი კონსოლის აპლიკაცია და ორ ხაზზე შენი სახელი და ქალაქი დაბეჭდე." },
          solution: { lang: "cs", src: `Console.WriteLine("Nino");
Console.WriteLine("Tbilisi");` }
        },
        {
          task: { en: "Create and run a project from the terminal.", ka: "შექმენი და გაუშვი პროექტი ტერმინალიდან." },
          solution: { lang: "bash", src: `dotnet new console -n HelloApp
cd HelloApp
dotnet run` }
        },
        {
          task: { en: "Find the 3 mistakes: `console.writeline(\"Hi\")`", ka: "იპოვე 3 შეცდომა: `console.writeline(\"Hi\")`" },
          solution: { lang: "cs", src: `Console.WriteLine("Hi");` },
          note: { en: "Capital C in Console, capital W and L in WriteLine, and the missing semicolon.", ka: "დიდი C Console-ში, დიდი W და L WriteLine-ში და გამოტოვებული წერტილმძიმე." }
        }
      ],
      tips: [
        { t: "do", en: "Run with Ctrl + F5 in Visual Studio (without debugging) so the console window stays open.", ka: "Visual Studio-ში Ctrl + F5-ით გაუშვი (debug-ის გარეშე), რომ კონსოლის ფანჯარა ღია დარჩეს." },
        { t: "dont", en: "A missing `;` is the most common compile error. Read the error list: it shows the line.", ka: "გამოტოვებული `;` კომპილაციის ყველაზე ხშირი შეცდომაა. წაიკითხე შეცდომების სია: ხაზს აჩვენებს." },
        { t: "note", en: "C# and JavaScript look similar (both come from C), but C# is compiled and has strict types.", ka: "C# და JavaScript ერთმანეთს ჰგავს (ორივე C-დან მოდის), მაგრამ C# კომპილირებადია და მკაცრი ტიპები აქვს." }
      ],
      quiz: [
        { q: { en: "What does every C# statement end with?", ka: "რით მთავრდება ყოველი C# ბრძანება?" }, a: [".", ";", ":", { en: "nothing", ka: "არაფრით" }], c: 1, why: { en: "A semicolon.", ka: "წერტილმძიმით." } },
        { q: { en: "Which command runs a .NET project from the terminal?", ka: "რომელი ბრძანება უშვებს .NET პროექტს ტერმინალიდან?" }, a: ["dotnet run", "ng s", "npm start"], c: 0, why: { en: "dotnet run builds and runs.", ka: "dotnet run აწყობს და უშვებს." } },
        { q: { en: "Is C# case-sensitive?", ka: "C#-ში ასოების ზომას მნიშვნელობა აქვს?" }, a: [{ en: "Yes", ka: "კი" }, { en: "No", ka: "არა" }], c: 0, why: { en: "`Console` and `console` are different.", ka: "`Console` და `console` სხვადასხვაა." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_intro.php" }]
    },

    /* ---------------------------------------------------- 2 */
    {
      id: "data-types",
      title: { en: "Data types and variables", ka: "მონაცემთა ტიპები და ცვლადები" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },
      keywords: "int long float double decimal bool string char var type variable const",
      theory: {
        en: [
          "In C#, when you declare a variable you must say its **type**, and it can only hold that type.",
          "Main types:\n- `int`: whole number, 32 bit\n- `long`: whole number, 64 bit (very big numbers)\n- `float`: decimal, low precision (write `f`: `0.5f`)\n- `double`: decimal, medium precision (the default for decimals)\n- `decimal`: decimal, high precision, for money (write `M`: `9.99M`)\n- `bool`: `true` / `false`\n- `string`: text in **double** quotes\n- `char`: one character in **single** quotes: `'f'`",
          "`var` lets the compiler figure out the type from the value: `var age = 21;` is an `int`. It's still strongly typed: after that, `age` can only hold ints. `const` makes a value that can't change."
        ],
        ka: [
          "C#-ში ცვლადის გამოცხადებისას მისი **ტიპი** უნდა მიუთითო და ის მხოლოდ ამ ტიპს შეინახავს.",
          "ძირითადი ტიპები:\n- `int`: მთელი რიცხვი, 32 bit\n- `long`: მთელი რიცხვი, 64 bit (ძალიან დიდი რიცხვები)\n- `float`: წილადი, დაბალი სიზუსტე (იწერება `f`: `0.5f`)\n- `double`: წილადი, საშუალო სიზუსტე (წილადებისთვის ნაგულისხმევი)\n- `decimal`: წილადი, მაღალი სიზუსტე, ფინანსებისთვის (იწერება `M`: `9.99M`)\n- `bool`: `true` / `false`\n- `string`: ტექსტი **ორმაგ** ბრჭყალებში\n- `char`: ერთი სიმბოლო **მარტივ** ბრჭყალებში: `'f'`",
          "`var` კომპილატორს ტიპის მნიშვნელობიდან გამოცნობის საშუალებას აძლევს: `var age = 21;` არის `int`. ის მაინც მკაცრად ტიპიზებულია: შემდეგ `age` მხოლოდ int-ს შეინახავს. `const` ისეთ მნიშვნელობას ქმნის, რომელიც არ იცვლება."
        ]
      },
      code: {
        lang: "cs",
        src: `int age = 21;               // whole number, 32 bit
long population = 8000000000; // whole number, 64 bit
float temp = 36.6f;         // decimal, low precision
double pi = 3.14159;        // decimal, medium precision
decimal price = 19.99M;     // decimal, high precision (money)
bool isStudent = true;      // true / false
string name = "Mate";       // text: double quotes
char grade = 'A';           // one character: single quotes

var city = "Tbilisi";       // compiler decides: string
const int MaxStudents = 30; // can never change

// age = "twenty";          // ❌ error: cannot convert string to int
Console.WriteLine(name + " is " + age);`
      },
      explain: [
        { l: "1-2", en: "int for normal numbers, long when they might be huge.", ka: "int ჩვეულებრივი რიცხვებისთვის, long — როცა შეიძლება უზარმაზარი იყოს." },
        { l: "3-5", en: "Three decimal types: note the `f` and `M` suffixes.", ka: "სამი წილადი ტიპი: შენიშნე `f` და `M` სუფიქსები." },
        { l: "7-8", en: "Strings use double quotes, chars single quotes.", ka: "string ორმაგ ბრჭყალებს იყენებს, char — მარტივს." },
        { l: "10", en: "`var` still creates a string variable; it just infers the type.", ka: "`var` მაინც string ცვლადს ქმნის; უბრალოდ ტიპს თავად ადგენს." },
        { l: "13", en: "The compiler stops wrong types before the program runs.", ka: "კომპილატორი არასწორ ტიპებს პროგრამის გაშვებამდე აჩერებს." }
      ],
      practice: [
        {
          task: { en: "Declare variables for: your name, age, height in meters, and whether you have a car.", ka: "გამოაცხადე ცვლადები: შენი სახელი, ასაკი, სიმაღლე მეტრებში და გაქვს თუ არა მანქანა." },
          solution: { lang: "cs", src: `string name = "Luka";
int age = 20;
double height = 1.82;
bool hasCar = false;` }
        },
        {
          task: { en: "Which type would you use for: a bank balance, the number of students, a single letter grade?", ka: "რომელ ტიპს გამოიყენებდი: საბანკო ბალანსისთვის, სტუდენტების რაოდენობისთვის, ერთი ასოიანი შეფასებისთვის?" },
          note: { en: "decimal (money needs exact precision), int, char.", ka: "decimal (ფულს ზუსტი სიზუსტე სჭირდება), int, char." }
        },
        {
          task: { en: "Why does `decimal price = 9.99;` fail, and how do you fix it?", ka: "რატომ არის `decimal price = 9.99;` შეცდომა და როგორ გავასწოროთ?" },
          solution: { lang: "cs", src: `decimal price = 9.99M;` },
          note: { en: "`9.99` is a double by default; the `M` suffix makes it a decimal literal.", ka: "`9.99` ნაგულისხმევად double-ია; `M` სუფიქსი მას decimal-ად აქცევს." }
        }
      ],
      tips: [
        { t: "do", en: "Use `decimal` for money: `double` can give results like 0.30000000000000004.", ka: "ფულისთვის `decimal` გამოიყენე: `double`-მა შეიძლება 0.30000000000000004 მსგავსი შედეგი მოგცეს." },
        { t: "dont", en: "`char c = \"A\";` is an error: chars need single quotes.", ka: "`char c = \"A\";` შეცდომაა: char-ს მარტივი ბრჭყალები სჭირდება." },
        { t: "note", en: "Variable names use camelCase (`firstName`); class and method names use PascalCase (`Program`, `WriteLine`).", ka: "ცვლადის სახელები camelCase-ით (`firstName`); კლასისა და მეთოდის სახელები PascalCase-ით (`Program`, `WriteLine`)." }
      ],
      quiz: [
        { q: { en: "Best type for a price in GEL?", ka: "საუკეთესო ტიპი ფასისთვის ლარში?" }, a: ["int", "float", "decimal", "string"], c: 2, why: { en: "decimal has high precision for money.", ka: "decimal-ს ფულისთვის მაღალი სიზუსტე აქვს." } },
        { q: { en: "How do you write a char?", ka: "როგორ იწერება char?" }, a: ["\"a\"", "'a'", "`a`"], c: 1, why: { en: "Single quotes for one character.", ka: "ერთი სიმბოლოსთვის მარტივი ბრჭყალები." } },
        { q: { en: "`var x = 5;` — what is the type of x?", ka: "`var x = 5;` — რა ტიპისაა x?" }, a: ["var", "int", "object", "any"], c: 1, why: { en: "var infers int from 5.", ka: "var 5-იდან int-ს ადგენს." } },
        { q: { en: "Which suffix makes a float literal?", ka: "რომელი სუფიქსი ქმნის float ლიტერალს?" }, a: ["M", "f", "L", "d"], c: 1, why: { en: "f = float, M = decimal.", ka: "f = float, M = decimal." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/built-in-types" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_data_types.php" }]
    },

    /* ---------------------------------------------------- 3 */
    {
      id: "console-output",
      title: { en: "Console output and string interpolation", ka: "კონსოლში გამოტანა და string interpolation" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },
      keywords: "Console.WriteLine Console.Write \\n concatenation interpolation $ escape",
      theory: {
        en: [
          "`Console.WriteLine()` prints text and moves to a **new line**. `Console.Write()` prints **without** moving to a new line.",
          "`\\n` inside a string is a new-line character: `Console.WriteLine(\"Mate\\n17\\nTbilisi\");` prints three lines. `\\t` is a tab.",
          "Joining text (concatenation) with `+`: `\"Your full name is: \" + lastName + ' ' + firstName`.",
          "**String interpolation** is cleaner: put `$` before the string and variables in `{ }`: `$\"Hello {name}, you are {age}\"`. It works like JavaScript's template literals. You can even format: `{price:F2}` (2 decimals)."
        ],
        ka: [
          "`Console.WriteLine()` ბეჭდავს ტექსტს და **ახალ სტრიქონზე** გადადის. `Console.Write()` ბეჭდავს ახალ სტრიქონზე გადასვლის **გარეშე**.",
          "`\\n` სტრიქონში ჩასმული ახალი სტრიქონის სიმბოლოა: `Console.WriteLine(\"Mate\\n17\\nTbilisi\");` სამ სტრიქონს გამოიტანს. `\\t` tab-ია.",
          "ტექსტის შეერთება (concatenation) `+`-ით: `\"Your full name is: \" + lastName + ' ' + firstName`.",
          "**String interpolation** უფრო სუფთაა: სტრინგის წინ `$` და ცვლადები `{ }`-ში: `$\"Hello {name}, you are {age}\"`. JavaScript-ის template literal-ივით მუშაობს. ფორმატირებაც შეიძლება: `{price:F2}` (2 ათწილადი)."
        ]
      },
      code: {
        lang: "cs",
        src: `string firstName = "Mate";
string lastName = "Kapanadze";
int age = 17;
decimal price = 12.5M;

Console.WriteLine("Mate\\n17\\nTbilisi");   // 3 lines

Console.Write("Loading");
Console.Write("...");
Console.WriteLine(" done!");             // Loading... done!

Console.WriteLine("Your full name is: " + lastName + ' ' + firstName);

Console.WriteLine($"Hello {firstName}, you are {age} years old.");
Console.WriteLine($"Next year: {age + 1}");
Console.WriteLine($"Price: {price:F2} GEL");  // Price: 12.50 GEL`
      },
      explain: [
        { l: "6", en: "Each `\\n` starts a new line inside one string.", ka: "ყოველი `\\n` ერთ სტრინგში ახალ სტრიქონს იწყებს." },
        { l: "8-10", en: "Write keeps the cursor on the same line; WriteLine ends it.", ka: "Write კურსორს იმავე სტრიქონზე ტოვებს; WriteLine ამთავრებს." },
        { l: "12", en: "Concatenation with `+`; `' '` is a char space.", ka: "შეერთება `+`-ით; `' '` char ტიპის სფეისია." },
        { l: "14-15", en: "Interpolation: `$` + `{ }`, even with calculations.", ka: "Interpolation: `$` + `{ }`, გამოთვლებითაც." },
        { l: "16", en: "`:F2` formats the number with 2 decimals.", ka: "`:F2` რიცხვს 2 ათწილადით აფორმატებს." }
      ],
      practice: [
        {
          task: { en: "Print your name, age and city on three lines with ONE WriteLine.", ka: "ერთი WriteLine-ით სამ სტრიქონზე დაბეჭდე შენი სახელი, ასაკი და ქალაქი." },
          solution: { lang: "cs", src: `Console.WriteLine("Nino\\n20\\nBatumi");` }
        },
        {
          task: { en: "With interpolation, print \"Ana has 3 apples and 5 pears = 8 fruits\" using variables.", ka: "interpolation-ით დაბეჭდე „Ana has 3 apples and 5 pears = 8 fruits“ ცვლადების გამოყენებით." },
          solution: { lang: "cs", src: `string name = "Ana";
int apples = 3, pears = 5;
Console.WriteLine($"{name} has {apples} apples and {pears} pears = {apples + pears} fruits");` }
        },
        {
          task: { en: "Print a small receipt: item names left, prices right, using `\\t`, and a total with 2 decimals.", ka: "დაბეჭდე პატარა ჩეკი: ნივთების სახელები მარცხნივ, ფასები მარჯვნივ `\\t`-ის გამოყენებით, და ჯამი 2 ათწილადით." },
          solution: { lang: "cs", src: `decimal milk = 3.24M, bread = 1.2M;
Console.WriteLine($"Milk\\t{milk}");
Console.WriteLine($"Bread\\t{bread}");
Console.WriteLine($"Total\\t{milk + bread:F2}");` }
        }
      ],
      tips: [
        { t: "do", en: "Prefer `$\"...{x}...\"` over many `+`.", ka: "ბევრ `+`-ს `$\"...{x}...\"` ამჯობინე." },
        { t: "dont", en: "Forgetting the `$`: `\"Hello {name}\"` prints the braces literally.", ka: "`$`-ის დავიწყება: `\"Hello {name}\"` ფრჩხილებს სიტყვასიტყვით ბეჭდავს." },
        { t: "note", en: "For Georgian text in the console, add `Console.OutputEncoding = System.Text.Encoding.UTF8;` at the top.", ka: "კონსოლში ქართული ტექსტისთვის თავში დაამატე `Console.OutputEncoding = System.Text.Encoding.UTF8;`." }
      ],
      quiz: [
        { q: { en: "Which prints WITHOUT a new line?", ka: "რომელი ბეჭდავს ახალ სტრიქონზე გადასვლის გარეშე?" }, a: ["Console.WriteLine", "Console.Write"], c: 1, why: { en: "WriteLine adds the line break.", ka: "WriteLine ხაზის გადატანას ამატებს." } },
        { q: { en: "What does `\\n` do in a string?", ka: "რას აკეთებს `\\n` სტრინგში?" }, a: [{ en: "New line", ka: "ახალ სტრიქონს" }, { en: "Tab", ka: "tab-ს" }, { en: "Nothing", ka: "არაფერს" }], c: 0, why: { en: "n = new line.", ka: "n = new line." } },
        { q: { en: "Which is correct interpolation?", ka: "რომელია სწორი interpolation?" }, a: ["\"Hi {name}\"", "$\"Hi {name}\"", "$\"Hi ${name}\""], c: 1, why: { en: "$ before the string, {variable} inside.", ka: "$ სტრინგის წინ, {ცვლადი} შიგნით." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/tokens/interpolated" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_output.php" }]
    },

    /* ---------------------------------------------------- 4 */
    {
      id: "console-input",
      title: { en: "Console input and parsing", ka: "კონსოლიდან შეყვანა და parsing" },
      from: { en: "Lecture 1", ka: "ლექცია 1" },
      keywords: "Console.ReadLine int.Parse Convert.ToInt32 double.Parse input parse convert",
      theory: {
        en: [
          "`Console.ReadLine()` reads what the user types as a **string** (after they press Enter).",
          "To get a number, the text must be converted to the right type:\n- `int.Parse(Console.ReadLine())`\n- or `Convert.ToInt32(Console.ReadLine())`\nBoth give the same result here. There's also `double.Parse`, `decimal.Parse`, `Convert.ToDouble`…",
          "If the user types something that isn't a number (\"abc\"), `int.Parse` throws an **exception** and the program stops. Later we'll handle this with `int.TryParse` and try/catch."
        ],
        ka: [
          "`Console.ReadLine()` კითხულობს მომხმარებლის შეყვანას **string**-ის სახით (Enter-ის დაჭერის შემდეგ).",
          "რიცხვის მისაღებად შეყვანილი ტექსტი სასურველ ტიპად უნდა გარდაიქმნას:\n- `int.Parse(Console.ReadLine())`\n- ან `Convert.ToInt32(Console.ReadLine())`\nაქ ორივე იდენტურ შედეგს იძლევა. ასევე არსებობს `double.Parse`, `decimal.Parse`, `Convert.ToDouble`…",
          "თუ მომხმარებელი რიცხვის ნაცვლად სხვა რამეს დაწერს („abc“), `int.Parse` **exception**-ს აგდებს და პროგრამა ჩერდება. მოგვიანებით ამას `int.TryParse`-ითა და try/catch-ით დავამუშავებთ."
        ]
      },
      code: {
        lang: "cs",
        src: `Console.Write("First name: ");
string firstName = Console.ReadLine();

Console.Write("Last name: ");
string lastName = Console.ReadLine();

Console.Write("Age: ");
int age = int.Parse(Console.ReadLine());
// or: int age = Convert.ToInt32(Console.ReadLine());

Console.Write("Height (m): ");
double height = double.Parse(Console.ReadLine());

Console.WriteLine("Your full name is: " + lastName + ' ' + firstName);
Console.WriteLine($"In 5 years you'll be {age + 5}, height {height} m.");`
      },
      explain: [
        { l: "1-2", en: "Write keeps the cursor after the question; ReadLine waits for Enter.", ka: "Write კურსორს კითხვის შემდეგ ტოვებს; ReadLine Enter-ს ელოდება." },
        { l: "8", en: "The typed text is converted to int so we can do math.", ka: "დაწერილი ტექსტი int-ად გარდაიქმნება, რომ გამოთვლა შევძლოთ." },
        { l: "9", en: "The same conversion with the Convert class.", ka: "იგივე გარდაქმნა Convert კლასით." },
        { l: "12", en: "Decimal numbers need double.Parse.", ka: "წილადებს double.Parse სჭირდება." },
        { l: "15", en: "Now `age + 5` is real math, not text joining.", ka: "ახლა `age + 5` ნამდვილი გამოთვლაა და არა ტექსტის შეერთება." }
      ],
      practice: [
        {
          task: { en: "Read two numbers and print their sum.", ka: "წაიკითხე ორი რიცხვი და დაბეჭდე მათი ჯამი." },
          solution: { lang: "cs", src: `int a = int.Parse(Console.ReadLine());
int b = int.Parse(Console.ReadLine());
Console.WriteLine(a + b);` }
        },
        {
          task: { en: "Read a price and a quantity and print the total with 2 decimals.", ka: "წაიკითხე ფასი და რაოდენობა და დაბეჭდე ჯამი 2 ათწილადით." },
          solution: { lang: "cs", src: `Console.Write("Price: ");
decimal price = decimal.Parse(Console.ReadLine());
Console.Write("Quantity: ");
int qty = int.Parse(Console.ReadLine());
Console.WriteLine($"Total: {price * qty:F2}");` }
        },
        {
          task: { en: "Read the radius of a circle and print its area (π r²) using `Math.PI` and `Math.Pow`.", ka: "წაიკითხე წრის რადიუსი და დაბეჭდე ფართობი (π r²) `Math.PI`-ითა და `Math.Pow`-ით." },
          solution: { lang: "cs", src: `double r = double.Parse(Console.ReadLine());
double area = Math.PI * Math.Pow(r, 2);
Console.WriteLine($"Area: {area:F2}");` }
        }
      ],
      tips: [
        { t: "do", en: "Show a prompt with `Console.Write(\"Age: \")` before each ReadLine.", ka: "ყოველ ReadLine-მდე `Console.Write(\"Age: \")`-ით კითხვა აჩვენე." },
        { t: "dont", en: "`int age = Console.ReadLine();` doesn't compile: ReadLine returns a string.", ka: "`int age = Console.ReadLine();` არ კომპილირდება: ReadLine string-ს აბრუნებს." },
        { t: "note", en: "In some regional settings decimals are typed with a comma (3,5). Be aware when testing.", ka: "ზოგიერთ რეგიონულ პარამეტრში წილადი მძიმით იწერება (3,5). ტესტირებისას გაითვალისწინე." }
      ],
      quiz: [
        { q: { en: "What type does Console.ReadLine() return?", ka: "რა ტიპს აბრუნებს Console.ReadLine()?" }, a: ["int", "string", "char", "var"], c: 1, why: { en: "Always text.", ka: "ყოველთვის ტექსტს." } },
        { q: { en: "Which converts text to int?", ka: "რომელი გარდაქმნის ტექსტს int-ად?" }, a: ["int.Parse(text)", "text.ToInt()", "(int)text"], c: 0, why: { en: "Also Convert.ToInt32(text).", ka: "ასევე Convert.ToInt32(text)." } },
        { q: { en: "What happens with `int.Parse(\"abc\")`?", ka: "რა ხდება `int.Parse(\"abc\")`-ით?" }, a: [{ en: "An exception (program crashes)", ka: "exception (პროგრამა ჩერდება)" }, { en: "Returns 0", ka: "აბრუნებს 0-ს" }, { en: "Returns null", ka: "აბრუნებს null-ს" }], c: 0, why: { en: "Use TryParse to avoid it.", ka: "თავიდან ასაცილებლად TryParse გამოიყენე." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/cs/cs_user_input.php" }]
    },

    /* ---------------------------------------------------- 5 */
    {
      id: "operators",
      title: { en: "Operators", ka: "ოპერატორები" },
      from: { en: "Lecture 2", ka: "ლექცია 2" },
      keywords: "arithmetic + - * / % modulus compound assignment += comparison == != && || ! ++ -- integer division",
      theory: {
        en: [
          "Arithmetic: `+ - * / %`. `%` (modulus) returns the remainder: `122 % 2` = 0, so 122 is even.",
          "Careful: dividing two **ints** gives an int (the decimal part is cut off): `7 / 2` = 3. To get 3.5, make one side a double: `7 / 2.0` or `(double)7 / 2`.",
          "**Compound assignment**: `x += 5` (x = x + 5), `x -= 5`, `x *= 5`, `x /= 2`. `x++` adds 1, `x--` subtracts 1.",
          "Comparison and logic: `> < >= <= == !=`; `&&` (AND: both true), `||` (OR: at least one true), `!` (NOT). `==` checks equality: don't confuse it with `=` (assignment)."
        ],
        ka: [
          "არითმეტიკული: `+ - * / %`. `%` (modulus) გაყოფის ნაშთს აბრუნებს: `122 % 2` = 0, ანუ 122 ლუწია.",
          "ფრთხილად: ორი **int**-ის გაყოფა int-ს იძლევა (წილადი ნაწილი იჭრება): `7 / 2` = 3. 3.5-ის მისაღებად ერთი მხარე double გახადე: `7 / 2.0` ან `(double)7 / 2`.",
          "**შემოკლებული მინიჭება** (compound assignment): `x += 5` (x = x + 5), `x -= 5`, `x *= 5`, `x /= 2`. `x++` 1-ს ამატებს, `x--` 1-ს აკლებს.",
          "შედარება და ლოგიკა: `> < >= <= == !=`; `&&` (AND: ორივე true), `||` (OR: ერთი მაინც true), `!` (NOT). `==` ტოლობას ამოწმებს: არ აგვერიოს `=`-ში (მინიჭება)."
        ]
      },
      code: {
        lang: "cs",
        src: `int a = 17, b = 5;

Console.WriteLine(a + b);   // 22
Console.WriteLine(a / b);   // 3   (int division!)
Console.WriteLine(a % b);   // 2   (remainder)
Console.WriteLine(a / 2.0); // 8.5

int y = 122 % 2;            // 0 → even

int x = 10;
x += 5;   // 15
x -= 3;   // 12
x *= 2;   // 24
x /= 4;   // 6
x++;      // 7

bool isAdult = a >= 18;                 // false
bool inRange = a > 10 && a < 20;        // true
bool weekend = false;
Console.WriteLine(!weekend || isAdult); // true
Console.WriteLine(a != b);              // true`
      },
      explain: [
        { l: "4", en: "Both are ints, so 17 / 5 = 3 (not 3.4).", ka: "ორივე int-ია, ამიტომ 17 / 5 = 3 (და არა 3.4)." },
        { l: "5", en: "17 = 5 × 3 + 2.", ka: "17 = 5 × 3 + 2." },
        { l: "6", en: "One double operand → decimal result.", ka: "ერთი double ოპერანდი → წილადი შედეგი." },
        { l: "10-15", en: "Compound operators change x step by step.", ka: "შემოკლებული ოპერატორები x-ს ნაბიჯ-ნაბიჯ ცვლის." },
        { l: "17-21", en: "Comparisons give bools, combined with && || !.", ka: "შედარებები bool-ს იძლევა, && || !-ით გაერთიანებულს." }
      ],
      practice: [
        {
          task: { en: "Read a number and print whether it's even (use %).", ka: "წაიკითხე რიცხვი და დაბეჭდე, ლუწია თუ არა (%-ის გამოყენებით)." },
          solution: { lang: "cs", src: `int n = int.Parse(Console.ReadLine());
Console.WriteLine(n % 2 == 0);` }
        },
        {
          task: { en: "Compute the average of 3 int grades as a double (avoid int division).", ka: "გამოთვალე 3 int შეფასების საშუალო double-ად (int-ის გაყოფას მოერიდე)." },
          solution: { lang: "cs", src: `int g1 = 9, g2 = 10, g3 = 8;
double avg = (g1 + g2 + g3) / 3.0;
Console.WriteLine(avg); // 9` }
        },
        {
          task: { en: "Convert seconds to minutes and seconds: 135 → \"2 min 15 sec\".", ka: "წამები წუთებად და წამებად გადაიყვანე: 135 → „2 min 15 sec“." },
          solution: { lang: "cs", src: `int total = 135;
int minutes = total / 60;   // 2
int seconds = total % 60;   // 15
Console.WriteLine($"{minutes} min {seconds} sec");` },
          note: { en: "Here int division is exactly what we want.", ka: "აქ int-ის გაყოფა ზუსტად ისაა, რაც გვინდა." }
        }
      ],
      tips: [
        { t: "do", en: "Use `/ 2.0` or cast to double when you need decimals.", ka: "წილადი გჭირდება? `/ 2.0` ან double-ად cast გამოიყენე." },
        { t: "dont", en: "`if (x = 5)` doesn't compile in C# (good!): use `==`.", ka: "`if (x = 5)` C#-ში არ კომპილირდება (კარგია!): `==` გამოიყენე." },
        { t: "note", en: "C# has no `===`: `==` already compares values of the same type.", ka: "C#-ს `===` არ აქვს: `==` უკვე ერთი ტიპის მნიშვნელობებს ადარებს." }
      ],
      quiz: [
        { q: { en: "`7 / 2` with ints = ?", ka: "`7 / 2` int-ებით = ?" }, a: ["3.5", "3", "4"], c: 1, why: { en: "Integer division drops the decimals.", ka: "მთელი რიცხვების გაყოფა წილადს აგდებს." } },
        { q: { en: "`20 % 6` = ?", ka: "`20 % 6` = ?" }, a: ["2", "3", "3.33"], c: 0, why: { en: "20 = 6 × 3 + 2.", ka: "20 = 6 × 3 + 2." } },
        { q: { en: "`x *= 3` means…", ka: "`x *= 3` ნიშნავს…" }, a: ["x = 3", "x = x * 3", "x == 3"], c: 1, why: { en: "Multiply and assign.", ka: "გაამრავლე და მიანიჭე." } },
        { q: { en: "`true && false` = ?", ka: "`true && false` = ?" }, a: ["true", "false"], c: 1, why: { en: "AND needs both.", ka: "AND-ს ორივე სჭირდება." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/arithmetic-operators" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_operators.php" }]
    },

    /* ---------------------------------------------------- 6 */
    {
      id: "if-else",
      title: { en: "if / else if / else", ka: "if / else if / else" },
      from: { en: "Lecture 2", ka: "ლექცია 2" },
      keywords: "if else else if condition branching",
      theory: {
        en: [
          "**Conditional branching**: the code chooses different paths depending on a condition. `if (condition) { … }` runs only when the condition is `true`.",
          "`else if` checks another condition when the previous ones were false; you can have **as many** as you need. `else` comes **once**, at the end, for everything else.",
          "Conditions can be combined with `&&` and `||`: `if (number % 2 == 0 && number > 0)` = even and positive.",
          "In C# the condition must be a real `bool`: `if (count)` with an int doesn't compile (unlike JavaScript)."
        ],
        ka: [
          "**პირობითი გადამისამართება**: კოდი სხვადასხვა გზას ირჩევს პირობის მიხედვით. `if (პირობა) { … }` მხოლოდ მაშინ სრულდება, როცა პირობა `true`-ა.",
          "`else if` სხვა პირობას ამოწმებს, თუ წინა პირობები false იყო; რაოდენობა **შეუზღუდავია**. `else` კი ბოლოს **ერთხელ** მოდის, დანარჩენი ყველა შემთხვევისთვის.",
          "პირობები `&&`-ით და `||`-ით ერთიანდება: `if (number % 2 == 0 && number > 0)` = ლუწი და დადებითი.",
          "C#-ში პირობა ნამდვილი `bool` უნდა იყოს: `if (count)` int-ით არ კომპილირდება (JavaScript-ისგან განსხვავებით)."
        ]
      },
      code: {
        lang: "cs",
        src: `Console.Write("Enter a number: ");
int number = int.Parse(Console.ReadLine());

if (number % 2 == 0 && number > 0)
{
    Console.WriteLine("Even and positive");
}
else if (number % 2 != 0 && number > 0)
{
    Console.WriteLine("Odd and positive");
}
else if (number == 0)
{
    Console.WriteLine("Zero");
}
else
{
    Console.WriteLine("Negative");
}`
      },
      explain: [
        { l: "4", en: "Both must be true: divisible by 2 AND greater than 0.", ka: "ორივე უნდა იყოს true: 2-ზე იყოფა და 0-ზე მეტია." },
        { l: "8", en: "Checked only if the first condition was false.", ka: "მოწმდება მხოლოდ მაშინ, თუ პირველი პირობა false იყო." },
        { l: "12", en: "`==` compares; there can be many else-ifs.", ka: "`==` ადარებს; else if შეიძლება ბევრი იყოს." },
        { l: "16-19", en: "else: everything that didn't match above (negatives).", ka: "else: ყველაფერი, რაც ზემოთ არ დაემთხვა (უარყოფითები)." }
      ],
      practice: [
        {
          task: { en: "Read an age and print \"Adult\" (18+) or \"Minor\".", ka: "წაიკითხე ასაკი და დაბეჭდე „Adult“ (18+) ან „Minor“." },
          solution: { lang: "cs", src: `int age = int.Parse(Console.ReadLine());
if (age >= 18)
    Console.WriteLine("Adult");
else
    Console.WriteLine("Minor");` }
        },
        {
          task: { en: "Read a score 0–100 and print the grade: 91+ A, 81+ B, 71+ C, 61+ D, 51+ E, otherwise F.", ka: "წაიკითხე ქულა 0–100 და დაბეჭდე შეფასება: 91+ A, 81+ B, 71+ C, 61+ D, 51+ E, სხვა შემთხვევაში F." },
          solution: { lang: "cs", src: `int score = int.Parse(Console.ReadLine());
if (score >= 91) Console.WriteLine("A");
else if (score >= 81) Console.WriteLine("B");
else if (score >= 71) Console.WriteLine("C");
else if (score >= 61) Console.WriteLine("D");
else if (score >= 51) Console.WriteLine("E");
else Console.WriteLine("F");` }
        },
        {
          task: { en: "Read a year and print whether it's a leap year (divisible by 4 and not by 100, or divisible by 400).", ka: "წაიკითხე წელი და დაბეჭდე, ნაკიანია თუ არა (4-ზე იყოფა და 100-ზე არა, ან 400-ზე იყოფა)." },
          solution: { lang: "cs", src: `int year = int.Parse(Console.ReadLine());
if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)
    Console.WriteLine("Leap year");
else
    Console.WriteLine("Not a leap year");` }
        }
      ],
      tips: [
        { t: "do", en: "Always use braces `{ }`, even for one line: it prevents bugs when you add lines later.", ka: "ყოველთვის გამოიყენე `{ }`, ერთი ხაზისთვისაც: შემდეგში ხაზების დამატებისას შეცდომებს აცილებს." },
        { t: "dont", en: "Wrong order: if `>= 51` is checked first, everyone above 51 gets E.", ka: "არასწორი თანმიმდევრობა: თუ `>= 51` პირველი მოწმდება, 51-ზე მაღალ ყველას E ერგება." },
        { t: "note", en: "Visual Studio's convention puts `{` on its own line.", ka: "Visual Studio-ს კონვენციით `{` ცალკე ხაზზე იწერება." }
      ],
      quiz: [
        { q: { en: "How many `else` blocks can one if-chain have?", ka: "რამდენი `else` ბლოკი შეიძლება ჰქონდეს ერთ if ჯაჭვს?" }, a: ["0 or 1", { en: "unlimited", ka: "შეუზღუდავი" }, { en: "exactly 2", ka: "ზუსტად 2" }], c: 0, why: { en: "else-ifs are unlimited, else is at most one.", ka: "else if შეუზღუდავია, else მაქსიმუმ ერთი." } },
        { q: { en: "Does `if (5)` compile in C#?", ka: "კომპილირდება `if (5)` C#-ში?" }, a: [{ en: "No, the condition must be bool", ka: "არა, პირობა bool უნდა იყოს" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "C# is strict about types.", ka: "C# ტიპებზე მკაცრია." } },
        { q: { en: "When does `else if` run?", ka: "როდის სრულდება `else if`?" }, a: [{ en: "When all previous conditions were false and its own is true", ka: "როცა ყველა წინა პირობა false იყო და მისი true-ა" }, { en: "Always", ka: "ყოველთვის" }], c: 0, why: { en: "The chain stops at the first true condition.", ka: "ჯაჭვი პირველ true პირობაზე ჩერდება." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/selection-statements" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_conditions.php" }]
    },

    /* ---------------------------------------------------- 7 */
    {
      id: "switch",
      title: { en: "switch", ka: "switch" },
      from: { en: "Lecture 2", ka: "ლექცია 2" },
      keywords: "switch case break default return switch expression =>",
      theory: {
        en: [
          "When one variable must be compared with specific values, `switch` is more readable than many `if/else if`.",
          "- `case \"1\":`: one possible value\n- `break`: **required** in C#; it ends the switch and continues after it\n- `default`: like `else`, runs if no case matched\n- `return` can replace `break` when you want to leave the whole method",
          "Modern C# also has a **switch expression** that produces a value in a short form: `string day = n switch { 1 => \"Mon\", 2 => \"Tue\", _ => \"?\" };` where `_` is the default."
        ],
        ka: [
          "როცა ერთი ცვლადი კონკრეტულ მნიშვნელობებთან უნდა შევადაროთ, `switch` ბევრ `if/else if`-ზე უფრო წაკითხვადია.",
          "- `case \"1\":`: ერთი შესაძლო მნიშვნელობა\n- `break`: C#-ში **აუცილებელია**; switch-ს წყვეტს და შემდეგ კოდზე გადადის\n- `default`: როგორც `else`, სრულდება, თუ არცერთი case არ დაემთხვა\n- `return` შეიძლება `break`-ის ნაცვლად გამოიყენო, თუ მეთოდიდან გამოსვლა გჭირდება",
          "თანამედროვე C#-ს **switch expression**-იც აქვს, რომელიც მოკლე ფორმით მნიშვნელობას იძლევა: `string day = n switch { 1 => \"Mon\", 2 => \"Tue\", _ => \"?\" };`, სადაც `_` default-ია."
        ]
      },
      code: {
        lang: "cs",
        src: `Console.WriteLine("1 - Deposit\\n2 - Withdraw\\n3 - Balance\\n4 - Exit");
string choice = Console.ReadLine();

switch (choice)
{
    case "1":
        Console.WriteLine("Depositing...");
        break;
    case "2":
        Console.WriteLine("Withdrawing...");
        break;
    case "3":
        Console.WriteLine("Your balance is 500");
        break;
    case "4":
        Console.WriteLine("Bye!");
        return;
    default:
        Console.WriteLine("Unknown option");
        break;
}

int dayNumber = 6;
string dayType = dayNumber switch
{
    6 or 7 => "Weekend",
    >= 1 and <= 5 => "Weekday",
    _ => "Invalid"
};
Console.WriteLine(dayType); // Weekend`
      },
      explain: [
        { l: "4", en: "Compare `choice` with each case.", ka: "`choice` თითოეულ case-ს შეადარე." },
        { l: "6-8", en: "One case: run the code, then `break` out.", ka: "ერთი case: კოდი სრულდება, შემდეგ `break`-ით გამოდის." },
        { l: "15-17", en: "`return` exits the whole method (here: ends the program).", ka: "`return` მთელი მეთოდიდან გამოდის (აქ: პროგრამას ამთავრებს)." },
        { l: "18-20", en: "default: none of the cases matched.", ka: "default: არცერთი case არ დაემთხვა." },
        { l: "24-29", en: "A switch expression with patterns (`or`, `and`, ranges) returns a value directly.", ka: "switch expression პატერნებით (`or`, `and`, დიაპაზონები) მნიშვნელობას პირდაპირ აბრუნებს." }
      ],
      practice: [
        {
          task: { en: "Read a number 1–7 and print the day name with switch.", ka: "წაიკითხე რიცხვი 1–7 და switch-ით კვირის დღის სახელი დაბეჭდე." },
          solution: { lang: "cs", src: `int d = int.Parse(Console.ReadLine());
switch (d)
{
    case 1: Console.WriteLine("ორშაბათი"); break;
    case 2: Console.WriteLine("სამშაბათი"); break;
    // ...
    case 7: Console.WriteLine("კვირა"); break;
    default: Console.WriteLine("არასწორი დღე"); break;
}` }
        },
        {
          task: { en: "Rewrite as a switch expression: month number → season name.", ka: "გადაწერე switch expression-ად: თვის ნომერი → სეზონის სახელი." },
          solution: { lang: "cs", src: `string season = month switch
{
    12 or 1 or 2 => "Winter",
    3 or 4 or 5 => "Spring",
    6 or 7 or 8 => "Summer",
    9 or 10 or 11 => "Autumn",
    _ => "Invalid month"
};` }
        },
        {
          task: { en: "A calculator: read two doubles and an operator (+ - * /) and print the result with switch; handle division by zero.", ka: "კალკულატორი: წაიკითხე ორი double და ოპერატორი (+ - * /) და switch-ით დაბეჭდე შედეგი; ნულზე გაყოფა გაითვალისწინე." },
          solution: { lang: "cs", src: `double a = double.Parse(Console.ReadLine());
string op = Console.ReadLine();
double b = double.Parse(Console.ReadLine());

switch (op)
{
    case "+": Console.WriteLine(a + b); break;
    case "-": Console.WriteLine(a - b); break;
    case "*": Console.WriteLine(a * b); break;
    case "/":
        if (b == 0) Console.WriteLine("Cannot divide by zero");
        else Console.WriteLine(a / b);
        break;
    default: Console.WriteLine("Unknown operator"); break;
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use switch expressions for \"value → value\" mappings: they're short and safe.", ka: "„მნიშვნელობა → მნიშვნელობა“ შესაბამისობისთვის switch expression გამოიყენე: მოკლე და უსაფრთხოა." },
        { t: "dont", en: "In C#, a case with code but no `break` doesn't compile (no accidental fall-through).", ka: "C#-ში case კოდით, მაგრამ `break`-ის გარეშე, არ კომპილირდება (შემთხვევითი fall-through არ ხდება)." },
        { t: "note", en: "Empty cases can be stacked to share code: `case 6: case 7: …`.", ka: "ცარიელი case-ები შეიძლება ერთმანეთზე დაეწყოს, რომ კოდი გაიზიარონ: `case 6: case 7: …`." }
      ],
      quiz: [
        { q: { en: "Is `break` required after a case with code?", ka: "სავალდებულოა `break` კოდიანი case-ის შემდეგ?" }, a: [{ en: "Yes (or return)", ka: "კი (ან return)" }, { en: "No", ka: "არა" }], c: 0, why: { en: "C# forbids falling through.", ka: "C# fall-through-ს კრძალავს." } },
        { q: { en: "`default` is like…", ka: "`default` ჰგავს…" }, a: ["else", "break", "case 0"], c: 0, why: { en: "Runs when nothing matched.", ka: "სრულდება, როცა არაფერი დაემთხვა." } },
        { q: { en: "In a switch expression, `_` means…", ka: "switch expression-ში `_` ნიშნავს…" }, a: [{ en: "any other value (default)", ka: "ნებისმიერ სხვა მნიშვნელობას (default)" }, { en: "an empty string", ka: "ცარიელ სტრინგს" }, { en: "zero", ka: "ნულს" }], c: 0, why: { en: "The discard pattern.", ka: "discard პატერნი." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/switch-expression" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_switch.php" }]
    },

    /* ---------------------------------------------------- 8 */
    {
      id: "while",
      title: { en: "while and do...while", ka: "while და do...while" },
      from: { en: "Lectures 3, 8", ka: "ლექციები 3, 8" },
      keywords: "while do while loop menu isRunning infinite loop",
      theory: {
        en: [
          "`while (condition) { … }` repeats as long as the condition is `true`. Something inside must eventually make it false, otherwise you get an **infinite loop**.",
          "`do { … } while (condition);` runs the **first** round **always** and checks the condition at the end. Note the `;` after the while.",
          "A very common pattern from class is a **menu** with `while` + `switch`: a `bool isRunning = true;` keeps the menu open, the switch handles the chosen option, and the \"Exit\" option sets `isRunning = false`."
        ],
        ka: [
          "`while (პირობა) { … }` მანამ მეორდება, სანამ პირობა `true`-ა. შიგნით რაღაცამ ბოლოს ის false უნდა გახადოს, თორემ **უსასრულო loop** მიიღება.",
          "`do { … } while (პირობა);` **პირველ** იტერაციას **ყოველთვის** ასრულებს და პირობას ბოლოს ამოწმებს. შენიშნე `;` while-ის შემდეგ.",
          "კლასიდან ძალიან გავრცელებული პატერნია **მენიუ** `while` + `switch`-ით: `bool isRunning = true;` მენიუს გახსნილს ინახავს, switch არჩეულ ოპციას ამუშავებს, „გასვლის“ ოპცია კი `isRunning = false`-ს აყენებს."
        ]
      },
      code: {
        lang: "cs",
        src: `int count = 1;
while (count <= 3)
{
    Console.WriteLine($"Round {count}");
    count++;
}

int number;
do
{
    Console.Write("Enter a positive number: ");
    number = int.Parse(Console.ReadLine());
} while (number <= 0);

bool isRunning = true;
while (isRunning)
{
    Console.WriteLine("1 - Hello\\n2 - Time\\n0 - Exit");
    string choice = Console.ReadLine();
    switch (choice)
    {
        case "1": Console.WriteLine("Hello!"); break;
        case "2": Console.WriteLine(DateTime.Now); break;
        case "0": isRunning = false; break;
        default: Console.WriteLine("Try again"); break;
    }
}`
      },
      explain: [
        { l: "2-6", en: "Runs 3 times; `count++` moves towards the end.", ka: "3-ჯერ სრულდება; `count++` ბოლოსკენ მიდის." },
        { l: "9-13", en: "Asks at least once and repeats while the number is not positive.", ka: "მინიმუმ ერთხელ კითხულობს და მეორდება, სანამ რიცხვი დადებითი არ არის." },
        { l: "15-16", en: "The menu stays open while `isRunning` is true.", ka: "მენიუ ღიაა, სანამ `isRunning` true-ა." },
        { l: "24", en: "Choosing 0 makes the condition false, so the loop ends.", ka: "0-ის არჩევა პირობას false-ად აქცევს და ციკლი მთავრდება." }
      ],
      practice: [
        {
          task: { en: "Print numbers from 10 down to 1 with while.", ka: "while-ით დაბეჭდე რიცხვები 10-დან 1-მდე." },
          solution: { lang: "cs", src: `int i = 10;
while (i >= 1)
{
    Console.WriteLine(i);
    i--;
}` }
        },
        {
          task: { en: "Keep reading numbers and adding them until the user types 0; then print the sum.", ka: "კითხე რიცხვები და აჯამე, სანამ მომხმარებელი 0-ს არ დაწერს; შემდეგ ჯამი დაბეჭდე." },
          solution: { lang: "cs", src: `int sum = 0, n;
do
{
    n = int.Parse(Console.ReadLine());
    sum += n;
} while (n != 0);
Console.WriteLine($"Sum: {sum}");` }
        },
        {
          task: { en: "Build a bank menu: deposit, withdraw, show balance, exit. Don't allow withdrawing more than the balance.", ka: "ააწყე საბანკო მენიუ: შეტანა, გატანა, ბალანსის ჩვენება, გასვლა. ბალანსზე მეტის გატანა არ დაუშვა." },
          solution: { lang: "cs", src: `decimal balance = 0;
bool isRunning = true;
while (isRunning)
{
    Console.WriteLine("1-Deposit 2-Withdraw 3-Balance 4-Exit");
    switch (Console.ReadLine())
    {
        case "1":
            balance += decimal.Parse(Console.ReadLine());
            break;
        case "2":
            decimal amount = decimal.Parse(Console.ReadLine());
            if (amount > balance) Console.WriteLine("not enough money");
            else balance -= amount;
            break;
        case "3":
            Console.WriteLine($"Balance: {balance}");
            break;
        case "4":
            isRunning = false;
            break;
    }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use a clearly named bool (`isRunning`) to control long-running loops.", ka: "ხანგრძლივი ციკლის სამართავად მკაფიო სახელის bool (`isRunning`) გამოიყენე." },
        { t: "dont", en: "Forgetting to change the condition: `while (isRunning)` with no `isRunning = false` never ends.", ka: "პირობის შეცვლის დავიწყება: `while (isRunning)` `isRunning = false`-ის გარეშე არასდროს მთავრდება." },
        { t: "note", en: "Stop a stuck console program with Ctrl + C.", ka: "გაჭედილი კონსოლის პროგრამა Ctrl + C-ით გააჩერე." }
      ],
      quiz: [
        { q: { en: "Which loop always runs at least once?", ka: "რომელი ციკლი სრულდება მინიმუმ ერთხელ ყოველთვის?" }, a: ["while", "do...while", "for"], c: 1, why: { en: "The condition is checked at the end.", ka: "პირობა ბოლოს მოწმდება." } },
        { q: { en: "What's missing in `do { } while (x > 0)`?", ka: "რა აკლია `do { } while (x > 0)`-ს?" }, a: [{ en: "A semicolon at the end", ka: "ბოლოს წერტილმძიმე" }, { en: "Nothing", ka: "არაფერი" }, { en: "A break", ka: "break" }], c: 0, why: { en: "do...while ends with `;`.", ka: "do...while `;`-ით მთავრდება." } },
        { q: { en: "In the menu pattern, how does the loop end?", ka: "მენიუს პატერნში როგორ მთავრდება ციკლი?" }, a: [{ en: "The exit option sets isRunning = false", ka: "გასვლის ოპცია isRunning = false-ს აყენებს" }, { en: "Automatically after 10 rounds", ka: "ავტომატურად 10 ბრუნის შემდეგ" }], c: 0, why: { en: "The condition becomes false.", ka: "პირობა false ხდება." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/iteration-statements" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_while_loop.php" }]
    },

    /* ---------------------------------------------------- 9 */
    {
      id: "for-foreach",
      title: { en: "for and foreach", ka: "for და foreach" },
      from: { en: "Lecture 3", ka: "ლექცია 3" },
      keywords: "for loop foreach in iteration i++ counter break continue",
      theory: {
        en: [
          "`for` is used when the **number of repetitions is known**: `for (int i = 0; i <= 10; i++) { … }`\n- `int i = 0`: the starting value\n- `i <= 10`: the condition\n- `i++`: increase i by 1 after each round (`i++` is the same as `i += 1`)",
          "`foreach (int num in numbers) { … }` is a simple way to go through a collection: no index needed. It reads each element in order.",
          "Unlike `for`, inside `foreach` you **can't modify** the collection (add or remove items): it throws an exception. Use `for` when you need the index or need to change the collection.",
          "`break` stops the loop; `continue` jumps to the next round."
        ],
        ka: [
          "`for` გამოიყენება, როცა **გამეორებების რაოდენობა ცნობილია**: `for (int i = 0; i <= 10; i++) { … }`\n- `int i = 0`: საწყისი მნიშვნელობა\n- `i <= 10`: პირობა\n- `i++`: ყოველ იტერაციაზე i-ს 1-ით გაზრდა (`i++` იგივეა, რაც `i += 1`)",
          "`foreach (int num in numbers) { … }` კოლექციაზე გადასვლის მარტივი სინტაქსია: index არ გჭირდება. თითოეულ ელემენტს რიგრიგობით კითხულობს.",
          "`for`-ისგან განსხვავებით, `foreach`-ში კოლექციის **მოდიფიცირება** (დამატება/წაშლა) **შეუძლებელია**: exception-ს აგდებს. როცა index ან კოლექციის შეცვლა გჭირდება, `for` გამოიყენე.",
          "`break` ციკლს წყვეტს; `continue` შემდეგ ბრუნზე გადადის."
        ]
      },
      code: {
        lang: "cs",
        src: `for (int i = 0; i <= 10; i++)
{
    Console.WriteLine(i);
}

for (int i = 10; i >= 0; i -= 2)
{
    Console.Write(i + " ");   // 10 8 6 4 2 0
}
Console.WriteLine();

List<int> numbers = new List<int>() { 1, 2, 3, 4, 5 };
foreach (int num in numbers)
{
    Console.WriteLine(num * 10);
}

for (int i = 1; i <= 10; i++)
{
    if (i == 3) continue;  // skip 3
    if (i == 7) break;     // stop at 7
    Console.Write(i + " "); // 1 2 4 5 6
}`
      },
      explain: [
        { l: "1-4", en: "0 to 10 inclusive: 11 rounds.", ka: "0-დან 10-ის ჩათვლით: 11 ბრუნი." },
        { l: "6-9", en: "Counting down by 2.", ka: "2-ით კლებადი თვლა." },
        { l: "12-16", en: "foreach takes each number from the list directly.", ka: "foreach სიიდან თითოეულ რიცხვს პირდაპირ იღებს." },
        { l: "20-21", en: "continue skips one round; break ends the loop.", ka: "continue ერთ ბრუნს გამოტოვებს; break ციკლს ამთავრებს." }
      ],
      practice: [
        {
          task: { en: "Print the multiplication table of 7 (7 × 1 … 7 × 10).", ka: "დაბეჭდე 7-ის გამრავლების ტაბულა (7 × 1 … 7 × 10)." },
          solution: { lang: "cs", src: `for (int i = 1; i <= 10; i++)
{
    Console.WriteLine($"7 x {i} = {7 * i}");
}` }
        },
        {
          task: { en: "Sum all numbers from 1 to 100 that are divisible by 3.", ka: "აჯამე ყველა რიცხვი 1-დან 100-მდე, რომელიც 3-ზე იყოფა." },
          solution: { lang: "cs", src: `int sum = 0;
for (int i = 1; i <= 100; i++)
{
    if (i % 3 == 0) sum += i;
}
Console.WriteLine(sum); // 1683` }
        },
        {
          task: { en: "Remove all negative numbers from a `List<int>`. Why can't you do it with foreach? Do it with a backwards for loop.", ka: "`List<int>`-იდან წაშალე ყველა უარყოფითი რიცხვი. რატომ არ შეიძლება foreach-ით? გააკეთე უკუღმა for ციკლით." },
          solution: { lang: "cs", src: `List<int> nums = new List<int> { 4, -2, 7, -9, 1 };
for (int i = nums.Count - 1; i >= 0; i--)
{
    if (nums[i] < 0) nums.RemoveAt(i);
}
// nums: 4, 7, 1` },
          note: { en: "foreach throws \"Collection was modified\". Going backwards keeps the remaining indexes correct.", ka: "foreach აგდებს „Collection was modified“-ს. უკუღმა სვლა დარჩენილ ინდექსებს სწორად ინარჩუნებს." }
        }
      ],
      tips: [
        { t: "do", en: "Use foreach when you only read the items.", ka: "foreach გამოიყენე, როცა ელემენტებს მხოლოდ კითხულობ." },
        { t: "dont", en: "`i <= list.Count` goes one too far: use `<`.", ka: "`i <= list.Count` ერთით შორს მიდის: `<` გამოიყენე." },
        { t: "note", en: "Type `for` + Tab Tab in Visual Studio for a ready loop snippet.", ka: "Visual Studio-ში დაწერე `for` + Tab Tab და მზა ციკლი მიიღე." }
      ],
      quiz: [
        { q: { en: "How many times does `for (int i = 0; i <= 10; i++)` run?", ka: "რამდენჯერ სრულდება `for (int i = 0; i <= 10; i++)`?" }, a: ["10", "11", "9"], c: 1, why: { en: "0, 1, …, 10 = 11 values.", ka: "0, 1, …, 10 = 11 მნიშვნელობა." } },
        { q: { en: "Can you remove items from a list inside foreach?", ka: "შეიძლება foreach-ში სიიდან ელემენტების წაშლა?" }, a: [{ en: "No, it throws an exception", ka: "არა, exception-ს აგდებს" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "Use a for loop instead.", ka: "მის ნაცვლად for ციკლი გამოიყენე." } },
        { q: { en: "`i++` is the same as…", ka: "`i++` იგივეა, რაც…" }, a: ["i = 1", "i += 1", "i == 1"], c: 1, why: { en: "Increase by one.", ka: "ერთით გაზრდა." } }
      ],
      links: [{ t: "W3Schools", u: "https://www.w3schools.com/cs/cs_for_loop.php" }]
    },

    /* ---------------------------------------------------- 10 */
    {
      id: "arrays",
      title: { en: "Arrays", ka: "მასივები" },
      from: { en: "Lectures 3–4", ka: "ლექციები 3–4" },
      keywords: "array int[] new int[5] Length index min max reverse fill",
      theory: {
        en: [
          "An **array** is a fixed-size collection of elements of **one type**. The size is set when it's created and **never changes**.",
          "Create one empty with a size: `int[] array = new int[5];` (five zeros), or with values: `int[] numbers = { 15, 3, 42 };` (also `[1, 2, 3]` in newer C#).",
          "Access is by **index**, starting at 0: `numbers[0]` is the first element. `numbers.Length` is the number of elements. Reading `numbers[5]` in a 5-element array throws `IndexOutOfRangeException`.",
          "Classic exercises from class: fill an array from `Console.ReadLine()` in a loop; find min/max (start with the first element, then compare); print it in reverse (`for` from `Length - 1` down to 0)."
        ],
        ka: [
          "**მასივი** ფიქსირებული ზომის, **ერთი ტიპის** მონაცემთა კოლექციაა. ზომა გამოცხადებისას განისაზღვრება და **არ იცვლება**.",
          "შექმნა ცარიელი, ზომის მითითებით: `int[] array = new int[5];` (ხუთი ნული), ან მზა მნიშვნელობებით: `int[] numbers = { 15, 3, 42 };` (ახალ C#-ში ასევე `[1, 2, 3]`).",
          "წვდომა **index**-ით ხდება, 0-დან: `numbers[0]` პირველი ელემენტია. `numbers.Length` ელემენტების რაოდენობაა. 5-ელემენტიან მასივში `numbers[5]`-ის წაკითხვა `IndexOutOfRangeException`-ს აგდებს.",
          "კლასიკური სავარჯიშოები კლასიდან: მასივის შევსება `Console.ReadLine()`-იდან ციკლში; min/max-ის პოვნა (პირველი ელემენტით დაიწყე, შემდეგ შეადარე); შებრუნებულად გამოტანა (`for` `Length - 1`-იდან 0-მდე)."
        ]
      },
      code: {
        lang: "cs",
        src: `int[] array = new int[5];          // 5 elements, all 0
int[] numbers = { 15, 3, 42, 8 };  // ready values

for (int i = 0; i < array.Length; i++)
{
    Console.Write($"Number {i + 1}: ");
    array[i] = int.Parse(Console.ReadLine());
}

int min = numbers[0];
int max = numbers[0];
foreach (int n in numbers)
{
    if (n < min) min = n;
    if (n > max) max = n;
}
Console.WriteLine($"min {min}, max {max}");   // min 3, max 42

string[] names = { "Nino", "Saba", "Ana" };
for (int i = names.Length - 1; i >= 0; i--)
{
    Console.WriteLine(names[i]);  // Ana, Saba, Nino
}`
      },
      explain: [
        { l: "1-2", en: "Two ways to create an array.", ka: "მასივის შექმნის ორი გზა." },
        { l: "4-8", en: "Fill it from the user: each input goes to index i.", ka: "მომხმარებლისგან შევსება: თითოეული შეყვანა i ინდექსზე ჯდება." },
        { l: "10-16", en: "Start min and max at the first element, then update them.", ka: "min და max პირველი ელემენტით დაიწყე, შემდეგ განაახლე." },
        { l: "20-23", en: "Reverse order: from the last index down to 0.", ka: "შებრუნებული თანმიმდევრობა: ბოლო ინდექსიდან 0-მდე." }
      ],
      practice: [
        {
          task: { en: "Create an array of 5 grades and print their sum and average.", ka: "შექმენი 5 შეფასების მასივი და დაბეჭდე მათი ჯამი და საშუალო." },
          solution: { lang: "cs", src: `int[] grades = { 9, 10, 8, 7, 10 };
int sum = 0;
foreach (int g in grades) sum += g;
Console.WriteLine($"Sum {sum}, avg {(double)sum / grades.Length}");` }
        },
        {
          task: { en: "Count how many even numbers are in an array.", ka: "დათვალე, რამდენი ლუწი რიცხვია მასივში." },
          solution: { lang: "cs", src: `int[] arr = { 3, 8, 12, 5, 6 };
int count = 0;
foreach (int x in arr)
    if (x % 2 == 0) count++;
Console.WriteLine(count); // 3` }
        },
        {
          task: { en: "Read N from the user, then N numbers into an array, and print only those greater than the average.", ka: "წაიკითხე N, შემდეგ N რიცხვი მასივში და დაბეჭდე მხოლოდ საშუალოზე მეტები." },
          solution: { lang: "cs", src: `int n = int.Parse(Console.ReadLine());
int[] arr = new int[n];
int sum = 0;
for (int i = 0; i < n; i++)
{
    arr[i] = int.Parse(Console.ReadLine());
    sum += arr[i];
}
double avg = (double)sum / n;
foreach (int x in arr)
    if (x > avg) Console.WriteLine(x);` }
        }
      ],
      tips: [
        { t: "do", en: "Loop with `i < arr.Length`, never a hard-coded number.", ka: "ციკლში `i < arr.Length` გამოიყენე და არა მყარად ჩაწერილი რიცხვი." },
        { t: "dont", en: "Arrays can't grow: for a changing size use `List<T>` (next lessons).", ka: "მასივი ვერ იზრდება: ცვალებადი ზომისთვის `List<T>` გამოიყენე (შემდეგი გაკვეთილები)." },
        { t: "note", en: "`Array.Sort(arr)`, `Array.Reverse(arr)`, `arr.Max()` (with System.Linq) are ready helpers.", ka: "`Array.Sort(arr)`, `Array.Reverse(arr)`, `arr.Max()` (System.Linq-ით) მზა დამხმარეებია." }
      ],
      quiz: [
        { q: { en: "Can an array's size change after creation?", ka: "შეიძლება მასივის ზომა შექმნის შემდეგ შეიცვალოს?" }, a: [{ en: "No", ka: "არა" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "Arrays are fixed-size.", ka: "მასივი ფიქსირებული ზომისაა." } },
        { q: { en: "What's in `new int[3]`?", ka: "რა არის `new int[3]`-ში?" }, a: ["0, 0, 0", "null, null, null", { en: "nothing", ka: "არაფერი" }], c: 0, why: { en: "ints default to 0.", ka: "int-ის ნაგულისხმევი მნიშვნელობა 0-ია." } },
        { q: { en: "Last element of `arr`?", ka: "`arr`-ის ბოლო ელემენტი?" }, a: ["arr[arr.Length]", "arr[arr.Length - 1]", "arr[-1]"], c: 1, why: { en: "Indexes go up to Length − 1.", ka: "ინდექსები Length − 1-მდე მიდის." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/arrays" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_arrays.php" }]
    },

    /* ---------------------------------------------------- 11 */
    {
      id: "multi-arrays",
      title: { en: "2D and jagged arrays", ka: "2D და jagged მასივები" },
      from: { en: "Lecture 4", ka: "ლექცია 4" },
      keywords: "2d array matrix int[,] jagged array int[][] GetLength diagonal nested loop",
      theory: {
        en: [
          "A **2D array (matrix)** is a regular rectangular structure: rows and columns in one `[,]`: `int[,] matrix = new int[3, 3];`. Access: `matrix[i, j]`. Sizes: `matrix.GetLength(0)` (rows), `matrix.GetLength(1)` (columns).",
          "A **jagged array** is \"an array of arrays\": every row can have a **different length**: `int[][] jagged = new int[3][];` then `jagged[0] = new int[3]; jagged[1] = new int[1];`… Access with two indexes: `jagged[i][j]`.",
          "Jagged vs 2D: jagged is more flexible (rows of different lengths); 2D is strictly rectangular.",
          "We go through both with **nested loops**: the outer `i` over the rows, the inner `j` over the columns. On the **main diagonal** of a matrix, the row equals the column: `i == j`."
        ],
        ka: [
          "**2D მასივი (მატრიცა)** რეგულარული მართკუთხა სტრუქტურაა: სტრიქონი და სვეტი ერთ `[,]`-ში: `int[,] matrix = new int[3, 3];`. წვდომა: `matrix[i, j]`. ზომები: `matrix.GetLength(0)` (სტრიქონები), `matrix.GetLength(1)` (სვეტები).",
          "**Jagged array** (არარეგულარული მასივი) „მასივების მასივია“: თითოეულ სტრიქონს **განსხვავებული სიგრძე** შეიძლება ჰქონდეს: `int[][] jagged = new int[3][];`, შემდეგ `jagged[0] = new int[3]; jagged[1] = new int[1];`… წვდომა ორი ინდექსით: `jagged[i][j]`.",
          "Jagged და 2D: jagged უფრო მოქნილია (სხვადასხვა სიგრძის სტრიქონები); 2D მკაცრად მართკუთხაა.",
          "ორივეს **nested loop**-ით გავდივართ: გარე `i` სტრიქონებზე, შიდა `j` სვეტებზე. მატრიცის **მთავარ დიაგონალზე** სტრიქონი სვეტს უდრის: `i == j`."
        ]
      },
      code: {
        lang: "cs",
        src: `int[,] matrix = new int[3, 3]
{
    { 1, 2, 3 },
    { 4, 5, 6 },
    { 7, 8, 9 }
};

int mainDiagonal = 0;
for (int i = 0; i < matrix.GetLength(0); i++)
{
    for (int j = 0; j < matrix.GetLength(1); j++)
    {
        Console.Write(matrix[i, j] + " ");
        if (i == j) mainDiagonal += matrix[i, j];
    }
    Console.WriteLine();
}
Console.WriteLine($"Diagonal sum: {mainDiagonal}"); // 1 + 5 + 9 = 15

int[][] jagged = new int[3][];
jagged[0] = new int[] { 1, 2, 3 };
jagged[1] = new int[] { 4 };
jagged[2] = new int[] { 5, 6, 7, 8 };

for (int i = 0; i < jagged.Length; i++)
{
    Console.WriteLine($"Row {i}: {string.Join(", ", jagged[i])}");
}`
      },
      explain: [
        { l: "1-6", en: "A 3×3 matrix with values.", ka: "3×3 მატრიცა მნიშვნელობებით." },
        { l: "9-11", en: "GetLength(0) = rows, GetLength(1) = columns.", ka: "GetLength(0) = სტრიქონები, GetLength(1) = სვეტები." },
        { l: "14", en: "Row index equals column index → it's on the main diagonal.", ka: "სტრიქონის ინდექსი სვეტისას უდრის → მთავარ დიაგონალზეა." },
        { l: "20-23", en: "A jagged array: rows of length 3, 1 and 4.", ka: "jagged მასივი: 3, 1 და 4 სიგრძის სტრიქონები." },
        { l: "27", en: "`string.Join` glues one row's numbers into text.", ka: "`string.Join` ერთი სტრიქონის რიცხვებს ტექსტად აწებებს." }
      ],
      practice: [
        {
          task: { en: "Create a 2×4 matrix and print the sum of all its elements.", ka: "შექმენი 2×4 მატრიცა და დაბეჭდე მისი ყველა ელემენტის ჯამი." },
          solution: { lang: "cs", src: `int[,] m = { { 1, 2, 3, 4 }, { 5, 6, 7, 8 } };
int sum = 0;
for (int i = 0; i < m.GetLength(0); i++)
    for (int j = 0; j < m.GetLength(1); j++)
        sum += m[i, j];
Console.WriteLine(sum); // 36` }
        },
        {
          task: { en: "Print the sum of each row of a 3×3 matrix.", ka: "დაბეჭდე 3×3 მატრიცის თითოეული სტრიქონის ჯამი." },
          solution: { lang: "cs", src: `for (int i = 0; i < 3; i++)
{
    int rowSum = 0;
    for (int j = 0; j < 3; j++) rowSum += matrix[i, j];
    Console.WriteLine($"Row {i}: {rowSum}");
}` }
        },
        {
          task: { en: "Store each student's grades in a jagged array (students have different numbers of grades) and print each student's average.", ka: "თითოეული სტუდენტის ნიშნები jagged მასივში შეინახე (სტუდენტებს სხვადასხვა რაოდენობის ნიშანი აქვთ) და თითოეულის საშუალო დაბეჭდე." },
          solution: { lang: "cs", src: `int[][] grades =
{
    new[] { 9, 10, 8 },
    new[] { 7, 6 },
    new[] { 10, 10, 9, 10 }
};
for (int i = 0; i < grades.Length; i++)
{
    int sum = 0;
    foreach (int g in grades[i]) sum += g;
    Console.WriteLine($"Student {i + 1}: {(double)sum / grades[i].Length:F1}");
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use GetLength(0)/GetLength(1) for 2D arrays; `.Length` gives the TOTAL count of cells.", ka: "2D მასივისთვის GetLength(0)/GetLength(1) გამოიყენე; `.Length` უჯრების ჯამურ რაოდენობას იძლევა." },
        { t: "dont", en: "`matrix[i][j]` on a 2D array (or `jagged[i, j]` on a jagged one) doesn't compile.", ka: "`matrix[i][j]` 2D მასივზე (ან `jagged[i, j]` jagged-ზე) არ კომპილირდება." },
        { t: "note", en: "A jagged row must be created (`new int[n]`) before use, or it's null.", ka: "jagged-ის სტრიქონი გამოყენებამდე უნდა შეიქმნას (`new int[n]`), თორემ null-ია." }
      ],
      quiz: [
        { q: { en: "How do you declare a 2D array?", ka: "როგორ გამოვაცხადოთ 2D მასივი?" }, a: ["int[][]", "int[,]", "int[2]"], c: 1, why: { en: "One bracket with a comma.", ka: "ერთი ფრჩხილი მძიმით." } },
        { q: { en: "In a jagged array, rows can…", ka: "jagged მასივში სტრიქონებს შეუძლიათ…" }, a: [{ en: "have different lengths", ka: "სხვადასხვა სიგრძე ჰქონდეთ" }, { en: "only be equal", ka: "მხოლოდ თანაბარი იყოს" }], c: 0, why: { en: "It's an array of arrays.", ka: "ეს მასივების მასივია." } },
        { q: { en: "Main diagonal condition?", ka: "მთავარი დიაგონალის პირობა?" }, a: ["i == j", "i + j == 0", "j == 0"], c: 0, why: { en: "Same row and column.", ka: "ერთნაირი სტრიქონი და სვეტი." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/arrays#multidimensional-arrays" }]
    },

    /* ---------------------------------------------------- 12 */
    {
      id: "list",
      title: { en: "List<T>", ka: "List<T>" },
      from: { en: "Lecture 3", ka: "ლექცია 3" },
      keywords: "List generic Add Remove RemoveAt Count Contains Insert Clear Sort IndexOf",
      theory: {
        en: [
          "`List<T>` is a **dynamic** collection: its size changes as needed. `<int>` is **generic** syntax: it says what type the list stores. `List<int> ints = new List<int>() { 1, 2, 3 };`",
          "Main members:\n- `Add(x)`, `Insert(index, x)`: add\n- `Remove(x)` (first match), `RemoveAt(index)`, `Clear()`: remove\n- `Count`: the number of elements (arrays use `Length`)\n- `Contains(x)`, `IndexOf(x)`: search\n- `Sort()`, `Reverse()`",
          "Access by index like an array: `ints[0]`. Go through it with `foreach`.",
          "Array or List? Fixed number of items → array. Items added and removed over time (a cart, a list of students) → `List<T>`."
        ],
        ka: [
          "`List<T>` **დინამიური** კოლექციაა: ზომა საჭიროებისამებრ იცვლება. `<int>` **generic** სინტაქსია: განსაზღვრავს, რა ტიპის მონაცემს ინახავს სია. `List<int> ints = new List<int>() { 1, 2, 3 };`",
          "ძირითადი წევრები:\n- `Add(x)`, `Insert(index, x)`: დამატება\n- `Remove(x)` (პირველი დამთხვევა), `RemoveAt(index)`, `Clear()`: წაშლა\n- `Count`: ელემენტების რაოდენობა (მასივს `Length` აქვს)\n- `Contains(x)`, `IndexOf(x)`: ძებნა\n- `Sort()`, `Reverse()`",
          "index-ით წვდომა მასივივით: `ints[0]`. გადასვლა `foreach`-ით.",
          "მასივი თუ List? ფიქსირებული რაოდენობა → მასივი. დროთა განმავლობაში ემატება და იშლება (კალათა, სტუდენტების სია) → `List<T>`."
        ]
      },
      code: {
        lang: "cs",
        src: `List<string> students = new List<string>() { "Nino", "Saba" };

students.Add("Ana");            // Nino, Saba, Ana
students.Insert(0, "Luka");     // Luka, Nino, Saba, Ana
students.Remove("Saba");        // Luka, Nino, Ana
students.RemoveAt(0);           // Nino, Ana

Console.WriteLine(students.Count);            // 2
Console.WriteLine(students[1]);               // Ana
Console.WriteLine(students.Contains("Nino")); // True

students.Add("Gio");
students.Sort();                // alphabetical

foreach (string s in students)
{
    Console.WriteLine(s);
}`
      },
      explain: [
        { l: "1", en: "A list of strings with two starting values.", ka: "სტრინგების სია ორი საწყისი მნიშვნელობით." },
        { l: "3-6", en: "Add to the end, insert at a position, remove by value, remove by index.", ka: "ბოლოში დამატება, პოზიციაზე ჩასმა, მნიშვნელობით წაშლა, ინდექსით წაშლა." },
        { l: "8-10", en: "Count, index access and searching.", ka: "Count, ინდექსით წვდომა და ძებნა." },
        { l: "13", en: "Sort changes the list itself.", ka: "Sort თავად სიას ცვლის." }
      ],
      practice: [
        {
          task: { en: "Create a list of 3 products, add one more, remove the first, print the count.", ka: "შექმენი 3 პროდუქტის სია, დაამატე კიდევ ერთი, პირველი წაშალე და რაოდენობა დაბეჭდე." },
          solution: { lang: "cs", src: `List<string> products = new List<string> { "Milk", "Bread", "Eggs" };
products.Add("Cheese");
products.RemoveAt(0);
Console.WriteLine(products.Count); // 3` }
        },
        {
          task: { en: "Read numbers until the user types \"stop\", store them in a List<int>, then print the biggest.", ka: "კითხე რიცხვები, სანამ მომხმარებელი „stop“-ს არ დაწერს, შეინახე List<int>-ში და დაბეჭდე ყველაზე დიდი." },
          solution: { lang: "cs", src: `List<int> nums = new List<int>();
while (true)
{
    string input = Console.ReadLine();
    if (input == "stop") break;
    nums.Add(int.Parse(input));
}
int max = nums[0];
foreach (int n in nums) if (n > max) max = n;
Console.WriteLine(max);` }
        },
        {
          task: { en: "A shopping list menu: 1 add item, 2 remove item by name, 3 show all (numbered), 0 exit. Prevent duplicates.", ka: "საყიდლების სიის მენიუ: 1 ნივთის დამატება, 2 სახელით წაშლა, 3 ყველას ჩვენება (დანომრილი), 0 გასვლა. დუბლიკატები არ დაუშვა." },
          solution: { lang: "cs", src: `List<string> items = new List<string>();
bool run = true;
while (run)
{
    Console.WriteLine("1-Add 2-Remove 3-Show 0-Exit");
    switch (Console.ReadLine())
    {
        case "1":
            string add = Console.ReadLine();
            if (items.Contains(add)) Console.WriteLine("Already in list");
            else items.Add(add);
            break;
        case "2":
            items.Remove(Console.ReadLine());
            break;
        case "3":
            for (int i = 0; i < items.Count; i++)
                Console.WriteLine($"{i + 1}. {items[i]}");
            break;
        case "0":
            run = false;
            break;
    }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Prefer `List<T>` over arrays when the number of items changes.", ka: "როცა ელემენტების რაოდენობა იცვლება, მასივს `List<T>` ამჯობინე." },
        { t: "dont", en: "`list.Length` doesn't exist: lists use `Count`.", ka: "`list.Length` არ არსებობს: სიებს `Count` აქვს." },
        { t: "note", en: "In a class, initialize lists (`= new List<string>();`) or they'll be null.", ka: "კლასში სიები ინიციალიზაცია გაუკეთე (`= new List<string>();`), თორემ null იქნება." }
      ],
      quiz: [
        { q: { en: "How do you get the number of items in a List?", ka: "როგორ გავიგოთ List-ში ელემენტების რაოდენობა?" }, a: [".Length", ".Count", ".Size()"], c: 1, why: { en: "Lists use Count.", ka: "სიებს Count აქვს." } },
        { q: { en: "What does `<int>` in `List<int>` mean?", ka: "რას ნიშნავს `<int>` `List<int>`-ში?" }, a: [{ en: "The list stores ints (generic type)", ka: "სია int-ებს ინახავს (generic ტიპი)" }, { en: "It has 1 element", ka: "1 ელემენტი აქვს" }], c: 0, why: { en: "Generics set the element type.", ka: "generic ელემენტის ტიპს ადგენს." } },
        { q: { en: "Which removes by position?", ka: "რომელი შლის პოზიციით?" }, a: ["Remove", "RemoveAt", "Delete"], c: 1, why: { en: "RemoveAt(index).", ka: "RemoveAt(index)." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_lists.php" }]
    },

    /* ---------------------------------------------------- 13 */
    {
      id: "strings",
      title: { en: "String methods", ka: "სტრინგის მეთოდები" },
      from: { en: "Lecture 19", ka: "ლექცია 19" },
      keywords: "string Length ToUpper ToLower Trim Contains IndexOf Substring Replace Split Join StartsWith IsNullOrWhiteSpace StringComparison",
      theory: {
        en: [
          "C# strings have many methods (they never change the original; they return a new string):\n- `Length`: number of characters\n- `ToUpper()`, `ToLower()`, `Trim()` (also `TrimEnd('\\r')`)\n- `Contains(\"x\")`, `StartsWith`, `EndsWith`\n- `IndexOf(':')`: position of a character, or `-1` if not found\n- `Substring(0, n)`: cuts a part of the string\n- `Replace(\"a\", \"b\")`: replaces **all** matches\n- `Split(',')`: string → array; `string.Join(\", \", arr)`: array → string",
          "Case-insensitive search: `text.Contains(search, StringComparison.OrdinalIgnoreCase)`.",
          "`string.IsNullOrWhiteSpace(input)` checks for null, empty or only spaces: perfect for validating user input."
        ],
        ka: [
          "C#-ის სტრინგებს ბევრი მეთოდი აქვს (ორიგინალს არასდროს ცვლის; ახალ სტრინგს აბრუნებს):\n- `Length`: სიმბოლოების რაოდენობა\n- `ToUpper()`, `ToLower()`, `Trim()` (ასევე `TrimEnd('\\r')`)\n- `Contains(\"x\")`, `StartsWith`, `EndsWith`\n- `IndexOf(':')`: სიმბოლოს პოზიცია, ან `-1`, თუ ვერ იპოვა\n- `Substring(0, n)`: სტრიქონის ნაწილს ჭრის\n- `Replace(\"a\", \"b\")`: **ყველა** დამთხვევას ცვლის\n- `Split(',')`: სტრინგი → მასივი; `string.Join(\", \", arr)`: მასივი → სტრინგი",
          "დიდი/პატარა ასოების გარეშე ძებნა: `text.Contains(search, StringComparison.OrdinalIgnoreCase)`.",
          "`string.IsNullOrWhiteSpace(input)` ამოწმებს null-ს, ცარიელს ან მხოლოდ სფეისებს: მომხმარებლის შეყვანის ვალიდაციისთვის იდეალურია."
        ]
      },
      code: {
        lang: "cs",
        src: `string line = "  Nino: 555123456  ";

string clean = line.Trim();                   // "Nino: 555123456"
int colon = clean.IndexOf(':');               // 4
string name = clean.Substring(0, colon);      // "Nino"
string phone = clean.Substring(colon + 2);    // "555123456"

Console.WriteLine(name.ToUpper());            // NINO
Console.WriteLine(clean.Contains("nino", StringComparison.OrdinalIgnoreCase)); // True
Console.WriteLine(phone.StartsWith("5"));     // True

string csv = "apple,pear,plum";
string[] fruits = csv.Split(',');             // ["apple", "pear", "plum"]
Console.WriteLine(string.Join(" | ", fruits));  // apple | pear | plum

string text = "red red blue".Replace("red", "green"); // "green green blue"

string input = Console.ReadLine();
if (string.IsNullOrWhiteSpace(input))
{
    Console.WriteLine("Please type something");
}`
      },
      explain: [
        { l: "3", en: "Remove the spaces around the text.", ka: "ტექსტის გარშემო სფეისებს აშორებს." },
        { l: "4-6", en: "Find the colon, then cut before and after it.", ka: "ორწერტილს პოულობს და მის წინ და შემდეგ ჭრის." },
        { l: "9", en: "Contains, ignoring capital/small letters.", ka: "Contains დიდი/პატარა ასოების გათვალისწინების გარეშე." },
        { l: "13-14", en: "Split text into an array, and join it back with a separator.", ka: "ტექსტის მასივად დაყოფა და გამყოფით უკან შეერთება." },
        { l: "16", en: "C#'s Replace changes every match.", ka: "C#-ის Replace ყველა დამთხვევას ცვლის." },
        { l: "19-22", en: "Reject empty or space-only input.", ka: "ცარიელ ან მხოლოდ სფეისიან შეყვანაზე უარი." }
      ],
      practice: [
        {
          task: { en: "Count the words in a sentence.", ka: "დათვალე სიტყვები წინადადებაში." },
          solution: { lang: "cs", src: `string s = "I love learning C#";
string[] words = s.Split(' ', StringSplitOptions.RemoveEmptyEntries);
Console.WriteLine(words.Length); // 4` }
        },
        {
          task: { en: "Check whether a word is a palindrome (\"level\").", ka: "შეამოწმე, არის თუ არა სიტყვა პალინდრომი („level“)." },
          solution: { lang: "cs", src: `string w = "level";
char[] chars = w.ToCharArray();
Array.Reverse(chars);
string reversed = new string(chars);
Console.WriteLine(w == reversed); // True` }
        },
        {
          task: { en: "Search a list of contacts \"Name: Phone\" for a name the user types, ignoring case, and print matching phones.", ka: "მომხმარებლის მიერ დაწერილი სახელი მოძებნე კონტაქტების სიაში „Name: Phone“, ასოების ზომის გათვალისწინების გარეშე, და შესაბამისი ნომრები დაბეჭდე." },
          solution: { lang: "cs", src: `List<string> contacts = new List<string> { "Nino: 555111222", "Saba: 599333444" };
string search = Console.ReadLine();
foreach (string c in contacts)
{
    int colon = c.IndexOf(':');
    string name = c.Substring(0, colon);
    if (name.Contains(search, StringComparison.OrdinalIgnoreCase))
        Console.WriteLine(c.Substring(colon + 2));
}` }
        }
      ],
      tips: [
        { t: "do", en: "Always check `IndexOf` for -1 before using it in Substring.", ka: "Substring-ში გამოყენებამდე `IndexOf`-ის შედეგი -1-ზე ყოველთვის შეამოწმე." },
        { t: "dont", en: "`s.ToUpper();` alone does nothing: save the result.", ka: "მხოლოდ `s.ToUpper();` არაფერს აკეთებს: შედეგი შეინახე." },
        { t: "note", en: "On Windows lines end with `\\r\\n`; after `Split('\\n')` use `TrimEnd('\\r')`.", ka: "Windows-ზე ხაზი `\\r\\n`-ით მთავრდება; `Split('\\n')`-ის შემდეგ `TrimEnd('\\r')` გამოიყენე." }
      ],
      quiz: [
        { q: { en: "`\"Hello\".IndexOf('z')` = ?", ka: "`\"Hello\".IndexOf('z')` = ?" }, a: ["0", "-1", "null"], c: 1, why: { en: "-1 = not found.", ka: "-1 = ვერ მოიძებნა." } },
        { q: { en: "`\"a,b,c\".Split(',')` returns…", ka: "`\"a,b,c\".Split(',')` აბრუნებს…" }, a: [{ en: "an array of 3 strings", ka: "3 სტრინგის მასივს" }, { en: "one string", ka: "ერთ სტრინგს" }], c: 0, why: { en: "Split → string[].", ka: "Split → string[]." } },
        { q: { en: "C# `Replace` changes…", ka: "C#-ის `Replace` ცვლის…" }, a: [{ en: "all matches", ka: "ყველა დამთხვევას" }, { en: "only the first", ka: "მხოლოდ პირველს" }], c: 0, why: { en: "Unlike JavaScript's replace.", ka: "JavaScript-ის replace-ისგან განსხვავებით." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/how-to/modify-string-contents" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_strings.php" }]
    },

    /* ---------------------------------------------------- 14 */
    {
      id: "methods",
      title: { en: "Methods", ka: "მეთოდები" },
      from: { en: "Lecture 5", ka: "ლექცია 5" },
      keywords: "method void return type parameters default parameter overloading static ref out",
      theory: {
        en: [
          "A **method** is a named block of code that runs when called. It avoids repeating the same code. Syntax: `public returnType MethodName(parameters) { … }`.",
          "**Return type**: a method either returns a value or not. `void` = no return value; `int Sum(int x, int y)` returns an int; `string GetName()` returns a string.",
          "**Parameters**: `PrintHello(string name)` is required; `PrintDefault(string name = \"user\")` has a **default**: if no value is passed, the default is used.",
          "**Overloading**: several methods with the same name but different parameters; C# picks the right one when you call it. In a console app, methods called from `Main` without an object are marked `static`."
        ],
        ka: [
          "**მეთოდი** კოდის დასახელებული ბლოკია, რომელიც გამოძახებისას სრულდება. ერთი და იგივე კოდის გამეორებას აცილებს. სინტაქსი: `public დაბრუნების_ტიპი MethodName(პარამეტრები) { … }`.",
          "**Return type**: მეთოდი ან აბრუნებს მნიშვნელობას, ან არა. `void` = return value არ აქვს; `int Sum(int x, int y)` int-ს აბრუნებს; `string GetName()` string-ს აბრუნებს.",
          "**პარამეტრები**: `PrintHello(string name)` სავალდებულოა; `PrintDefault(string name = \"user\")`-ს **default** აქვს: თუ გამოძახებისას მნიშვნელობა არ გადაეცა, ნაგულისხმევი გამოიყენება.",
          "**Overloading**: ერთი და იგივე სახელის რამდენიმე მეთოდი სხვადასხვა პარამეტრებით; C# გამოძახებისას სწორ ვარიანტს თავად ირჩევს. კონსოლის აპლიკაციაში `Main`-იდან ობიექტის გარეშე გამოძახებული მეთოდები `static`-ით აღინიშნება."
        ]
      },
      code: {
        lang: "cs",
        src: `PrintHello("Mate");
PrintDefault();
PrintDefault("nini");
int total = Sum(4, 6);
Console.WriteLine(total);           // 10
Console.WriteLine(Area(5));          // circle
Console.WriteLine(Area(4, 3));       // rectangle

static void PrintHello(string name)
{
    Console.WriteLine($"Hello, {name}!");
}

static void PrintDefault(string name = "user")
{
    Console.WriteLine($"Hi, {name}");
}

static int Sum(int x, int y)
{
    return x + y;
}

// overloading: same name, different parameters
static double Area(double radius) => Math.PI * radius * radius;
static double Area(double width, double height) => width * height;`
      },
      explain: [
        { l: "2-3", en: "Without an argument the default \"user\" is used; with one, \"nini\".", ka: "არგუმენტის გარეშე ნაგულისხმევი „user“ გამოიყენება; არგუმენტით — „nini“." },
        { l: "4", en: "A returning method: save its result.", ka: "დამბრუნებელი მეთოდი: შედეგი შეინახე." },
        { l: "6-7", en: "Same name `Area`, C# chooses by the number of arguments.", ka: "ერთი სახელი `Area`, C# არგუმენტების რაოდენობით ირჩევს." },
        { l: "9-12", en: "`void`: does something, returns nothing.", ka: "`void`: რაღაცას აკეთებს, არაფერს აბრუნებს." },
        { l: "19-22", en: "Returns an int with `return`.", ka: "`return`-ით int-ს აბრუნებს." },
        { l: "25-26", en: "`=>` is a short body for one-expression methods.", ka: "`=>` ერთგამოსახულებიანი მეთოდის მოკლე ტანია." }
      ],
      practice: [
        {
          task: { en: "Write `IsEven(int n)` returning bool.", ka: "დაწერე `IsEven(int n)`, რომელიც bool-ს აბრუნებს." },
          solution: { lang: "cs", src: `static bool IsEven(int n) => n % 2 == 0;` }
        },
        {
          task: { en: "Write `Max(int a, int b)` and an overload `Max(int a, int b, int c)`.", ka: "დაწერე `Max(int a, int b)` და მისი overload `Max(int a, int b, int c)`." },
          solution: { lang: "cs", src: `static int Max(int a, int b) => a > b ? a : b;
static int Max(int a, int b, int c) => Max(Max(a, b), c);` }
        },
        {
          task: { en: "Write `PrintLine(char symbol = '-', int length = 20)` and call it three ways.", ka: "დაწერე `PrintLine(char symbol = '-', int length = 20)` და სამნაირად გამოიძახე." },
          solution: { lang: "cs", src: `static void PrintLine(char symbol = '-', int length = 20)
{
    Console.WriteLine(new string(symbol, length));
}
PrintLine();          // --------------------
PrintLine('*');       // ********************
PrintLine('=', 5);    // =====` }
        }
      ],
      tips: [
        { t: "do", en: "Method names are PascalCase verbs: `CalculateTotal`, `PrintMenu`.", ka: "მეთოდის სახელები PascalCase ზმნებია: `CalculateTotal`, `PrintMenu`." },
        { t: "dont", en: "A non-void method must return a value on every path, or it won't compile.", ka: "non-void მეთოდმა ყველა გზაზე უნდა დააბრუნოს მნიშვნელობა, თორემ არ კომპილირდება." },
        { t: "note", en: "Default parameters must come after the required ones.", ka: "default პარამეტრები სავალდებულოების შემდეგ უნდა იყოს." }
      ],
      quiz: [
        { q: { en: "What does `void` mean?", ka: "რას ნიშნავს `void`?" }, a: [{ en: "The method returns nothing", ka: "მეთოდი არაფერს აბრუნებს" }, { en: "The method is empty", ka: "მეთოდი ცარიელია" }, { en: "The method is private", ka: "მეთოდი private-ია" }], c: 0, why: { en: "No return value.", ka: "return value არ აქვს." } },
        { q: { en: "What is overloading?", ka: "რა არის overloading?" }, a: [{ en: "Same method name, different parameters", ka: "ერთი სახელის მეთოდი, სხვადასხვა პარამეტრებით" }, { en: "A method that is too long", ka: "ზედმეტად გრძელი მეთოდი" }], c: 0, why: { en: "C# picks by the arguments.", ka: "C# არგუმენტებით ირჩევს." } },
        { q: { en: "`void Hi(string n = \"you\")` called as `Hi()` uses…", ka: "`void Hi(string n = \"you\")` გამოძახებული როგორც `Hi()` იყენებს…" }, a: ["\"you\"", "null", { en: "an error", ka: "შეცდომას" }], c: 0, why: { en: "The default value.", ka: "ნაგულისხმევ მნიშვნელობას." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/methods" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_methods.php" }]
    },

    /* ---------------------------------------------------- 15 */
    {
      id: "classes",
      title: { en: "Classes and objects", ka: "კლასები და ობიექტები" },
      from: { en: "Lectures 5, 8", ka: "ლექციები 5, 8" },
      keywords: "class object new instance field blueprint OOP",
      theory: {
        en: [
          "**OOP** (Object-Oriented Programming) builds code around **objects**. Like real-world objects, a program's object has **properties** (data) and **behavior** (methods).",
          "A **class** is a **blueprint**: it describes what data and behavior an object will have. Variables declared in a class are called **fields**.",
          "An **object** is a concrete example (instance) of a class, with its own unique values. It's created with the `new` keyword: `User u = new User();`, then fields are set with a dot: `u.Name = \"Nino\";`.",
          "In Visual Studio: right-click the project → Add → Class, one class per file with the same name (`User.cs`)."
        ],
        ka: [
          "**OOP** (Object-Oriented Programming) პროგრამირების მიდგომაა, სადაც კოდი **ობიექტების** გარშემო იგება. რეალური სამყაროს ობიექტების მსგავსად, პროგრამის ობიექტსაც აქვს **თვისებები** (მონაცემები) და **ქცევა** (მეთოდები).",
          "**კლასი** არის **blueprint** — შაბლონი, რომელიც განსაზღვრავს, რა მონაცემები და ქცევა ექნება ობიექტს. კლასში გამოცხადებულ ცვლადებს **fields** (ველები) ეწოდება.",
          "**ობიექტი** კლასის კონკრეტული მაგალითია (instance), უნიკალური მნიშვნელობებით. ის `new` სიტყვით იქმნება: `User u = new User();`, შემდეგ ველები წერტილით ივსება: `u.Name = \"Nino\";`.",
          "Visual Studio-ში: მარჯვენა ღილაკი პროექტზე → Add → Class, ერთი კლასი თითო ფაილში, იმავე სახელით (`User.cs`)."
        ]
      },
      code: {
        lang: "cs",
        src: `// User.cs
internal class User
{
    public string Name;
    public string Password;
    public int Age;

    public void PrintInfo()
    {
        Console.WriteLine($"{Name}, {Age} years old");
    }

    public bool IsAdult()
    {
        return Age >= 18;
    }
}

// Program.cs
User user1 = new User();
user1.Name = "Nino";
user1.Age = 20;

User user2 = new User();
user2.Name = "Saba";
user2.Age = 15;

user1.PrintInfo();                  // Nino, 20 years old
Console.WriteLine(user2.IsAdult()); // False`
      },
      explain: [
        { l: "2", en: "The class is the template; `internal` = visible in this project.", ka: "კლასი შაბლონია; `internal` = ამ პროექტში ხილული." },
        { l: "4-6", en: "Fields: the data every User has.", ka: "ველები: მონაცემები, რომელიც ყველა User-ს აქვს." },
        { l: "8-16", en: "Methods: the behavior. They use the object's own fields.", ka: "მეთოდები: ქცევა. ობიექტის საკუთარ ველებს იყენებს." },
        { l: "20-22", en: "Create an object with `new` and fill its fields.", ka: "`new`-ით ობიექტს ვქმნით და ველებს ვავსებთ." },
        { l: "28-29", en: "Each object uses its own data.", ka: "თითოეული ობიექტი საკუთარ მონაცემს იყენებს." }
      ],
      practice: [
        {
          task: { en: "Create a class `Book` with Title, Author, Pages and a method `Describe()`.", ka: "შექმენი კლასი `Book` Title-ით, Author-ით, Pages-ით და მეთოდით `Describe()`." },
          solution: { lang: "cs", src: `class Book
{
    public string Title;
    public string Author;
    public int Pages;
    public void Describe() =>
        Console.WriteLine($"{Title} by {Author}, {Pages} pages");
}` }
        },
        {
          task: { en: "Create two books and call Describe on both.", ka: "შექმენი ორი წიგნი და ორივეზე Describe გამოიძახე." },
          solution: { lang: "cs", src: `Book b1 = new Book();
b1.Title = "Vepkhistkaosani"; b1.Author = "Shota Rustaveli"; b1.Pages = 300;
b1.Describe();
Book b2 = new Book();
b2.Title = "Data Toutashkhia"; b2.Author = "Chabua Amirejibi"; b2.Pages = 700;
b2.Describe();` }
        },
        {
          task: { en: "Create a `Rectangle` class with Width, Height and methods `Area()`, `Perimeter()`, `IsSquare()`. Store 3 rectangles in a `List<Rectangle>` and print the one with the biggest area.", ka: "შექმენი `Rectangle` კლასი Width-ით, Height-ით და მეთოდებით `Area()`, `Perimeter()`, `IsSquare()`. 3 მართკუთხედი `List<Rectangle>`-ში შეინახე და ყველაზე დიდი ფართობის მქონე დაბეჭდე." },
          solution: { lang: "cs", src: `class Rectangle
{
    public double Width, Height;
    public double Area() => Width * Height;
    public double Perimeter() => 2 * (Width + Height);
    public bool IsSquare() => Width == Height;
}

List<Rectangle> rects = new List<Rectangle>
{
    new Rectangle { Width = 2, Height = 3 },
    new Rectangle { Width = 5, Height = 5 },
    new Rectangle { Width = 1, Height = 9 }
};
Rectangle biggest = rects[0];
foreach (Rectangle r in rects)
    if (r.Area() > biggest.Area()) biggest = r;
Console.WriteLine(biggest.Area()); // 25` },
          note: { en: "`new Rectangle { Width = 2 }` is an object initializer (two lessons ahead).", ka: "`new Rectangle { Width = 2 }` object initializer-ია (ორი გაკვეთილის შემდეგ)." }
        }
      ],
      tips: [
        { t: "do", en: "One class per file, file name = class name.", ka: "ერთი კლასი თითო ფაილში, ფაილის სახელი = კლასის სახელი." },
        { t: "dont", en: "Forgetting `new`: `User u; u.Name = …` doesn't compile (u is unassigned).", ka: "`new`-ის დავიწყება: `User u; u.Name = …` არ კომპილირდება (u არ არის მინიჭებული)." },
        { t: "note", en: "Class = the cookie cutter; objects = the cookies.", ka: "კლასი = ფორმა ნამცხვრისთვის; ობიექტები = ნამცხვრები." }
      ],
      quiz: [
        { q: { en: "What is a class?", ka: "რა არის კლასი?" }, a: [{ en: "A blueprint for objects", ka: "ობიექტების შაბლონი" }, { en: "A single object", ka: "ერთი ობიექტი" }, { en: "A method", ka: "მეთოდი" }], c: 0, why: { en: "Objects are created from it.", ka: "მისგან ობიექტები იქმნება." } },
        { q: { en: "How do you create an object?", ka: "როგორ შევქმნათ ობიექტი?" }, a: ["User u = new User();", "User u = User();", "new u = User;"], c: 0, why: { en: "With the new keyword.", ka: "new სიტყვით." } },
        { q: { en: "Variables declared in a class are called…", ka: "კლასში გამოცხადებულ ცვლადებს ჰქვია…" }, a: ["fields", "parameters", "arguments"], c: 0, why: { en: "Fields (ველები).", ka: "Fields (ველები)." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_classes.php" }]
    },

    /* ---------------------------------------------------- 16 */
    {
      id: "access-modifiers",
      title: { en: "Access modifiers", ka: "წვდომის მოდიფიკატორები" },
      from: { en: "Lectures 5, 8", ka: "ლექციები 5, 8" },
      keywords: "public private internal protected access modifier visibility",
      theory: {
        en: [
          "**Access modifiers** decide where a class, method or field can be used:\n- `public`: everywhere, in the whole project (and other projects)\n- `private`: only inside the same class\n- `internal`: only inside the same project\n- `protected`: inside the class and its child (derived) classes (see Inheritance)",
          "If you write nothing, class members are `private` by default, and classes are `internal`.",
          "Rule of thumb: make fields `private` and expose only what others really need through `public` methods or properties. This is the basis of **encapsulation**."
        ],
        ka: [
          "**წვდომის მოდიფიკატორები** განსაზღვრავს, სად არის ხელმისაწვდომი კლასი, მეთოდი ან field:\n- `public`: ყველგან, მთელ პროექტში (და სხვა პროექტებშიც)\n- `private`: მხოლოდ იმავე კლასში\n- `internal`: მხოლოდ იმავე project-ში\n- `protected`: იმავე კლასში და მისი შვილობილი კლასებიდან (იხ. Inheritance)",
          "თუ არაფერს დაწერ, კლასის წევრები ნაგულისხმევად `private`-ია, კლასები კი — `internal`.",
          "მარტივი წესი: ველები `private` გახადე და მხოლოდ ის გაიტანე `public` მეთოდებით ან property-ებით, რაც სხვებს ნამდვილად სჭირდებათ. ეს **ენკაფსულაციის** საფუძველია."
        ]
      },
      code: {
        lang: "cs",
        src: `public class Student
{
    public string Name;          // anyone can read/write
    private int _grade;          // only this class
    internal string Group;       // anything in this project
    protected bool IsActive;     // this class + child classes

    public void SetGrade(int grade)
    {
        if (grade >= 0 && grade <= 100)
            _grade = grade;
    }

    public int GetGrade() => _grade;

    private void Log(string msg) => Console.WriteLine(msg);
}

Student s = new Student();
s.Name = "Nino";        // ✅ public
s.Group = "G-12";       // ✅ internal (same project)
s.SetGrade(95);         // ✅ public method
// s._grade = 200;      // ❌ private: not accessible
// s.Log("hi");         // ❌ private method`
      },
      explain: [
        { l: "3-6", en: "Four levels of visibility on four fields.", ka: "ხილვადობის ოთხი დონე ოთხ ველზე." },
        { l: "8-12", en: "The only way to change `_grade` from outside, with a check.", ka: "`_grade`-ის გარედან შეცვლის ერთადერთი გზა, შემოწმებით." },
        { l: "16", en: "A private helper method for internal use.", ka: "private დამხმარე მეთოდი შიდა გამოყენებისთვის." },
        { l: "23-24", en: "Private members are invisible outside the class: compile error.", ka: "private წევრები კლასის გარეთ უხილავია: კომპილაციის შეცდომა." }
      ],
      practice: [
        {
          task: { en: "Make a `Phone` class with a private `_battery` and public methods `Charge()` (sets 100) and `GetBattery()`.", ka: "შექმენი `Phone` კლასი private `_battery`-ით და public მეთოდებით `Charge()` (100-ს აყენებს) და `GetBattery()`." },
          solution: { lang: "cs", src: `class Phone
{
    private int _battery = 20;
    public void Charge() => _battery = 100;
    public int GetBattery() => _battery;
}` }
        },
        {
          task: { en: "Which modifier for: (a) a password field, (b) a method other classes must call, (c) a helper only the class uses?", ka: "რომელი მოდიფიკატორი: (ა) პაროლის ველისთვის, (ბ) მეთოდისთვის, რომელსაც სხვა კლასები იძახებენ, (გ) დამხმარისთვის, რომელსაც მხოლოდ კლასი იყენებს?" },
          note: { en: "(a) private, (b) public, (c) private.", ka: "(ა) private, (ბ) public, (გ) private." }
        },
        {
          task: { en: "Make `Thermostat` with private `_temperature` and `SetTemperature(int t)` that accepts only 10–30; otherwise print an error.", ka: "შექმენი `Thermostat` private `_temperature`-ით და `SetTemperature(int t)`-ით, რომელიც მხოლოდ 10–30-ს იღებს; სხვა შემთხვევაში შეცდომას ბეჭდავს." },
          solution: { lang: "cs", src: `class Thermostat
{
    private int _temperature = 20;
    public void SetTemperature(int t)
    {
        if (t < 10 || t > 30) Console.WriteLine("Allowed range: 10-30");
        else _temperature = t;
    }
    public int GetTemperature() => _temperature;
}` }
        }
      ],
      tips: [
        { t: "do", en: "Start with private; open up only what's needed.", ka: "დაიწყე private-ით; გახსენი მხოლოდ ის, რაც საჭიროა." },
        { t: "dont", en: "Making every field public lets any code put wrong values in (e.g. negative balance).", ka: "ყველა ველის public-ად გახდომა ნებისმიერ კოდს არასწორი მნიშვნელობების ჩაწერის საშუალებას აძლევს (მაგ. უარყოფითი ბალანსი)." },
        { t: "note", en: "Private fields often start with `_` by convention: `_balance`.", ka: "private ველი შეთანხმებით ხშირად `_`-ით იწყება: `_balance`." }
      ],
      quiz: [
        { q: { en: "Which is visible only inside its own class?", ka: "რომელია ხილული მხოლოდ საკუთარ კლასში?" }, a: ["public", "private", "internal", "protected"], c: 1, why: { en: "private = class only.", ka: "private = მხოლოდ კლასი." } },
        { q: { en: "`protected` members are visible in…", ka: "`protected` წევრები ხილულია…" }, a: [{ en: "the class and its child classes", ka: "კლასში და მის შვილობილ კლასებში" }, { en: "everywhere", ka: "ყველგან" }, { en: "the same project", ka: "იმავე პროექტში" }], c: 0, why: { en: "Used with inheritance.", ka: "მემკვიდრეობასთან ერთად გამოიყენება." } },
        { q: { en: "Default access of a class member with no modifier?", ka: "კლასის წევრის ნაგულისხმევი წვდომა მოდიფიკატორის გარეშე?" }, a: ["public", "private", "internal"], c: 1, why: { en: "Members are private by default.", ka: "წევრები ნაგულისხმევად private-ია." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/access-modifiers" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_access_modifiers.php" }]
    },

    /* ---------------------------------------------------- 17 */
    {
      id: "object-initializer",
      title: { en: "Object initializer", ka: "Object initializer" },
      from: { en: "Lecture 6", ka: "ლექცია 6" },
      keywords: "object initializer new { } collection initializer default value field",
      theory: {
        en: [
          "An **object initializer** sets field values directly in `{ }` when the object is created, instead of assigning them one by one.",
          "`Car car1 = new Car() { Brand = \"bmw\", Color = \"black\", DoorsCount = 4 };` is the same as creating the car and then writing three assignment lines. It's shorter and easier to read.",
          "It works with collections too: `new List<Car> { new Car { … }, new Car { … } }`, and with lists inside objects: `Subjects = new List<string> { \"Markup\", \"Javascript\", \"C#\" }`.",
          "A field can also have a **default value** right where it's declared: `public string Color = \"white\";`. The initializer overrides it if you set it."
        ],
        ka: [
          "**Object initializer** ობიექტის შექმნისას ველების მნიშვნელობებს პირდაპირ `{ }`-ში უთითებს, ცალ-ცალკე მინიჭების ნაცვლად.",
          "`Car car1 = new Car() { Brand = \"bmw\", Color = \"black\", DoorsCount = 4 };` იგივეა, რაც მანქანის შექმნა და შემდეგ სამი მინიჭების ხაზის დაწერა. უფრო მოკლე და წაკითხვადია.",
          "კოლექციებთანაც მუშაობს: `new List<Car> { new Car { … }, new Car { … } }`, და ობიექტის შიგნით სიებთანაც: `Subjects = new List<string> { \"Markup\", \"Javascript\", \"C#\" }`.",
          "field-ს შეიძლება გამოცხადებისთანავე ჰქონდეს **საწყისი მნიშვნელობა**: `public string Color = \"white\";`. initializer მას გადაფარავს, თუ დააყენებ."
        ]
      },
      code: {
        lang: "cs",
        src: `class Car
{
    public string Brand;
    public string Color = "white";   // default value
    public int DoorsCount;
}

// with an object initializer
Car car1 = new Car()
{
    Brand = "bmw",
    Color = "black",
    DoorsCount = 4
};

// the same thing, the long way
Car car2 = new Car();
car2.Brand = "bmw";
car2.Color = "black";
car2.DoorsCount = 4;

Car car3 = new Car { Brand = "toyota" };   // Color stays "white"

List<Car> garage = new List<Car>
{
    new Car { Brand = "audi", DoorsCount = 2 },
    new Car { Brand = "kia", DoorsCount = 5 }
};`
      },
      explain: [
        { l: "4", en: "A default value used when nobody sets Color.", ka: "საწყისი მნიშვნელობა, თუ Color-ს არავინ დააყენებს." },
        { l: "9-14", en: "All fields set at creation, in one block.", ka: "ყველა ველი შექმნისას, ერთ ბლოკში." },
        { l: "17-20", en: "Equivalent long version: four lines instead of one statement.", ka: "იგივე გრძელი ვერსია: ოთხი ხაზი ერთი ბრძანების ნაცვლად." },
        { l: "22", en: "Only Brand is set; Color keeps its default.", ka: "მხოლოდ Brand დაყენდა; Color საწყის მნიშვნელობას ინარჩუნებს." },
        { l: "24-28", en: "A list filled with objects created by initializers.", ka: "სია, initializer-ით შექმნილი ობიექტებით შევსებული." }
      ],
      practice: [
        {
          task: { en: "Create a `Student` with Name, Age and Grade using an object initializer.", ka: "შექმენი `Student` Name-ით, Age-ით და Grade-ით object initializer-ის გამოყენებით." },
          solution: { lang: "cs", src: `Student s = new Student { Name = "Luka", Age = 19, Grade = 92 };` }
        },
        {
          task: { en: "Create a `Teacher` with a `List<string> Subjects` filled inside the initializer.", ka: "შექმენი `Teacher` `List<string> Subjects`-ით, initializer-ში შევსებული." },
          solution: { lang: "cs", src: `Teacher t = new Teacher
{
    Name = "Mate",
    Subjects = new List<string> { "Markup", "Javascript", "C#" }
};` }
        },
        {
          task: { en: "Create a list of 4 products with initializers and print those cheaper than 10.", ka: "initializer-ებით შექმენი 4 პროდუქტის სია და დაბეჭდე 10-ზე იაფები." },
          solution: { lang: "cs", src: `List<Product> products = new List<Product>
{
    new Product { Name = "Milk", Price = 3.24M },
    new Product { Name = "Cheese", Price = 14M },
    new Product { Name = "Bread", Price = 1.2M },
    new Product { Name = "Coffee", Price = 22M }
};
foreach (Product p in products)
    if (p.Price < 10) Console.WriteLine(p.Name);` }
        }
      ],
      tips: [
        { t: "do", en: "Use initializers for objects with several fields: one readable block.", ka: "რამდენიმე ველიანი ობიექტებისთვის initializer გამოიყენე: ერთი წაკითხვადი ბლოკი." },
        { t: "dont", en: "Initializers can set only accessible (public/internal) fields and properties.", ka: "initializer-ით მხოლოდ ხელმისაწვდომი (public/internal) ველებისა და property-ების დაყენება შეიძლება." },
        { t: "note", en: "The `()` after `new Car` is optional when you use `{ }`.", ka: "`{ }`-ის გამოყენებისას `new Car`-ის შემდეგ `()` არჩევითია." }
      ],
      quiz: [
        { q: { en: "What does an object initializer do?", ka: "რას აკეთებს object initializer?" }, a: [{ en: "Sets fields when the object is created", ka: "ობიექტის შექმნისას ველებს აყენებს" }, { en: "Deletes an object", ka: "ობიექტს შლის" }, { en: "Creates a class", ka: "კლასს ქმნის" }], c: 0, why: { en: "Values go in { } after new.", ka: "მნიშვნელობები new-ის შემდეგ { }-ში იწერება." } },
        { q: { en: "Fields not set in the initializer…", ka: "initializer-ში დაუყენებელი ველები…" }, a: [{ en: "keep their default value", ka: "საწყის მნიშვნელობას ინარჩუნებენ" }, { en: "cause an error", ka: "შეცდომას იწვევენ" }], c: 0, why: { en: "e.g. 0, null or the declared default.", ka: "მაგ. 0, null ან გამოცხადებული default." } },
        { q: { en: "Which separator is used between fields in an initializer?", ka: "რომელი გამყოფი გამოიყენება initializer-ში ველებს შორის?" }, a: [",", ";", "."], c: 0, why: { en: "Commas.", ka: "მძიმეები." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/object-and-collection-initializers" }]
    },

    /* ---------------------------------------------------- 18 */
    {
      id: "enum",
      title: { en: "enum and console colors", ka: "enum და კონსოლის ფერები" },
      from: { en: "Lecture 6", ka: "ლექცია 6" },
      keywords: "enum named constants Console.ForegroundColor ConsoleColor transmission",
      theory: {
        en: [
          "An **enum** is a set of named constants. Use it when a field can only take **predefined values**: `public enum Transmission { None, Automatic, Manual, Hybrid }`.",
          "Using it: `car1.Transmission = Transmission.Manual;`. Without an enum we'd be forced to use strings (\"manual\"), which is error-prone (\"Manual\", \"manuall\"…). An enum is checked at **compile time**.",
          "A field can have a default enum value: `public Transmission Transmission = Transmission.None;`. Behind the scenes, each name is a number (0, 1, 2…).",
          "`ConsoleColor` is a built-in enum: `Console.ForegroundColor = ConsoleColor.Green;` changes the text color before printing. Set it back to White afterwards."
        ],
        ka: [
          "**enum** დასახელებული მუდმივების ნაკრებია. გამოიყენება, როცა ველს მხოლოდ **წინასწარ განსაზღვრული მნიშვნელობების** მიღება შეუძლია: `public enum Transmission { None, Automatic, Manual, Hybrid }`.",
          "გამოყენება: `car1.Transmission = Transmission.Manual;`. enum-ის გარეშე იძულებული ვიქნებოდით string გამოგვეყენებინა („manual“), რაც შეცდომებისკენ მიდრეკილია („Manual“, „manuall“…). enum სისწორეს **compile-time**-ზე ამოწმებს.",
          "ველს შეიძლება enum-ის საწყისი მნიშვნელობა ჰქონდეს: `public Transmission Transmission = Transmission.None;`. კულისებში თითოეული სახელი რიცხვია (0, 1, 2…).",
          "`ConsoleColor` ჩაშენებული enum-ია: `Console.ForegroundColor = ConsoleColor.Green;` გამოტანამდე ტექსტის ფერს ცვლის. შემდეგ White-ზე დააბრუნე."
        ]
      },
      code: {
        lang: "cs",
        src: `public enum Transmission
{
    None,
    Automatic,
    Manual,
    Hybrid
}

class Car
{
    public string Brand;
    public Transmission Transmission = Transmission.None;
}

Car car1 = new Car { Brand = "bmw", Transmission = Transmission.Manual };

if (car1.Transmission == Transmission.Manual)
{
    Console.ForegroundColor = ConsoleColor.Green;
    Console.WriteLine("This text is green: manual car");
    Console.ForegroundColor = ConsoleColor.White;
}

Console.WriteLine((int)Transmission.Hybrid);  // 3
foreach (Transmission t in Enum.GetValues<Transmission>())
{
    Console.WriteLine(t);
}`
      },
      explain: [
        { l: "1-7", en: "Four allowed values. Nothing else can be assigned.", ka: "ოთხი დაშვებული მნიშვნელობა. სხვა რამის მინიჭება შეუძლებელია." },
        { l: "12", en: "A field of the enum type with a default.", ka: "enum ტიპის ველი საწყისი მნიშვნელობით." },
        { l: "15", en: "Assign with `EnumName.Value`.", ka: "მინიჭება `EnumName.Value`-ით." },
        { l: "19-21", en: "Change color, print, change it back.", ka: "ფერის შეცვლა, ბეჭდვა, უკან დაბრუნება." },
        { l: "24", en: "Each value is a number: Hybrid is the 4th → 3.", ka: "თითოეული მნიშვნელობა რიცხვია: Hybrid მე-4-ა → 3." },
        { l: "25-28", en: "Loop over all values of an enum.", ka: "enum-ის ყველა მნიშვნელობის გავლა." }
      ],
      practice: [
        {
          task: { en: "Create `enum Day { Monday, …, Sunday }` and print Day.Friday.", ka: "შექმენი `enum Day { Monday, …, Sunday }` და დაბეჭდე Day.Friday." },
          solution: { lang: "cs", src: `enum Day { Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday }
Console.WriteLine(Day.Friday);` }
        },
        {
          task: { en: "Print \"Error\" in red and \"Success\" in green.", ka: "დაბეჭდე „Error“ წითლად და „Success“ მწვანედ." },
          solution: { lang: "cs", src: `Console.ForegroundColor = ConsoleColor.Red;
Console.WriteLine("Error");
Console.ForegroundColor = ConsoleColor.Green;
Console.WriteLine("Success");
Console.ResetColor();` }
        },
        {
          task: { en: "Create `enum OrderStatus { New, Shipped, Delivered, Cancelled }`, give an Order a status, and use a switch on it to print a colored message.", ka: "შექმენი `enum OrderStatus { New, Shipped, Delivered, Cancelled }`, შეკვეთას სტატუსი მიეცი და მასზე switch-ით ფერადი შეტყობინება დაბეჭდე." },
          solution: { lang: "cs", src: `OrderStatus status = OrderStatus.Shipped;
switch (status)
{
    case OrderStatus.New:
        Console.ForegroundColor = ConsoleColor.Yellow; break;
    case OrderStatus.Shipped:
        Console.ForegroundColor = ConsoleColor.Cyan; break;
    case OrderStatus.Delivered:
        Console.ForegroundColor = ConsoleColor.Green; break;
    case OrderStatus.Cancelled:
        Console.ForegroundColor = ConsoleColor.Red; break;
}
Console.WriteLine($"Order is {status}");
Console.ResetColor();` }
        }
      ],
      tips: [
        { t: "do", en: "Use enums instead of \"magic strings\" for fixed choices (status, role, category).", ka: "ფიქსირებული არჩევანისთვის (სტატუსი, როლი, კატეგორია) „ჯადოსნური სტრინგების“ ნაცვლად enum გამოიყენე." },
        { t: "dont", en: "Forgetting to reset the color leaves the whole console green.", ka: "ფერის დაბრუნების დავიწყება მთელ კონსოლს მწვანედ დატოვებს." },
        { t: "note", en: "Enum names are PascalCase: `Transmission.Manual`, not `transmission.manual`.", ka: "enum-ის სახელები PascalCase-ით: `Transmission.Manual` და არა `transmission.manual`." }
      ],
      quiz: [
        { q: { en: "Why use an enum instead of a string?", ka: "რატომ enum და არა string?" }, a: [{ en: "Only valid values are possible, checked at compile time", ka: "მხოლოდ სწორი მნიშვნელობებია შესაძლებელი, compile-time-ზე შემოწმებით" }, { en: "Strings can't be compared", ka: "სტრინგები არ შედარდება" }], c: 0, why: { en: "Typos become compile errors.", ka: "ბეჭდვითი შეცდომები კომპილაციის შეცდომად იქცევა." } },
        { q: { en: "`(int)Transmission.None` = ?", ka: "`(int)Transmission.None` = ?" }, a: ["0", "1", "null"], c: 0, why: { en: "Numbering starts at 0.", ka: "ნუმერაცია 0-დან იწყება." } },
        { q: { en: "Which changes the text color?", ka: "რომელი ცვლის ტექსტის ფერს?" }, a: ["Console.ForegroundColor", "Console.BackgroundColor", "Console.Color"], c: 0, why: { en: "Foreground = text.", ka: "Foreground = ტექსტი." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/enum" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_enums.php" }]
    },

    /* ---------------------------------------------------- 19 */
    {
      id: "properties-constructors",
      title: { en: "Properties and constructors", ka: "Property-ები და კონსტრუქტორები" },
      from: { en: "Lecture 8", ka: "ლექცია 8" },
      keywords: "property get set auto-property constructor this parameterless overload validation",
      theory: {
        en: [
          "A **field** is a variable declared directly in a class: `public string Name;`. A **property** is the improved version, with `get`/`set` that give **access control**: `public string Name { get; set; }`.",
          "A property is used just like a field (`u.Name = \"Nino\"`), but inside you can add logic: validation, a read-only `get` (no `set`), or a `private set` (readable from outside, changeable only inside).",
          "A **constructor** is a special method with the class's name and no return type. It runs automatically on `new` and sets up the object: `public User(string name, int age) { Name = name; Age = age; }`.",
          "A class can have several constructors (overloading). If you write one with parameters, the empty `new User()` no longer exists unless you also write a parameterless one. `this.Name` refers to the current object's member."
        ],
        ka: [
          "**Field** კლასში პირდაპირ გამოცხადებული ცვლადია: `public string Name;`. **Property** field-ის გაუმჯობესებული ვარიანტია `get`/`set`-ით, რომელიც **წვდომის კონტროლს** იძლევა: `public string Name { get; set; }`.",
          "Property გარეგნულად field-ივით გამოიყენება (`u.Name = \"Nino\"`), მაგრამ შიგნით შეგიძლია ლოგიკა ჩასვა: ვალიდაცია, მხოლოდ წასაკითხი `get` (`set`-ის გარეშე), ან `private set` (გარედან იკითხება, იცვლება მხოლოდ შიგნით).",
          "**კონსტრუქტორი** განსაკუთრებული მეთოდია კლასის სახელით და დაბრუნების ტიპის გარეშე. `new`-ზე ავტომატურად ეშვება და ობიექტს აწყობს: `public User(string name, int age) { Name = name; Age = age; }`.",
          "კლასს შეიძლება რამდენიმე კონსტრუქტორი ჰქონდეს (overloading). თუ პარამეტრებიანს დაწერ, ცარიელი `new User()` აღარ არსებობს, თუ parameterless-საც არ დაწერ. `this.Name` მიმდინარე ობიექტის წევრზე მიუთითებს."
        ]
      },
      code: {
        lang: "cs",
        src: `class User
{
    public string Name { get; set; }            // auto-property
    public DateTime CreatedAt { get; } = DateTime.Now;  // read-only
    public int Points { get; private set; }     // read outside, change inside

    private int _age;
    public int Age
    {
        get { return _age; }
        set
        {
            if (value < 0) throw new ArgumentException("Age can't be negative");
            _age = value;
        }
    }

    public User() { Name = "Guest"; }           // parameterless constructor

    public User(string name, int age)           // constructor with parameters
    {
        this.Name = name;
        this.Age = age;                          // goes through the setter check
    }

    public void AddPoints(int p) => Points += p;
}

User guest = new User();                // Name = "Guest"
User nino = new User("Nino", 20);
nino.AddPoints(10);
Console.WriteLine($"{nino.Name} {nino.Age} {nino.Points}");
// nino.Points = 999;  // ❌ private set
// nino.Age = -5;      // throws ArgumentException`
      },
      explain: [
        { l: "3", en: "An auto-property: get and set with no extra logic.", ka: "auto-property: get და set დამატებითი ლოგიკის გარეშე." },
        { l: "4-5", en: "Read-only, and private set: controlled access.", ka: "მხოლოდ წასაკითხი და private set: კონტროლირებული წვდომა." },
        { l: "7-16", en: "A full property with a private backing field; `value` is what's being assigned.", ka: "სრული property private ველით; `value` ისაა, რასაც ანიჭებენ." },
        { l: "18", en: "A constructor with no parameters sets a default name.", ka: "პარამეტრების გარეშე კონსტრუქტორი ნაგულისხმევ სახელს აყენებს." },
        { l: "20-24", en: "A constructor with parameters; `this.` = this object's member.", ka: "კონსტრუქტორი პარამეტრებით; `this.` = ამ ობიექტის წევრი." },
        { l: "29-30", en: "`new` runs the matching constructor.", ka: "`new` შესაბამის კონსტრუქტორს უშვებს." }
      ],
      practice: [
        {
          task: { en: "Rewrite as properties: `public string Title; public decimal Price;`", ka: "property-ებად გადაწერე: `public string Title; public decimal Price;`" },
          solution: { lang: "cs", src: `public string Title { get; set; }
public decimal Price { get; set; }` }
        },
        {
          task: { en: "Add a constructor to `Book(string title, string author)` and create a book with it.", ka: "დაამატე კონსტრუქტორი `Book(string title, string author)` და მისით შექმენი წიგნი." },
          solution: { lang: "cs", src: `class Book
{
    public string Title { get; set; }
    public string Author { get; set; }
    public Book(string title, string author)
    {
        Title = title;
        Author = author;
    }
}
Book b = new Book("Vepkhistkaosani", "Shota Rustaveli");` }
        },
        {
          task: { en: "Make `Product` with a `Price` property that refuses negative values (throws), a read-only `Id` set in the constructor, and a computed property `PriceWithVat` (+18%).", ka: "შექმენი `Product` `Price` property-ით, რომელიც უარყოფით მნიშვნელობებზე უარს ამბობს (throw), კონსტრუქტორში დაყენებული მხოლოდ წასაკითხი `Id`-ით და გამოთვლილი property-ით `PriceWithVat` (+18%)." },
          solution: { lang: "cs", src: `class Product
{
    public int Id { get; }
    private decimal _price;
    public decimal Price
    {
        get => _price;
        set => _price = value >= 0 ? value : throw new ArgumentException("Negative price");
    }
    public decimal PriceWithVat => Price * 1.18M;

    public Product(int id, decimal price)
    {
        Id = id;
        Price = price;
    }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use properties (not public fields) for public data: it's the C# standard and JSON uses them.", ka: "public მონაცემებისთვის property-ები გამოიყენე (და არა public ველები): ეს C#-ის სტანდარტია და JSON-იც მათ იყენებს." },
        { t: "dont", en: "Constructors have NO return type, not even void.", ka: "კონსტრუქტორს დაბრუნების ტიპი არ აქვს, void-იც კი." },
        { t: "note", en: "Type `prop` + Tab Tab in Visual Studio to generate a property; `ctor` + Tab Tab for a constructor.", ka: "Visual Studio-ში დაწერე `prop` + Tab Tab property-სთვის; `ctor` + Tab Tab კონსტრუქტორისთვის." }
      ],
      quiz: [
        { q: { en: "Property vs field?", ka: "Property და field?" }, a: [{ en: "A property has get/set and can contain logic", ka: "property-ს აქვს get/set და შეიძლება ლოგიკა შეიცავდეს" }, { en: "They're identical", ka: "იდენტურია" }], c: 0, why: { en: "Properties control access.", ka: "property წვდომას აკონტროლებს." } },
        { q: { en: "When does a constructor run?", ka: "როდის ეშვება კონსტრუქტორი?" }, a: [{ en: "When the object is created with new", ka: "როცა ობიექტი new-ით იქმნება" }, { en: "When you call it by name", ka: "როცა სახელით იძახებ" }], c: 0, why: { en: "Automatically.", ka: "ავტომატურად." } },
        { q: { en: "`public int Points { get; private set; }` means…", ka: "`public int Points { get; private set; }` ნიშნავს…" }, a: [{ en: "readable outside, changeable only inside", ka: "გარედან იკითხება, იცვლება მხოლოდ შიგნით" }, { en: "fully private", ka: "სრულად private" }], c: 0, why: { en: "The setter is private.", ka: "setter private-ია." } },
        { q: { en: "In a setter, what is `value`?", ka: "setter-ში რა არის `value`?" }, a: [{ en: "The value being assigned", ka: "მინიჭებული მნიშვნელობა" }, { en: "The old value", ka: "ძველი მნიშვნელობა" }], c: 0, why: { en: "A keyword for the incoming value.", ka: "შემომავალი მნიშვნელობის საკვანძო სიტყვა." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/properties" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_constructors.php" }]
    },

    /* ---------------------------------------------------- 20 */
    {
      id: "encapsulation",
      title: { en: "Encapsulation", ka: "ენკაფსულაცია" },
      from: { en: "Lecture 8", ka: "ლექცია 8" },
      keywords: "encapsulation private public method protect data bank account balance deposit withdraw",
      theory: {
        en: [
          "**Encapsulation** protects an object's internal data: only the needed part is exposed, the rest is hidden.",
          "Classic example from class, a bank account: `Balance` is `private`, so it can't be changed directly from outside (`account.Balance = -500;` is an error). Instead, it changes through **controlled methods**: `Deposit` accepts only positive amounts; `Withdraw` refuses if there isn't enough money.",
          "This way we protect the balance from wrong values (like a negative amount). The class is responsible for keeping its own data valid; other code can't break it by accident."
        ],
        ka: [
          "**ენკაფსულაცია** ობიექტის შიდა მონაცემებს იცავს: გარეთ მხოლოდ საჭირო ნაწილი გამოიტანება, დანარჩენი იმალება.",
          "კლასიკური მაგალითი კლასიდან, საბანკო ანგარიში: `Balance` `private`-ია, ამიტომ კლასის გარედან პირდაპირი შეცვლა შეუძლებელია (`account.Balance = -500;` შეცდომაა). სამაგიეროდ ის **კონტროლირებული მეთოდებით** იცვლება: `Deposit` მხოლოდ დადებით თანხას იღებს; `Withdraw` უარს ამბობს, თუ საკმარისი ფული არ არის.",
          "ასე ვიცავთ Balance-ს მცდარი მნიშვნელობებისგან (მაგ. უარყოფითი თანხა). კლასი თავად აგებს პასუხს საკუთარი მონაცემების სისწორეზე; სხვა კოდი მათ შემთხვევით ვერ „გატეხავს“."
        ]
      },
      code: {
        lang: "cs",
        src: `class BankAccount
{
    public string UserName { get; set; }
    public string Email { get; set; }
    private double Balance;

    public void Deposit(double money)
    {
        if (money > 0)
            Balance += money;
        else
            Console.WriteLine("Amount must be positive");
    }

    public void Withdraw(double money)
    {
        if (money > Balance)
            Console.WriteLine("not enough money");
        else
            Balance -= money;
    }

    public double GetBalance() => Balance;
}

BankAccount account = new BankAccount()
{
    UserName = "Test",
    Email = "test@gmail.com"
};
account.Deposit(500);
account.Withdraw(800);                    // not enough money
Console.WriteLine(account.GetBalance());  // 500
// account.Balance = -500;                // ❌ error: private`
      },
      explain: [
        { l: "5", en: "The protected data: private, no direct access.", ka: "დაცული მონაცემი: private, პირდაპირი წვდომის გარეშე." },
        { l: "7-13", en: "Deposit checks the amount before changing the balance.", ka: "Deposit ბალანსის შეცვლამდე თანხას ამოწმებს." },
        { l: "15-21", en: "Withdraw refuses to go below zero.", ka: "Withdraw ნულზე ქვემოთ ჩასვლაზე უარს ამბობს." },
        { l: "23", en: "Read-only access to the balance.", ka: "ბალანსზე მხოლოდ წაკითხვის წვდომა." },
        { l: "33", en: "The compiler blocks direct changes from outside.", ka: "კომპილატორი გარედან პირდაპირ ცვლილებას ბლოკავს." }
      ],
      practice: [
        {
          task: { en: "Add a `Transfer(BankAccount to, double amount)` method that uses Withdraw/Deposit rules.", ka: "დაამატე მეთოდი `Transfer(BankAccount to, double amount)`, რომელიც Withdraw/Deposit-ის წესებს იყენებს." },
          solution: { lang: "cs", src: `public void Transfer(BankAccount to, double amount)
{
    if (amount <= 0 || amount > Balance)
    {
        Console.WriteLine("Transfer failed");
        return;
    }
    Balance -= amount;
    to.Deposit(amount);
}` }
        },
        {
          task: { en: "Encapsulate a `Student` grade: private `_grade`, a property that only accepts 0–100.", ka: "ენკაფსულირე `Student`-ის ნიშანი: private `_grade` და property, რომელიც მხოლოდ 0–100-ს იღებს." },
          solution: { lang: "cs", src: `private int _grade;
public int Grade
{
    get => _grade;
    set
    {
        if (value < 0 || value > 100) Console.WriteLine("0-100 only");
        else _grade = value;
    }
}` }
        },
        {
          task: { en: "Keep a private transaction history `List<string>` in BankAccount, add a line on every deposit/withdraw, and expose it read-only.", ka: "BankAccount-ში შეინახე ტრანზაქციების private ისტორია `List<string>`, ყოველ შეტანა/გატანაზე ხაზი დაამატე და მხოლოდ წასაკითხად გაიტანე." },
          solution: { lang: "cs", src: `private List<string> _history = new List<string>();
public IReadOnlyList<string> History => _history;

public void Deposit(double money)
{
    if (money <= 0) return;
    Balance += money;
    _history.Add($"{DateTime.Now:g} +{money}");
}` },
          note: { en: "`IReadOnlyList` lets others read the list but not Add/Remove.", ka: "`IReadOnlyList` სხვებს სიის წაკითხვის საშუალებას აძლევს, მაგრამ არა Add/Remove-ის." }
        }
      ],
      tips: [
        { t: "do", en: "Validate in one place (the method/setter), so the rule can't be bypassed.", ka: "ვალიდაცია ერთ ადგილას გააკეთე (მეთოდში/setter-ში), რომ წესის გვერდის ავლა შეუძლებელი იყოს." },
        { t: "dont", en: "Exposing a `public List` lets outsiders change it freely; expose a read-only view.", ka: "`public List`-ის გამოტანა გარეშეებს მისი თავისუფლად შეცვლის საშუალებას აძლევს; მხოლოდ წასაკითხი ხედი გაიტანე." },
        { t: "note", en: "Encapsulation is one of the 4 OOP principles (with inheritance, polymorphism, abstraction).", ka: "ენკაფსულაცია OOP-ის 4 პრინციპიდან ერთ-ერთია (მემკვიდრეობასთან, პოლიმორფიზმთან და აბსტრაქციასთან ერთად)." }
      ],
      quiz: [
        { q: { en: "What is encapsulation?", ka: "რა არის ენკაფსულაცია?" }, a: [{ en: "Hiding internal data and giving controlled access", ka: "შიდა მონაცემების დამალვა და კონტროლირებული წვდომა" }, { en: "Copying a class", ka: "კლასის კოპირება" }, { en: "Inheriting from a class", ka: "კლასიდან მემკვიდრეობა" }], c: 0, why: { en: "private data + public methods.", ka: "private მონაცემი + public მეთოდები." } },
        { q: { en: "Why is Balance private?", ka: "რატომ არის Balance private?" }, a: [{ en: "So nobody can set wrong values directly", ka: "რომ არასწორი მნიშვნელობა პირდაპირ ვერავინ დააყენოს" }, { en: "To make it faster", ka: "უფრო სწრაფად რომ იმუშაოს" }], c: 0, why: { en: "Only checked methods change it.", ka: "მას მხოლოდ შემოწმებიანი მეთოდები ცვლის." } },
        { q: { en: "Which is good encapsulation?", ka: "რომელია კარგი ენკაფსულაცია?" }, a: ["public double Balance;", "private double Balance; + Deposit()/Withdraw()"], c: 1, why: { en: "Access goes through rules.", ka: "წვდომა წესების გავლით ხდება." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/oop" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_properties.php" }]
    },

    /* ---------------------------------------------------- 21 */
    {
      id: "datetime",
      title: { en: "DateTime", ka: "DateTime" },
      from: { en: "Lecture 9", ka: "ლექცია 9" },
      keywords: "DateTime Now Today new DateTime AddDays Year Month Day ToString format TimeSpan age",
      theory: {
        en: [
          "`DateTime` is the special type for storing dates and times. Create one with `new DateTime(2004, 07, 21)` (year, month, day; here months are 1–12, unlike JavaScript).",
          "Useful members:\n- `DateTime.Now` (date and time now), `DateTime.Today` (today at 00:00)\n- `.Year`, `.Month`, `.Day`, `.Hour`, `.DayOfWeek`\n- `.AddDays(7)`, `.AddMonths(1)`, `.AddYears(-18)`: return a **new** date\n- formatting: `date.ToString(\"dd.MM.yyyy\")`, `$\"{date:dd/MM/yyyy HH:mm}\"`",
          "Subtracting two dates gives a `TimeSpan`: `(end - start).TotalDays`.",
          "In class we used `DateTime` for a person's `BirthDay` field: `BirthDay = new DateTime(2004, 07, 21);`."
        ],
        ka: [
          "`DateTime` თარიღისა და დროის შესანახი სპეციალური ტიპია. შექმნა: `new DateTime(2004, 07, 21)` (წელი, თვე, დღე; აქ თვეები 1–12-ია, JavaScript-ისგან განსხვავებით).",
          "სასარგებლო წევრები:\n- `DateTime.Now` (ახლანდელი თარიღი და დრო), `DateTime.Today` (დღეს 00:00)\n- `.Year`, `.Month`, `.Day`, `.Hour`, `.DayOfWeek`\n- `.AddDays(7)`, `.AddMonths(1)`, `.AddYears(-18)`: **ახალ** თარიღს აბრუნებს\n- ფორმატირება: `date.ToString(\"dd.MM.yyyy\")`, `$\"{date:dd/MM/yyyy HH:mm}\"`",
          "ორი თარიღის გამოკლება `TimeSpan`-ს იძლევა: `(end - start).TotalDays`.",
          "კლასში `DateTime`-ს პიროვნების `BirthDay` ველისთვის ვიყენებდით: `BirthDay = new DateTime(2004, 07, 21);`."
        ]
      },
      code: {
        lang: "cs",
        src: `DateTime birthDay = new DateTime(2004, 07, 21);
DateTime now = DateTime.Now;

Console.WriteLine(birthDay.Year);                // 2004
Console.WriteLine(birthDay.DayOfWeek);           // Wednesday
Console.WriteLine(birthDay.ToString("dd.MM.yyyy")); // 21.07.2004
Console.WriteLine($"{now:dd/MM/yyyy HH:mm}");

DateTime deadline = now.AddDays(7);
Console.WriteLine($"Deadline: {deadline:dd.MM}");

TimeSpan lived = now - birthDay;
Console.WriteLine($"Days lived: {(int)lived.TotalDays}");

int age = now.Year - birthDay.Year;
if (birthDay > now.AddYears(-age)) age--;        // birthday not reached yet
Console.WriteLine($"Age: {age}");`
      },
      explain: [
        { l: "1", en: "21 July 2004: in C# July is month 7.", ka: "2004 წლის 21 ივლისი: C#-ში ივლისი მე-7 თვეა." },
        { l: "4-7", en: "Read parts and format the date as text.", ka: "ნაწილების წაკითხვა და თარიღის ტექსტად ფორმატირება." },
        { l: "9", en: "AddDays returns a new date 7 days later.", ka: "AddDays 7 დღის შემდეგ ახალ თარიღს აბრუნებს." },
        { l: "12-13", en: "Subtracting dates gives a TimeSpan.", ka: "თარიღების გამოკლება TimeSpan-ს იძლევა." },
        { l: "15-16", en: "An exact age: subtract one if this year's birthday is still ahead.", ka: "ზუსტი ასაკი: ერთი გამოაკელი, თუ წლევანდელი დაბადების დღე ჯერ წინაა." }
      ],
      practice: [
        {
          task: { en: "Print today's date as \"14.12.2026\".", ka: "დაბეჭდე დღევანდელი თარიღი ფორმატით „14.12.2026“." },
          solution: { lang: "cs", src: `Console.WriteLine(DateTime.Today.ToString("dd.MM.yyyy"));` }
        },
        {
          task: { en: "Read a birth date (dd.MM.yyyy) and print the day of the week the user was born.", ka: "წაიკითხე დაბადების თარიღი (dd.MM.yyyy) და დაბეჭდე, კვირის რომელ დღეს დაიბადა მომხმარებელი." },
          solution: { lang: "cs", src: `DateTime d = DateTime.ParseExact(Console.ReadLine(), "dd.MM.yyyy", null);
Console.WriteLine(d.DayOfWeek);` }
        },
        {
          task: { en: "How many days are left until New Year?", ka: "რამდენი დღე დარჩა ახალ წლამდე?" },
          solution: { lang: "cs", src: `DateTime today = DateTime.Today;
DateTime newYear = new DateTime(today.Year + 1, 1, 1);
Console.WriteLine((newYear - today).Days);` }
        }
      ],
      tips: [
        { t: "do", en: "Use `DateTime.Today` when you only need the date (no time part).", ka: "`DateTime.Today` გამოიყენე, როცა მხოლოდ თარიღი გჭირდება (დროის გარეშე)." },
        { t: "dont", en: "`date.AddDays(1);` alone does nothing: DateTime is immutable, save the result.", ka: "მხოლოდ `date.AddDays(1);` არაფერს აკეთებს: DateTime უცვლელია, შედეგი შეინახე." },
        { t: "note", en: "Format letters: dd day, MM month, yyyy year, HH hours, mm minutes (mm ≠ MM!).", ka: "ფორმატის ასოები: dd დღე, MM თვე, yyyy წელი, HH საათი, mm წუთი (mm ≠ MM!)." }
      ],
      quiz: [
        { q: { en: "In C#, `new DateTime(2026, 1, 15)` is…", ka: "C#-ში `new DateTime(2026, 1, 15)` არის…" }, a: [{ en: "15 January 2026", ka: "2026 წლის 15 იანვარი" }, { en: "15 February 2026", ka: "2026 წლის 15 თებერვალი" }], c: 0, why: { en: "C# months are 1–12.", ka: "C#-ში თვეები 1–12-ია." } },
        { q: { en: "What does subtracting two DateTimes give?", ka: "რას იძლევა ორი DateTime-ის გამოკლება?" }, a: ["TimeSpan", "int", "DateTime"], c: 0, why: { en: "A duration.", ka: "ხანგრძლივობას." } },
        { q: { en: "In format strings, `MM` means…", ka: "ფორმატში `MM` ნიშნავს…" }, a: [{ en: "month", ka: "თვეს" }, { en: "minutes", ka: "წუთებს" }], c: 0, why: { en: "mm (small) = minutes.", ka: "mm (პატარა) = წუთები." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/api/system.datetime" }]
    },

    /* ---------------------------------------------------- 22 */
    {
      id: "inheritance",
      title: { en: "Inheritance", ka: "მემკვიდრეობა (Inheritance)" },
      from: { en: "Lecture 9", ka: "ლექცია 9" },
      keywords: "inheritance base class derived class : parent child protected base reusability",
      theory: {
        en: [
          "**Inheritance** means one class (the **child**) gets all the fields and methods of another class (the **parent**) and adds its own as needed.",
          "This avoids repeating code: the common part is written **once** in the parent (base) class. Syntax: `class Student : Person`.",
          "Example from class: `Person` holds what every person has (Id, Name, Age, PhoneNumber, BirthDay, `PrintDetails()`). `Student : Person` adds Grade, hasPassed, DetentionCount; `Teacher : Person` adds Salary, Subjects, Experience. Both automatically get Person's fields and `PrintDetails()`.",
          "`protected` members are visible in the child classes but not outside. A child constructor can call the parent's constructor with `: base(...)`. A class can inherit from only **one** parent."
        ],
        ka: [
          "**Inheritance** ნიშნავს, რომ ერთი კლასი („შვილი“) იღებს სხვა კლასის („მშობლის“) ყველა field-ს და მეთოდს და საჭიროებისამებრ ამატებს საკუთარს.",
          "ამით თავიდან ვიცილებთ კოდის გამეორებას: საერთო ნაწილი **ერთხელ** იწერება მშობელ (base) კლასში. სინტაქსი: `class Student : Person`.",
          "მაგალითი კლასიდან: `Person` შეიცავს იმას, რაც ყველა ადამიანს აქვს (Id, Name, Age, PhoneNumber, BirthDay, `PrintDetails()`). `Student : Person` ამატებს Grade, hasPassed, DetentionCount-ს; `Teacher : Person` — Salary, Subjects, Experience-ს. ორივე ავტომატურად იღებს Person-ის ველებს და `PrintDetails()`-ს.",
          "`protected` წევრები შვილ კლასებში ჩანს, გარეთ — არა. შვილის კონსტრუქტორს მშობლის კონსტრუქტორის გამოძახება შეუძლია `: base(...)`-ით. კლასს მხოლოდ **ერთი** მშობელი შეიძლება ჰყავდეს."
        ]
      },
      code: {
        lang: "cs",
        src: `internal class Person
{
    public int Id;
    public string Name;
    public int Age;
    public string PhoneNumber;
    public DateTime BirthDay;

    public void PrintDetails()
    {
        Console.WriteLine($"{Id}. {Name}, {Age}, {PhoneNumber}");
    }
}

internal class Student : Person
{
    public double Grade;
    public bool HasPassed;
    public int DetentionCount;

    public void PrintStudentDetails() => Console.WriteLine($"Grade: {Grade}, passed: {HasPassed}");
}

internal class Teacher : Person
{
    public double Salary;
    public List<string> Subjects;
    public int Experience;

    public void PrintTeacherDetails() => Console.WriteLine($"Teaches: {string.Join(", ", Subjects)}");
}

Teacher teacher = new Teacher
{
    Id = 1, Name = "Mate", Age = 24,
    BirthDay = new DateTime(2002, 03, 10),
    Subjects = new List<string> { "Markup", "Javascript", "C#" }
};
teacher.PrintDetails();         // from Person
teacher.PrintTeacherDetails();  // its own

Student student = new Student { Id = 7, Name = "Kaxa", Age = 15, Grade = 91, HasPassed = true };
student.PrintDetails();         // from Person
student.PrintStudentDetails();  // its own`
      },
      explain: [
        { l: "1-13", en: "The parent: common data and behavior for every person.", ka: "მშობელი: საერთო მონაცემი და ქცევა ყველა ადამიანისთვის." },
        { l: "15", en: "`: Person` = Student inherits everything Person has.", ka: "`: Person` = Student იღებს ყველაფერს, რაც Person-ს აქვს." },
        { l: "17-21", en: "Only the student-specific fields and method are added.", ka: "ემატება მხოლოდ სტუდენტისთვის სპეციფიკური ველები და მეთოდი." },
        { l: "33-38", en: "Teacher sets inherited fields (Id, Name…) and its own (Subjects).", ka: "Teacher აყენებს მემკვიდრეობით მიღებულ ველებს (Id, Name…) და საკუთარს (Subjects)." },
        { l: "39-40", en: "It can call both the parent's and its own methods.", ka: "შეუძლია მშობლის მეთოდიც გამოიძახოს და საკუთარიც." }
      ],
      practice: [
        {
          task: { en: "Create `Animal` (Name, `Eat()`) and `Dog : Animal` with `Bark()`. Call both on a dog.", ka: "შექმენი `Animal` (Name, `Eat()`) და `Dog : Animal` `Bark()`-ით. ძაღლზე ორივე გამოიძახე." },
          solution: { lang: "cs", src: `class Animal
{
    public string Name;
    public void Eat() => Console.WriteLine($"{Name} is eating");
}
class Dog : Animal
{
    public void Bark() => Console.WriteLine("Woof!");
}
Dog d = new Dog { Name = "Rex" };
d.Eat();
d.Bark();` }
        },
        {
          task: { en: "Add a constructor `Person(string name)` and make `Student(string name, double grade) : base(name)`.", ka: "დაამატე კონსტრუქტორი `Person(string name)` და გააკეთე `Student(string name, double grade) : base(name)`." },
          solution: { lang: "cs", src: `class Person
{
    public string Name { get; }
    public Person(string name) { Name = name; }
}
class Student : Person
{
    public double Grade { get; }
    public Student(string name, double grade) : base(name)
    {
        Grade = grade;
    }
}` }
        },
        {
          task: { en: "Model vehicles: `Vehicle` (Brand, Year, `Age()`), `Car : Vehicle` (Doors), `Truck : Vehicle` (LoadKg). Put a car and a truck in a `List<Vehicle>` and print each Brand and Age.", ka: "ტრანსპორტის მოდელი: `Vehicle` (Brand, Year, `Age()`), `Car : Vehicle` (Doors), `Truck : Vehicle` (LoadKg). მანქანა და სატვირთო `List<Vehicle>`-ში ჩასვი და თითოეულის Brand და Age დაბეჭდე." },
          solution: { lang: "cs", src: `class Vehicle
{
    public string Brand;
    public int Year;
    public int Age() => DateTime.Now.Year - Year;
}
class Car : Vehicle { public int Doors; }
class Truck : Vehicle { public int LoadKg; }

List<Vehicle> list = new List<Vehicle>
{
    new Car { Brand = "BMW", Year = 2018, Doors = 4 },
    new Truck { Brand = "Volvo", Year = 2012, LoadKg = 20000 }
};
foreach (Vehicle v in list)
    Console.WriteLine($"{v.Brand}: {v.Age()} years");` },
          note: { en: "A child object can be stored where the parent type is expected: every Car IS a Vehicle.", ka: "შვილი ობიექტი შეიძლება იქ შეინახო, სადაც მშობლის ტიპია მოსალოდნელი: ყოველი Car არის Vehicle." }
        }
      ],
      tips: [
        { t: "do", en: "Use inheritance for real \"is a\" relationships: a Student is a Person.", ka: "მემკვიდრეობა ნამდვილი „არის“ კავშირისთვის გამოიყენე: Student არის Person." },
        { t: "dont", en: "C# doesn't allow two parents: `class A : B, C` (classes) doesn't compile. Use interfaces for that.", ka: "C#-ში ორი მშობელი არ შეიძლება: `class A : B, C` (კლასები) არ კომპილირდება. ამისთვის interface-ები გამოიყენე." },
        { t: "note", en: "Private members of the parent exist in the child but can't be accessed; use protected.", ka: "მშობლის private წევრები შვილშიც არსებობს, მაგრამ წვდომა არ აქვს; protected გამოიყენე." }
      ],
      quiz: [
        { q: { en: "How does Student inherit from Person?", ka: "როგორ იღებს Student მემკვიდრეობას Person-იდან?" }, a: ["class Student : Person", "class Student extends Person", "class Student inherits Person"], c: 0, why: { en: "C# uses a colon.", ka: "C# ორწერტილს იყენებს." } },
        { q: { en: "What's the main benefit of inheritance?", ka: "რა არის მემკვიდრეობის მთავარი სარგებელი?" }, a: [{ en: "Reusing common code (reusability)", ka: "საერთო კოდის ხელახლა გამოყენება (reusability)" }, { en: "Faster programs", ka: "უფრო სწრაფი პროგრამები" }], c: 0, why: { en: "Common logic is written once.", ka: "საერთო ლოგიკა ერთხელ იწერება." } },
        { q: { en: "How many base classes can a C# class have?", ka: "რამდენი base კლასი შეიძლება ჰქონდეს C# კლასს?" }, a: ["1", "2", { en: "unlimited", ka: "შეუზღუდავი" }], c: 0, why: { en: "Single inheritance for classes.", ka: "კლასებისთვის ერთი მემკვიდრეობა." } },
        { q: { en: "`: base(name)` calls…", ka: "`: base(name)` იძახებს…" }, a: [{ en: "the parent's constructor", ka: "მშობლის კონსტრუქტორს" }, { en: "a database", ka: "მონაცემთა ბაზას" }], c: 0, why: { en: "To set up the inherited part.", ka: "მემკვიდრეობით მიღებული ნაწილის ასაწყობად." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/inheritance" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_inheritance.php" }]
    },

    /* ---------------------------------------------------- 23 */
    {
      id: "polymorphism",
      title: { en: "Polymorphism: virtual and override", ka: "პოლიმორფიზმი: virtual და override" },
      from: { en: "Lecture 10", ka: "ლექცია 10" },
      keywords: "polymorphism virtual override base method payment fee receipt",
      theory: {
        en: [
          "**Polymorphism** means the same method works **differently** in different classes.",
          "The parent marks a method `virtual`: \"a child may rewrite this\". The child rewrites it with `override` and its own logic.",
          "Result: calling the same method on different objects gives different results. Example from class: a `Payment` class has `public virtual float fee() { return 0; }` (a default). `CardPayment` overrides it with `amount * 0.025f`, `PayPalPayment` with `amount * 0.034f + 0.3f`, `CryptoPayment` with `amount * 0.01f`.",
          "The `receipt()` method is written **once** in the parent and works for every child, because it calls `fee()`, and C# picks the right version at runtime. Inside an override, `base.Method()` calls the parent's version."
        ],
        ka: [
          "**პოლიმორფიზმი** ნიშნავს, რომ ერთი და იგივე მეთოდი სხვადასხვა კლასში **განსხვავებულად** მუშაობს.",
          "მშობელი კლასი მეთოდს `virtual`-ად აღნიშნავს: „შვილს შეუძლია გადაწეროს“. შვილი `override`-ით საკუთარი ლოგიკით გადაწერს.",
          "შედეგად ერთი მეთოდის გამოძახებით სხვადასხვა ობიექტი განსხვავებულ შედეგს იძლევა. მაგალითი კლასიდან: `Payment` კლასს აქვს `public virtual float fee() { return 0; }` (default). `CardPayment` მას `amount * 0.025f`-ით გადაწერს, `PayPalPayment` — `amount * 0.034f + 0.3f`-ით, `CryptoPayment` — `amount * 0.01f`-ით.",
          "`receipt()` მეთოდი **ერთხელ** იწერება მშობელში და ყველა შვილისთვის მუშაობს, რადგან `fee()`-ს იძახებს, C# კი გაშვებისას სწორ ვერსიას ირჩევს. override-ის შიგნით `base.Method()` მშობლის ვერსიას იძახებს."
        ]
      },
      code: {
        lang: "cs",
        src: `class Payment
{
    public float amount;

    public virtual float fee()
    {
        return 0; // default
    }

    public string receipt()
    {
        return $"{GetType().Name}: {amount} + fee {fee():F2} = {amount + fee():F2}";
    }
}

class CardPayment : Payment
{
    public override float fee() { return amount * 0.025f; }
}

class PayPalPayment : Payment
{
    public override float fee() { return amount * 0.034f + 0.3f; }
}

class CryptoPayment : Payment
{
    public override float fee() { return amount * 0.01f; }
}

List<Payment> payments = new List<Payment>
{
    new CardPayment { amount = 100 },
    new PayPalPayment { amount = 100 },
    new CryptoPayment { amount = 100 }
};
foreach (Payment p in payments)
{
    Console.WriteLine(p.receipt());
}`
      },
      explain: [
        { l: "5-8", en: "`virtual`: a default fee that children may replace.", ka: "`virtual`: ნაგულისხმევი საკომისიო, რომელიც შვილებმა შეიძლება შეცვალონ." },
        { l: "10-13", en: "receipt() is written once and uses whatever fee() the real object has.", ka: "receipt() ერთხელ იწერება და იმ fee()-ს იყენებს, რომელიც რეალურ ობიექტს აქვს." },
        { l: "16-19", en: "`override` replaces the parent's fee with the card's rule.", ka: "`override` მშობლის fee-ს ბარათის წესით ცვლის." },
        { l: "31-40", en: "The same call `p.receipt()` gives three different fees.", ka: "ერთი და იგივე გამოძახება `p.receipt()` სამ სხვადასხვა საკომისიოს იძლევა." }
      ],
      practice: [
        {
          task: { en: "`Animal` has `virtual void MakeSound()` printing \"generic sound\". Override it in `Dog` (\"Woof\") and `Cat` (\"Meow\").", ka: "`Animal`-ს აქვს `virtual void MakeSound()`, რომელიც „generic sound“-ს ბეჭდავს. გადაწერე `Dog`-ში („Woof“) და `Cat`-ში („Meow“)." },
          solution: { lang: "cs", src: `class Animal
{
    public string Name;
    public virtual void MakeSound() => Console.WriteLine("generic sound");
}
class Dog : Animal
{
    public override void MakeSound() => Console.WriteLine($"{Name}: Woof!");
}
class Cat : Animal
{
    public override void MakeSound() => Console.WriteLine($"{Name}: Meow!");
}` }
        },
        {
          task: { en: "Put a Dog and a Cat in a `List<Animal>` and call MakeSound on each.", ka: "Dog და Cat `List<Animal>`-ში ჩასვი და თითოეულზე MakeSound გამოიძახე." },
          solution: { lang: "cs", src: `List<Animal> zoo = new List<Animal> { new Dog { Name = "Rex" }, new Cat { Name = "Tom" } };
foreach (Animal a in zoo) a.MakeSound();` }
        },
        {
          task: { en: "Override `ToString()` in a `Product` class so `Console.WriteLine(product)` prints \"Milk - 3.24 GEL\".", ka: "`Product` კლასში `ToString()` გადაწერე ისე, რომ `Console.WriteLine(product)` ბეჭდავდეს „Milk - 3.24 GEL“-ს." },
          solution: { lang: "cs", src: `class Product
{
    public string Name;
    public decimal Price;
    public override string ToString() => $"{Name} - {Price} GEL";
}
Console.WriteLine(new Product { Name = "Milk", Price = 3.24M });` },
          note: { en: "Every class inherits `virtual ToString()` from `object`, so you can override it.", ka: "ყველა კლასი `object`-იდან `virtual ToString()`-ს იმემკვიდრებს, ამიტომ შეგიძლია გადაწერო." }
        }
      ],
      tips: [
        { t: "do", en: "Put shared logic (like receipt) in the parent and only the differences in overrides.", ka: "საერთო ლოგიკა (როგორც receipt) მშობელში ჩაწერე, override-ებში კი მხოლოდ განსხვავებები." },
        { t: "dont", en: "Without `virtual` in the parent you can't `override` (you'd only hide it with `new`).", ka: "მშობელში `virtual`-ის გარეშე `override` შეუძლებელია (მხოლოდ `new`-ით დამალავდი)." },
        { t: "note", en: "Polymorphism lets one loop handle many different object types.", ka: "პოლიმორფიზმი ერთ ციკლს სხვადასხვა ტიპის ბევრი ობიექტის დამუშავების საშუალებას აძლევს." }
      ],
      quiz: [
        { q: { en: "Which keyword lets a child rewrite a method?", ka: "რომელი სიტყვა აძლევს შვილს მეთოდის გადაწერის საშუალებას?" }, a: ["virtual (in the parent)", "static", "private"], c: 0, why: { en: "virtual in the parent, override in the child.", ka: "virtual მშობელში, override შვილში." } },
        { q: { en: "What does `override` do?", ka: "რას აკეთებს `override`?" }, a: [{ en: "Replaces the parent's virtual method in the child", ka: "შვილში მშობლის virtual მეთოდს ცვლის" }, { en: "Deletes the method", ka: "მეთოდს შლის" }], c: 0, why: { en: "The child's own version.", ka: "შვილის საკუთარი ვერსია." } },
        { q: { en: "A `List<Payment>` holds a CardPayment; `p.fee()` runs…", ka: "`List<Payment>` შეიცავს CardPayment-ს; `p.fee()` უშვებს…" }, a: [{ en: "CardPayment's fee", ka: "CardPayment-ის fee-ს" }, { en: "Payment's fee (0)", ka: "Payment-ის fee-ს (0)" }], c: 0, why: { en: "The real object's override is used.", ka: "რეალური ობიექტის override გამოიყენება." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/polymorphism" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_polymorphism.php" }]
    },

    /* ---------------------------------------------------- 24 */
    {
      id: "abstract",
      title: { en: "Abstract classes", ka: "აბსტრაქტული კლასები" },
      from: { en: "Lecture 10", ka: "ლექცია 10" },
      keywords: "abstract class abstract method shape area perimeter describe abstraction",
      theory: {
        en: [
          "**Abstraction** means defining a template: \"this method must exist in every child, but how it works, the child decides\".",
          "An `abstract` class **can't be used to create objects directly** (`new Shape()` is an error); it exists only for inheritance. It can contain:\n- `abstract` methods: only the signature, no body; every child **must** implement them (with override)\n- normal methods: they're inherited as they are",
          "abstract vs virtual:\n- implementation in the parent: abstract **doesn't have one**, virtual **has one**\n- override in the child: abstract **mandatory**, virtual **optional**",
          "Example from class: `abstract class Shape` with `abstract float area()` and `abstract float perimeter()`, and a normal `describe()` that uses them. `Circle`, `Rectangle` and `Square` each implement the two calculations."
        ],
        ka: [
          "**აბსტრაქცია** ნიშნავს შაბლონის განსაზღვრას: „ეს მეთოდი უნდა არსებობდეს ყველა შვილში, მაგრამ როგორ მუშაობს — შვილმა გადაწყვიტოს“.",
          "`abstract` კლასიდან **პირდაპირ ობიექტის შექმნა შეუძლებელია** (`new Shape()` შეცდომაა); ის მხოლოდ მემკვიდრეობისთვის არსებობს. შეიძლება შეიცავდეს:\n- `abstract` მეთოდებს: მხოლოდ სიგნატურა, ტანის გარეშე; ყველა შვილმა **აუცილებლად** უნდა განახორციელოს (override-ით)\n- ჩვეულებრივ მეთოდებს: მემკვიდრეობით ისე გადადის, როგორც არის",
          "abstract და virtual:\n- იმპლემენტაცია მშობელში: abstract-ს **არ აქვს**, virtual-ს **აქვს**\n- override შვილში: abstract **სავალდებულოა**, virtual **არჩევითია**",
          "მაგალითი კლასიდან: `abstract class Shape` `abstract float area()`-ით და `abstract float perimeter()`-ით და ჩვეულებრივი `describe()`, რომელიც მათ იყენებს. `Circle`, `Rectangle` და `Square` თითოეული ორივე გამოთვლას ახორციელებს."
        ]
      },
      code: {
        lang: "cs",
        src: `internal abstract class Shape
{
    public abstract float area();       // child MUST define
    public abstract float perimeter();  // child MUST define

    public string describe()            // normal method, inherited
    {
        return $"{GetType().Name} → Area: {area():F2}, Perimeter: {perimeter():F2}";
    }
}

internal class Circle : Shape
{
    public float radius;
    public override float area() => MathF.PI * radius * radius;
    public override float perimeter() => 2 * MathF.PI * radius;
}

internal class Rectangle : Shape
{
    public float width, height;
    public override float area() => width * height;
    public override float perimeter() => 2 * (width + height);
}

// Shape s = new Shape();   // ❌ error: abstract class
Circle circle = new Circle() { radius = 5 };     // ✅
Rectangle rect = new Rectangle() { width = 4, height = 3 };
Console.WriteLine(circle.describe());
Console.WriteLine(rect.describe());`
      },
      explain: [
        { l: "1", en: "`abstract class`: a template, no objects of it directly.", ka: "`abstract class`: შაბლონი, მისგან პირდაპირ ობიექტი არ იქმნება." },
        { l: "3-4", en: "Abstract methods: only `;`, no body.", ka: "abstract მეთოდები: მხოლოდ `;`, ტანის გარეშე." },
        { l: "6-9", en: "A normal method that relies on the abstract ones.", ka: "ჩვეულებრივი მეთოდი, რომელიც abstract მეთოდებს ეყრდნობა." },
        { l: "15-16", en: "Circle must implement both, or it won't compile.", ka: "Circle-მა ორივე უნდა განახორციელოს, თორემ არ კომპილირდება." },
        { l: "26", en: "Creating an abstract class directly is a compile error.", ka: "abstract კლასის პირდაპირ შექმნა კომპილაციის შეცდომაა." }
      ],
      practice: [
        {
          task: { en: "Add `Square : Shape` with a `side` field.", ka: "დაამატე `Square : Shape` `side` ველით." },
          solution: { lang: "cs", src: `internal class Square : Shape
{
    public float side;
    public override float area() => side * side;
    public override float perimeter() => 4 * side;
}` }
        },
        {
          task: { en: "Make `abstract class Employee` with Name and `abstract decimal CalculateSalary()`; implement `FullTime` (fixed monthly) and `PartTime` (hours × rate).", ka: "შექმენი `abstract class Employee` Name-ით და `abstract decimal CalculateSalary()`-ით; განახორციელე `FullTime` (ფიქსირებული თვიური) და `PartTime` (საათები × ტარიფი)." },
          solution: { lang: "cs", src: `abstract class Employee
{
    public string Name;
    public abstract decimal CalculateSalary();
}
class FullTime : Employee
{
    public decimal Monthly;
    public override decimal CalculateSalary() => Monthly;
}
class PartTime : Employee
{
    public int Hours;
    public decimal Rate;
    public override decimal CalculateSalary() => Hours * Rate;
}` }
        },
        {
          task: { en: "Put several shapes in a `List<Shape>`, print each description, and the total area.", ka: "რამდენიმე ფიგურა `List<Shape>`-ში ჩასვი, თითოეულის აღწერა და ჯამური ფართობი დაბეჭდე." },
          solution: { lang: "cs", src: `List<Shape> shapes = new List<Shape>
{
    new Circle { radius = 2 },
    new Rectangle { width = 3, height = 4 },
    new Square { side = 5 }
};
float total = 0;
foreach (Shape s in shapes)
{
    Console.WriteLine(s.describe());
    total += s.area();
}
Console.WriteLine($"Total area: {total:F2}");` }
        }
      ],
      tips: [
        { t: "do", en: "Use an abstract class when children share code AND must each implement some methods.", ka: "abstract კლასი გამოიყენე, როცა შვილებს საერთო კოდი აქვთ და თითოეულმა ზოგი მეთოდი უნდა განახორციელოს." },
        { t: "dont", en: "Forgetting to override an abstract method: \"does not implement inherited abstract member\".", ka: "abstract მეთოდის override-ის დავიწყება: „does not implement inherited abstract member“." },
        { t: "note", en: "Summary: abstraction defines WHAT must be done; polymorphism makes each child do it its own way.", ka: "შეჯამება: Abstraction განსაზღვრავს, რა უნდა გაკეთდეს; Polymorphism უზრუნველყოფს, რომ ყველამ თავისებურად გააკეთოს." }
      ],
      quiz: [
        { q: { en: "Can you write `new Shape()` if Shape is abstract?", ka: "შეიძლება `new Shape()`, თუ Shape abstract-ია?" }, a: [{ en: "No", ka: "არა" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "Abstract classes exist only for inheritance.", ka: "abstract კლასი მხოლოდ მემკვიდრეობისთვის არსებობს." } },
        { q: { en: "An abstract method has…", ka: "abstract მეთოდს აქვს…" }, a: [{ en: "no body; children must implement it", ka: "ტანი არ აქვს; შვილებმა უნდა განახორციელონ" }, { en: "a default body", ka: "ნაგულისხმევი ტანი" }], c: 0, why: { en: "That's the difference from virtual.", ka: "ეს virtual-ისგან განსხვავებაა." } },
        { q: { en: "Override for a virtual method is…", ka: "virtual მეთოდის override არის…" }, a: [{ en: "optional", ka: "არჩევითი" }, { en: "mandatory", ka: "სავალდებულო" }], c: 0, why: { en: "Mandatory only for abstract.", ka: "სავალდებულო მხოლოდ abstract-ისთვისაა." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/abstract" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_abstract.php" }]
    },

    /* ---------------------------------------------------- 25 */
    {
      id: "interfaces",
      title: { en: "Interfaces", ka: "ინტერფეისები" },
      from: { en: "Lecture 11", ka: "ლექცია 11" },
      keywords: "interface contract implement I prefix multiple interfaces ITransit IFlying ISwimming",
      theory: {
        en: [
          "An **interface** is a **contract**: it says which methods must exist in a class, but not how they work. A class that takes the interface is **obliged** to implement all its methods.",
          "Interface vs abstract class:\n- implementation: an abstract class can have some; an interface describes only signatures\n- fields: an abstract class can have them; an interface can't\n- inheritance: only **one** abstract class, but **as many** interfaces as you want\n- meaning: abstract class = \"what and how\"; interface = only \"what\"",
          "Syntax is like inheritance: `class Transit : ITransit`. Several at once: `class Duck : IFlying, ISwimming`.",
          "An interface can be used as a **variable type**: `ITransit getTransits = new Transit();`. Through it you see only the interface's methods. Naming convention: interfaces start with **I** (`ITransit`, `IFlying`)."
        ],
        ka: [
          "**Interface** **კონტრაქტია**: განსაზღვრავს, რა მეთოდები უნდა არსებობდეს კლასში, მაგრამ არ ამბობს, როგორ უნდა მუშაობდეს. კლასი, რომელიც interface-ს იღებს, **ვალდებულია** მისი ყველა მეთოდი განახორციელოს.",
          "Interface და abstract class:\n- იმპლემენტაცია: abstract class-ს შეიძლება ჰქონდეს; interface მხოლოდ სიგნატურებს აღწერს\n- fields: abstract class-ს შეიძლება ჰქონდეს; interface-ს — არა\n- მემკვიდრეობა: მხოლოდ **ერთი** abstract class, მაგრამ interface **რამდენიც გინდა**\n- მნიშვნელობა: abstract class = „რა და როგორ“; interface = მხოლოდ „რა“",
          "სინტაქსი მემკვიდრეობის მსგავსია: `class Transit : ITransit`. რამდენიმე ერთდროულად: `class Duck : IFlying, ISwimming`.",
          "Interface შეიძლება **ცვლადის ტიპად** გამოვიყენოთ: `ITransit getTransits = new Transit();`. მისით მხოლოდ interface-ის მეთოდები ჩანს. სახელდების კონვენცია: interface-ის სახელი **I**-ით იწყება (`ITransit`, `IFlying`)."
        ]
      },
      code: {
        lang: "cs",
        src: `public interface IFlying
{
    void TakeOff();
    void Land();
}

public interface ISwimming
{
    void Dive();
    void Surface();
}

public class Duck : IFlying, ISwimming
{
    public void TakeOff() => Console.WriteLine("Duck takes off");
    public void Land() => Console.WriteLine("Duck lands");
    public void Dive() => Console.WriteLine("Duck dives");
    public void Surface() => Console.WriteLine("Duck surfaces");
}

public class Plane : IFlying
{
    public void TakeOff() => Console.WriteLine("Plane takes off");
    public void Land() => Console.WriteLine("Plane lands");
}

List<IFlying> flyers = new List<IFlying> { new Duck(), new Plane() };
foreach (IFlying f in flyers)
{
    f.TakeOff();   // each one in its own way
}

IFlying something = new Duck();
something.Land();
// something.Dive();   // ❌ IFlying doesn't know about Dive`
      },
      explain: [
        { l: "1-5", en: "A contract: anything that flies must be able to take off and land.", ka: "კონტრაქტი: ყველაფერს, რაც დაფრინავს, აფრენა და დაჯდომა უნდა შეეძლოს." },
        { l: "13", en: "A class can sign several contracts.", ka: "კლასს რამდენიმე კონტრაქტზე ხელის მოწერა შეუძლია." },
        { l: "15-18", en: "All four methods are required, or it won't compile.", ka: "ოთხივე მეთოდი სავალდებულოა, თორემ არ კომპილირდება." },
        { l: "27-31", en: "A list of the interface type holds very different classes: a duck and a plane.", ka: "interface ტიპის სია სრულიად განსხვავებულ კლასებს იტევს: იხვს და თვითმფრინავს." },
        { l: "33-35", en: "Through an IFlying variable you only see IFlying's methods.", ka: "IFlying ცვლადით მხოლოდ IFlying-ის მეთოდები ჩანს." }
      ],
      practice: [
        {
          task: { en: "Create `IPrintable` with `void Print();` and implement it in `Invoice`.", ka: "შექმენი `IPrintable` `void Print();`-ით და `Invoice`-ში განახორციელე." },
          solution: { lang: "cs", src: `interface IPrintable { void Print(); }
class Invoice : IPrintable
{
    public decimal Total;
    public void Print() => Console.WriteLine($"Invoice total: {Total}");
}` }
        },
        {
          task: { en: "Implement the class example `ITransit` with `GetAllTransits(List<Transit>)` and `GetByTransitType(List<Transit>)` in a `Transit` class.", ka: "განახორციელე კლასის მაგალითი `ITransit` `GetAllTransits(List<Transit>)`-ით და `GetByTransitType(List<Transit>)`-ით `Transit` კლასში." },
          solution: { lang: "cs", src: `internal interface ITransit
{
    void GetAllTransits(List<Transit> transits);
    void GetByTransitType(List<Transit> transits);
}
internal class Transit : ITransit
{
    public string Type;
    public string Departure;
    public void GetAllTransits(List<Transit> transits)
    {
        foreach (Transit t in transits) Console.WriteLine($"{t.Type} from {t.Departure}");
    }
    public void GetByTransitType(List<Transit> transits)
    {
        string type = Console.ReadLine();
        foreach (Transit t in transits)
            if (t.Type == type) Console.WriteLine(t.Departure);
    }
}
// ITransit getTransits = new Transit();` }
        },
        {
          task: { en: "Design `IDiscountable` with `decimal ApplyDiscount(decimal price)`. Implement `StudentDiscount` (−20%) and `BlackFriday` (−50%) and apply a list of them to a price of 100.", ka: "შექმენი `IDiscountable` `decimal ApplyDiscount(decimal price)`-ით. განახორციელე `StudentDiscount` (−20%) და `BlackFriday` (−50%) და მათი სია 100-ის ფასზე გამოიყენე." },
          solution: { lang: "cs", src: `interface IDiscountable { decimal ApplyDiscount(decimal price); }
class StudentDiscount : IDiscountable { public decimal ApplyDiscount(decimal p) => p * 0.8M; }
class BlackFriday : IDiscountable { public decimal ApplyDiscount(decimal p) => p * 0.5M; }

List<IDiscountable> discounts = new List<IDiscountable> { new StudentDiscount(), new BlackFriday() };
foreach (IDiscountable d in discounts)
    Console.WriteLine($"{d.GetType().Name}: {d.ApplyDiscount(100)}");` }
        }
      ],
      tips: [
        { t: "do", en: "Program against interfaces (`IFlying f`) so you can swap implementations easily.", ka: "interface-ების მიმართ წერე კოდი (`IFlying f`), რომ იმპლემენტაციები ადვილად შეცვალო." },
        { t: "dont", en: "Interface methods implemented in a class must be `public`.", ka: "კლასში განხორციელებული interface-ის მეთოდები `public` უნდა იყოს." },
        { t: "note", en: "ASP.NET uses interfaces everywhere for services (e.g. `IProductService`), together with dependency injection, like Angular services.", ka: "ASP.NET სერვისებისთვის interface-ებს ყველგან იყენებს (მაგ. `IProductService`), dependency injection-თან ერთად, Angular-ის სერვისებივით." }
      ],
      quiz: [
        { q: { en: "How many interfaces can one class implement?", ka: "რამდენი interface შეიძლება განახორციელოს ერთმა კლასმა?" }, a: ["1", { en: "as many as you want", ka: "რამდენიც გინდა" }, "2"], c: 1, why: { en: "Unlike base classes (only one).", ka: "base კლასებისგან განსხვავებით (მხოლოდ ერთი)." } },
        { q: { en: "Can an interface have fields?", ka: "შეიძლება interface-ს ველები ჰქონდეს?" }, a: [{ en: "No", ka: "არა" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "It only describes members.", ka: "მხოლოდ წევრებს აღწერს." } },
        { q: { en: "Naming convention for interfaces?", ka: "interface-ის სახელდების კონვენცია?" }, a: [{ en: "Start with I: IFlying", ka: "იწყება I-ით: IFlying" }, { en: "End with Interface", ka: "მთავრდება Interface-ით" }], c: 0, why: { en: "Standard C# style.", ka: "C#-ის სტანდარტული სტილი." } },
        { q: { en: "Interface = \"what\"; abstract class = …", ka: "Interface = „რა“; abstract class = …" }, a: [{ en: "\"what and how\"", ka: "„რა და როგორ“" }, { en: "\"nothing\"", ka: "„არაფერი“" }], c: 0, why: { en: "It can contain shared implementation.", ka: "საერთო იმპლემენტაციას შეიძლება შეიცავდეს." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_interface.php" }]
    },

    /* ---------------------------------------------------- 26 */
    {
      id: "oop-summary",
      title: { en: "The four pillars of OOP", ka: "OOP-ის ოთხი პრინციპი" },
      from: { en: "OOP summary (lectures 8–11)", ka: "OOP შეჯამება (ლექციები 8–11)" },
      keywords: "oop principles encapsulation inheritance polymorphism abstraction summary",
      theory: {
        en: [
          "**Encapsulation**: protect the object's internal data; only controlled access from outside through private fields and public methods. It protects the object from wrong values.",
          "**Inheritance**: a child class gets all the parent's fields and methods, so code isn't repeated; common logic is written once (`class Student : Person`).",
          "**Polymorphism**: the same method works differently in different classes, via `virtual/override` or `abstract/override` (`circle.describe()` vs `rectangle.describe()`).",
          "**Abstraction**: define a template: an abstract class or an interface says WHAT must be done; child classes decide HOW. Together: inheritance gives reusability, encapsulation safety, polymorphism flexibility, abstraction simplicity."
        ],
        ka: [
          "**Encapsulation** (ენკაფსულაცია): ობიექტის შიდა მონაცემების დაცვა; გარედან მხოლოდ კონტროლირებული წვდომა private fields-ით და public მეთოდებით. ამით ობიექტს მცდარი მნიშვნელობებისგან ვიცავთ.",
          "**Inheritance** (მემკვიდრეობა): შვილობილი კლასი მშობლის ყველა field-სა და მეთოდს იღებს, ამიტომ კოდი არ მეორდება; საერთო ლოგიკა ერთხელ იწერება (`class Student : Person`).",
          "**Polymorphism** (პოლიმორფიზმი): ერთი და იგივე მეთოდი სხვადასხვა კლასში განსხვავებულად მუშაობს, `virtual/override` ან `abstract/override` მექანიზმით (`circle.describe()` და `rectangle.describe()`).",
          "**Abstraction** (აბსტრაქცია): შაბლონის განსაზღვრა: abstract class ან interface ადგენს, რა უნდა გაკეთდეს; შვილი კლასები წყვეტენ, როგორ. ერთად: Inheritance გვაძლევს გამოყენებადობას, Encapsulation უსაფრთხოებას, Polymorphism მოქნილობას, Abstraction კი სიმარტივეს."
        ]
      },
      code: {
        lang: "cs",
        src: `// Abstraction: the contract
interface IShape { double Area(); }

// Abstraction + shared code
abstract class Shape : IShape
{
    private string _name;                        // Encapsulation
    public string Name => _name;
    protected Shape(string name) { _name = name; }

    public abstract double Area();               // must be implemented
    public virtual string Describe() => $"{Name}: {Area():F2}";
}

// Inheritance: Circle IS a Shape
class Circle : Shape
{
    public double Radius { get; }
    public Circle(double r) : base("Circle") { Radius = r; }
    public override double Area() => Math.PI * Radius * Radius;   // Polymorphism
}

class Square : Shape
{
    public double Side { get; }
    public Square(double s) : base("Square") { Side = s; }
    public override double Area() => Side * Side;                 // Polymorphism
    public override string Describe() => base.Describe() + " (all sides equal)";
}

List<IShape> shapes = new List<IShape> { new Circle(1), new Square(2) };
foreach (Shape s in shapes) Console.WriteLine(s.Describe());`
      },
      explain: [
        { l: "2", en: "Abstraction: an interface says only WHAT (Area).", ka: "Abstraction: interface მხოლოდ რა-ს ამბობს (Area)." },
        { l: "7-9", en: "Encapsulation: the name is private, readable through a property, set only by the constructor.", ka: "Encapsulation: სახელი private-ია, property-ით იკითხება და მხოლოდ კონსტრუქტორით ყენდება." },
        { l: "11-12", en: "An abstract method (must) and a virtual one (may override).", ka: "abstract მეთოდი (სავალდებულო) და virtual (შეიძლება override)." },
        { l: "16-21", en: "Inheritance with `: Shape` and `: base(\"Circle\")`.", ka: "მემკვიდრეობა `: Shape`-ით და `: base(\"Circle\")`-ით." },
        { l: "28", en: "`base.Describe()` reuses the parent's version and adds to it.", ka: "`base.Describe()` მშობლის ვერსიას იყენებს და ამატებს." },
        { l: "31-32", en: "Polymorphism: one loop, different results.", ka: "პოლიმორფიზმი: ერთი ციკლი, სხვადასხვა შედეგი." }
      ],
      practice: [
        {
          task: { en: "For each line, name the principle: (a) `private decimal _balance`, (b) `class Teacher : Person`, (c) `public override float fee()`, (d) `interface ITransit`.", ka: "თითოეულ ხაზზე დაასახელე პრინციპი: (ა) `private decimal _balance`, (ბ) `class Teacher : Person`, (გ) `public override float fee()`, (დ) `interface ITransit`." },
          note: { en: "(a) encapsulation, (b) inheritance, (c) polymorphism, (d) abstraction.", ka: "(ა) ენკაფსულაცია, (ბ) მემკვიდრეობა, (გ) პოლიმორფიზმი, (დ) აბსტრაქცია." }
        },
        {
          task: { en: "Add a `Triangle(double b, double h)` to the example above.", ka: "ზემოთ მოცემულ მაგალითს დაამატე `Triangle(double b, double h)`." },
          solution: { lang: "cs", src: `class Triangle : Shape
{
    public double B { get; }
    public double H { get; }
    public Triangle(double b, double h) : base("Triangle") { B = b; H = h; }
    public override double Area() => B * H / 2;
}` }
        },
        {
          task: { en: "Design (on paper or in code) a small library system using all four pillars: `LibraryItem` (abstract), `Book` and `Dvd`, an `IBorrowable` interface, and a private borrowed flag.", ka: "დააპროექტე (ქაღალდზე ან კოდში) პატარა ბიბლიოთეკის სისტემა ოთხივე პრინციპით: `LibraryItem` (abstract), `Book` და `Dvd`, `IBorrowable` interface და private „გატანილია“ ნიშანი." },
          solution: { lang: "cs", src: `interface IBorrowable { bool Borrow(); void Return(); }

abstract class LibraryItem : IBorrowable
{
    public string Title { get; }
    private bool _isBorrowed;
    protected LibraryItem(string title) { Title = title; }
    public abstract int LoanDays();
    public bool Borrow()
    {
        if (_isBorrowed) return false;
        _isBorrowed = true;
        return true;
    }
    public void Return() => _isBorrowed = false;
}

class Book : LibraryItem
{
    public Book(string t) : base(t) { }
    public override int LoanDays() => 21;
}
class Dvd : LibraryItem
{
    public Dvd(string t) : base(t) { }
    public override int LoanDays() => 7;
}` }
        }
      ],
      tips: [
        { t: "do", en: "When designing classes, ask: what's common (parent), what differs (override), what must be protected (private).", ka: "კლასების დაპროექტებისას იკითხე: რა არის საერთო (მშობელი), რა განსხვავდება (override), რა უნდა იყოს დაცული (private)." },
        { t: "dont", en: "Don't create deep inheritance chains (5 levels): they're hard to change.", ka: "ღრმა მემკვიდრეობის ჯაჭვებს (5 დონე) ნუ შექმნი: ძნელად იცვლება." },
        { t: "note", en: "These four principles are a classic interview question: be able to explain each with an example.", ka: "ეს ოთხი პრინციპი გასაუბრების კლასიკური კითხვაა: თითოეული მაგალითით უნდა ახსნა." }
      ],
      quiz: [
        { q: { en: "Which principle protects data with private fields?", ka: "რომელი პრინციპი იცავს მონაცემებს private ველებით?" }, a: ["Encapsulation", "Inheritance", "Polymorphism"], c: 0, why: { en: "Hide data, expose controlled methods.", ka: "მონაცემების დამალვა, კონტროლირებული მეთოდების გამოტანა." } },
        { q: { en: "`virtual` + `override` is…", ka: "`virtual` + `override` არის…" }, a: ["Polymorphism", "Abstraction", "Encapsulation"], c: 0, why: { en: "Same method, different behavior.", ka: "ერთი მეთოდი, სხვადასხვა ქცევა." } },
        { q: { en: "Which gives reusability?", ka: "რომელი გვაძლევს გამოყენებადობას?" }, a: ["Inheritance", "Abstraction"], c: 0, why: { en: "Common code is written once in the parent.", ka: "საერთო კოდი მშობელში ერთხელ იწერება." } },
        { q: { en: "abstract class / interface represents…", ka: "abstract class / interface წარმოადგენს…" }, a: ["Abstraction", "Encapsulation"], c: 0, why: { en: "They define what must be done.", ka: "ისინი განსაზღვრავენ, რა უნდა გაკეთდეს." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/oop" }]
    },

    /* ---------------------------------------------------- 27 */
    {
      id: "generic-collections",
      title: { en: "Generic collections: List, Dictionary", ka: "Generic კოლექციები: List, Dictionary" },
      from: { en: "Lecture 14", ka: "ლექცია 14" },
      keywords: "ArrayList non-generic generic List Dictionary TKey TValue type safety casting ContainsKey TryGetValue",
      theory: {
        en: [
          "**ArrayList** (non-generic) can store any type, because it treats everything as `object`: an int, a bool and a string in one list. Problem: **no type safety**. When reading, you must cast by hand, and a wrong type gives an error only at **runtime**.",
          "**Generic collections** take the type in angle brackets `<>`. The compiler checks the type at **compile time**, so errors show up before the program runs: `List<string> texts` accepts only strings; `texts.Add(5)` is a compile error.",
          "**Dictionary<TKey, TValue>** stores **key-value pairs**. You give two types: the key's and the value's. Keys must be **unique**. Read by key: `dict[1]`. Safe checks: `ContainsKey(k)`, `TryGetValue(k, out var v)`."
        ],
        ka: [
          "**ArrayList** (non-generic) ნებისმიერ ტიპს ინახავს, რადგან ყველაფერს `object`-ად აღიქვამს: ერთ სიაში int, bool და string ერთად. პრობლემა: **ტიპების უსაფრთხოება არ არის**. წაკითხვისას ტიპი ხელით უნდა გადავიყვანოთ (casting), და არასწორ ტიპზე შეცდომას მხოლოდ **runtime-ზე** მივიღებთ.",
          "**Generic კოლექციებში** ტიპს `<>` ფრჩხილებში ვუთითებთ. კომპილატორი ტიპს **compile time-ზე** ამოწმებს, ამიტომ შეცდომა კოდის გაშვებამდე გამოჩნდება: `List<string> texts` მხოლოდ string-ებს იღებს; `texts.Add(5)` კომპილაციის შეცდომაა.",
          "**Dictionary<TKey, TValue>** მონაცემებს **key-value წყვილებად** ინახავს. ორ ტიპს ვუთითებთ: key-ს და value-ს. Key **უნიკალური** უნდა იყოს. წაკითხვა key-ით: `dict[1]`. უსაფრთხო შემოწმება: `ContainsKey(k)`, `TryGetValue(k, out var v)`."
        ]
      },
      code: {
        lang: "cs",
        src: `using System.Collections;   // ArrayList

ArrayList list = new ArrayList();
list.Add(352);
list.Add(true);
list.Add("352");
int first = (int)list[0];     // manual cast
// int bad = (int)list[2];    // compiles, but crashes at runtime!

List<string> texts = new List<string>();
texts.Add("text1");           // ✅
// texts.Add(5);              // ❌ compile error: caught early

Dictionary<int, string> dict = new Dictionary<int, string>();
dict.Add(1, "test1");
dict.Add(2, "test2");
// dict.Add(1, "again");      // ❌ runtime error: key already exists
dict[3] = "test3";            // add or replace

Console.WriteLine(dict[2]);   // test2
if (dict.TryGetValue(5, out string value))
    Console.WriteLine(value);
else
    Console.WriteLine("No key 5");

foreach (KeyValuePair<int, string> pair in dict)
    Console.WriteLine($"{pair.Key} → {pair.Value}");`
      },
      explain: [
        { l: "3-6", en: "ArrayList accepts any mix of types.", ka: "ArrayList ტიპების ნებისმიერ ნაზავს იღებს." },
        { l: "7-8", en: "Reading needs a cast; a wrong cast crashes only when it runs.", ka: "წაკითხვას cast სჭირდება; არასწორი cast მხოლოდ გაშვებისას ჩავარდება." },
        { l: "10-12", en: "A generic list: wrong types are refused by the compiler.", ka: "generic სია: არასწორ ტიპებს კომპილატორი არ უშვებს." },
        { l: "14-18", en: "A dictionary from int keys to string values; keys are unique.", ka: "ლექსიკონი int key-ებიდან string მნიშვნელობებზე; key-ები უნიკალურია." },
        { l: "21-24", en: "TryGetValue avoids a crash for a missing key.", ka: "TryGetValue არარსებულ key-ზე ჩავარდნას აცილებს." },
        { l: "26-27", en: "Looping gives Key/Value pairs.", ka: "ციკლი Key/Value წყვილებს იძლევა." }
      ],
      practice: [
        {
          task: { en: "Create a phone book `Dictionary<string, string>` (name → phone) with 3 entries and print one by name.", ka: "შექმენი სატელეფონო წიგნი `Dictionary<string, string>` (სახელი → ნომერი) 3 ჩანაწერით და ერთი სახელით დაბეჭდე." },
          solution: { lang: "cs", src: `var phones = new Dictionary<string, string>
{
    ["Nino"] = "555111222",
    ["Saba"] = "599333444",
    ["Ana"] = "577555666"
};
Console.WriteLine(phones["Saba"]);` }
        },
        {
          task: { en: "Count how many times each word appears in a sentence with a Dictionary<string, int>.", ka: "Dictionary<string, int>-ით დათვალე, რამდენჯერ გვხვდება თითოეული სიტყვა წინადადებაში." },
          solution: { lang: "cs", src: `string text = "a b a c b a";
var counts = new Dictionary<string, int>();
foreach (string w in text.Split(' '))
{
    if (counts.ContainsKey(w)) counts[w]++;
    else counts[w] = 1;
}
foreach (var p in counts) Console.WriteLine($"{p.Key}: {p.Value}");
// a: 3, b: 2, c: 1` }
        },
        {
          task: { en: "Group students by city: `Dictionary<string, List<string>>`. Add 5 students and print each city with its students.", ka: "დააჯგუფე სტუდენტები ქალაქებით: `Dictionary<string, List<string>>`. დაამატე 5 სტუდენტი და დაბეჭდე თითოეული ქალაქი თავისი სტუდენტებით." },
          solution: { lang: "cs", src: `var byCity = new Dictionary<string, List<string>>();
void AddStudent(string name, string city)
{
    if (!byCity.ContainsKey(city)) byCity[city] = new List<string>();
    byCity[city].Add(name);
}
AddStudent("Nino", "Tbilisi");
AddStudent("Saba", "Batumi");
AddStudent("Ana", "Tbilisi");
foreach (var p in byCity)
    Console.WriteLine($"{p.Key}: {string.Join(", ", p.Value)}");` }
        }
      ],
      tips: [
        { t: "do", en: "Always use generic collections in new code (List<T>, Dictionary<K,V>).", ka: "ახალ კოდში ყოველთვის generic კოლექციები გამოიყენე (List<T>, Dictionary<K,V>)." },
        { t: "dont", en: "`dict[key]` for a missing key throws KeyNotFoundException: check first or use TryGetValue.", ka: "`dict[key]` არარსებულ key-ზე KeyNotFoundException-ს აგდებს: ჯერ შეამოწმე ან TryGetValue გამოიყენე." },
        { t: "note", en: "Dictionary lookups by key are very fast, even with millions of items.", ka: "Dictionary-ში key-ით ძებნა ძალიან სწრაფია, მილიონობით ელემენტზეც." }
      ],
      quiz: [
        { q: { en: "Main problem of ArrayList?", ka: "ArrayList-ის მთავარი პრობლემა?" }, a: [{ en: "No type safety; errors appear at runtime", ka: "ტიპების უსაფრთხოება არ არის; შეცდომები runtime-ზე ჩანს" }, { en: "It's too small", ka: "ზედმეტად პატარაა" }], c: 0, why: { en: "Everything is object.", ka: "ყველაფერი object-ია." } },
        { q: { en: "Can a Dictionary have two equal keys?", ka: "შეიძლება Dictionary-ს ორი ერთნაირი key ჰქონდეს?" }, a: [{ en: "No, keys are unique", ka: "არა, key-ები უნიკალურია" }, { en: "Yes", ka: "კი" }], c: 0, why: { en: "Add with an existing key throws.", ka: "არსებული key-ით Add შეცდომას აგდებს." } },
        { q: { en: "When does a generic List catch a wrong type?", ka: "როდის იჭერს generic List არასწორ ტიპს?" }, a: [{ en: "At compile time", ka: "compile time-ზე" }, { en: "At runtime", ka: "runtime-ზე" }], c: 0, why: { en: "Before the program even runs.", ka: "პროგრამის გაშვებამდეც კი." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/standard/collections/" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_dictionary.php" }]
    },

    /* ---------------------------------------------------- 28 */
    {
      id: "stack-queue",
      title: { en: "Stack and Queue", ka: "Stack და Queue" },
      from: { en: "Lecture 14", ka: "ლექცია 14" },
      keywords: "Stack LIFO Push Pop Peek Queue FIFO Enqueue Dequeue undo",
      theory: {
        en: [
          "**Stack<T>: LIFO** (Last In, First Out): the last element added is the first one out. Imagine a stack of plates: you take from the top.\n- `Push()`: adds an element\n- `Pop()`: takes the last element and removes it\n- `Peek()`: looks at the last element without removing it\nWith `foreach` the elements come out in **reverse** order (string4, string3, string2, string1).",
          "**Queue<T>: FIFO** (First In, First Out): the first element added is the first one out. Imagine a line in a shop.\n- `Enqueue()`: adds to the end of the queue\n- `Dequeue()`: takes the first element and removes it\n- `Peek()`: looks at the first element without removing it\nWith `foreach` the elements come out in the order they were added.",
          "Real uses: Stack for \"undo\", browser back button, checking brackets; Queue for print jobs, customer support tickets, tasks waiting to be processed."
        ],
        ka: [
          "**Stack<T>: LIFO** (Last In, First Out): ბოლოს დამატებული ელემენტი პირველი გამოდის. წარმოიდგინე თეფშების დასტა: ზემოდან იღებ.\n- `Push()`: ელემენტს ამატებს\n- `Pop()`: ბოლო ელემენტს იღებს და შლის\n- `Peek()`: ბოლო ელემენტს უყურებს, მაგრამ არ შლის\n`foreach`-ით გავლისას ელემენტები **უკუღმა** დაიბეჭდება (string4, string3, string2, string1).",
          "**Queue<T>: FIFO** (First In, First Out): პირველად დამატებული ელემენტი პირველი გამოდის. წარმოიდგინე რიგი მაღაზიაში.\n- `Enqueue()`: ელემენტს რიგის ბოლოში ამატებს\n- `Dequeue()`: პირველ ელემენტს იღებს და შლის\n- `Peek()`: პირველ ელემენტს უყურებს, მაგრამ არ შლის\n`foreach`-ით გავლისას ელემენტები დამატების თანმიმდევრობით დაიბეჭდება.",
          "რეალური გამოყენება: Stack „undo“-სთვის, ბრაუზერის „უკან“ ღილაკისთვის, ფრჩხილების შემოწმებისთვის; Queue ბეჭდვის რიგისთვის, მომხმარებელთა მხარდაჭერის თიკეტებისთვის, დასამუშავებელი დავალებებისთვის."
        ]
      },
      code: {
        lang: "cs",
        src: `Stack<string> stack = new Stack<string>();
stack.Push("string1");
stack.Push("string2");
stack.Push("string3");
stack.Push("string4");

Console.WriteLine(stack.Peek());  // string4 (stays)
Console.WriteLine(stack.Pop());   // string4 (removed)
foreach (string s in stack)
    Console.WriteLine(s);         // string3, string2, string1

Queue<string> queue = new Queue<string>();
queue.Enqueue("text1");
queue.Enqueue("text2");
queue.Enqueue("text3");
queue.Enqueue("text4");

Console.WriteLine(queue.Peek());    // text1 (stays)
Console.WriteLine(queue.Dequeue()); // text1 (removed)
foreach (string t in queue)
    Console.WriteLine(t);           // text2, text3, text4

Console.WriteLine($"Stack: {stack.Count}, Queue: {queue.Count}"); // 3, 3`
      },
      explain: [
        { l: "1-5", en: "Four plates on the stack; string4 is on top.", ka: "ოთხი თეფში დასტაზე; string4 ზემოდანაა." },
        { l: "7-8", en: "Peek looks; Pop takes and removes.", ka: "Peek უყურებს; Pop იღებს და შლის." },
        { l: "9-10", en: "foreach on a stack goes from top to bottom.", ka: "foreach დასტაზე ზემოდან ქვემოთ მიდის." },
        { l: "12-16", en: "Four people join the queue; text1 is first.", ka: "რიგში ოთხი ადამიანი დგება; text1 პირველია." },
        { l: "19", en: "Dequeue serves the first in line.", ka: "Dequeue რიგში პირველს ემსახურება." }
      ],
      practice: [
        {
          task: { en: "Reverse a word using a Stack<char>.", ka: "Stack<char>-ით სიტყვა შეაბრუნე." },
          solution: { lang: "cs", src: `Stack<char> st = new Stack<char>();
foreach (char c in "hello") st.Push(c);
string reversed = "";
while (st.Count > 0) reversed += st.Pop();
Console.WriteLine(reversed); // olleh` }
        },
        {
          task: { en: "Simulate a bank queue: enqueue 3 clients, then serve them one by one printing \"Serving …\".", ka: "ბანკის რიგის სიმულაცია: 3 კლიენტი რიგში ჩააყენე, შემდეგ სათითაოდ მოემსახურე და დაბეჭდე „Serving …“." },
          solution: { lang: "cs", src: `Queue<string> clients = new Queue<string>(new[] { "Nino", "Saba", "Ana" });
while (clients.Count > 0)
    Console.WriteLine($"Serving {clients.Dequeue()}");` }
        },
        {
          task: { en: "Check whether brackets are balanced in \"(a[b]{c})\" using a Stack.", ka: "Stack-ით შეამოწმე, დაბალანსებულია თუ არა ფრჩხილები „(a[b]{c})“-ში." },
          solution: { lang: "cs", src: `static bool IsBalanced(string s)
{
    var stack = new Stack<char>();
    foreach (char c in s)
    {
        if (c == '(' || c == '[' || c == '{') stack.Push(c);
        else if (c == ')' || c == ']' || c == '}')
        {
            if (stack.Count == 0) return false;
            char open = stack.Pop();
            if ((c == ')' && open != '(') || (c == ']' && open != '[') || (c == '}' && open != '{'))
                return false;
        }
    }
    return stack.Count == 0;
}
Console.WriteLine(IsBalanced("(a[b]{c})")); // True` }
        }
      ],
      tips: [
        { t: "do", en: "Check `Count > 0` before Pop/Dequeue.", ka: "Pop/Dequeue-მდე `Count > 0` შეამოწმე." },
        { t: "dont", en: "Pop or Dequeue on an empty collection throws InvalidOperationException.", ka: "ცარიელ კოლექციაზე Pop ან Dequeue InvalidOperationException-ს აგდებს." },
        { t: "note", en: "LIFO = plates; FIFO = a line at the shop.", ka: "LIFO = თეფშები; FIFO = რიგი მაღაზიაში." }
      ],
      quiz: [
        { q: { en: "Stack is…", ka: "Stack არის…" }, a: ["LIFO", "FIFO"], c: 0, why: { en: "Last In, First Out.", ka: "Last In, First Out." } },
        { q: { en: "Which method adds to a Queue?", ka: "რომელი მეთოდი ამატებს Queue-ში?" }, a: ["Push", "Enqueue", "Add"], c: 1, why: { en: "Enqueue/Dequeue for queues.", ka: "Queue-სთვის Enqueue/Dequeue." } },
        { q: { en: "Peek…", ka: "Peek…" }, a: [{ en: "looks without removing", ka: "უყურებს წაშლის გარეშე" }, { en: "removes", ka: "შლის" }], c: 0, why: { en: "Pop/Dequeue remove.", ka: "Pop/Dequeue შლის." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.stack-1" }]
    },

    /* ---------------------------------------------------- 29 */
    {
      id: "custom-generics",
      title: { en: "Custom generic classes", ka: "საკუთარი generic კლასები" },
      from: { en: "Lecture 14", ka: "ლექცია 14" },
      keywords: "generic class <T> type parameter Response<T> object generic method where constraint",
      theory: {
        en: [
          "We can create our **own** generic class. `T` is a **type parameter**: a placeholder that is replaced by a real type when the class is used: `class Response<T> { public T Result; }`.",
          "Using it: `Response<string> r = new Response<string>();` → `Result` is a string. `Response<List<User>>` → Result is a list of users. One class, safe for any type.",
          "Why `object` in the class example? `Result` was sometimes a `bool` (false), sometimes a `List<User>`. Since two different types had to be stored, `T` was set to `object`, because every type inherits from it. But `object` reduces type safety again, so when possible, use a concrete type (e.g. `Response<string>`).",
          "Methods can be generic too: `static T First<T>(List<T> list)`."
        ],
        ka: [
          "შეგვიძლია **საკუთარი** generic კლასი შევქმნათ. `T` **type parameter**-ია: ტიპის placeholder, რომელსაც კლასის გამოყენებისას რეალური ტიპი ენაცვლება: `class Response<T> { public T Result; }`.",
          "გამოყენება: `Response<string> r = new Response<string>();` → `Result` string-ია. `Response<List<User>>` → Result მომხმარებლების სიაა. ერთი კლასი, უსაფრთხო ნებისმიერი ტიპისთვის.",
          "რატომ `object` კლასის მაგალითში? `Result` ხან `bool` იყო (false), ხან `List<User>`. რადგან ორი სხვადასხვა ტიპი უნდა შეგვენახა, `T`-ს `object`-ად მივუთითეთ, რადგან ყველა ტიპი მისგან მემკვიდრეობს. მაგრამ `object` ისევ ამცირებს type safety-ს, ამიტომ თუ შესაძლებელია, უმჯობესია კონკრეტული ტიპი მივუთითოთ (მაგ. `Response<string>`).",
          "მეთოდებიც შეიძლება იყოს generic: `static T First<T>(List<T> list)`."
        ]
      },
      code: {
        lang: "cs",
        src: `internal class Response<T>
{
    public bool Success;
    public string Message;
    public T Result;

    public T PrintInfo()
    {
        return Result;
    }
}

class User { public string Name; }

Response<string> r1 = new Response<string> { Success = true, Result = "Saved!" };
Response<List<User>> r2 = new Response<List<User>>
{
    Success = true,
    Result = new List<User> { new User { Name = "Nino" } }
};
Response<object> r3 = new Response<object> { Success = false, Result = false };

Console.WriteLine(r1.Result.ToUpper());     // string methods work
Console.WriteLine(r2.Result.Count);         // list members work
Console.WriteLine(r3.PrintInfo());          // False

static T First<T>(List<T> list) => list[0];
Console.WriteLine(First(new List<int> { 7, 8 }));  // 7`
      },
      explain: [
        { l: "1", en: "`<T>`: the class works with a type chosen later.", ka: "`<T>`: კლასი მოგვიანებით არჩეულ ტიპთან მუშაობს." },
        { l: "5", en: "Result's type is whatever T becomes.", ka: "Result-ის ტიპი ისაა, რაც T გახდება." },
        { l: "15", en: "T = string: Result is a string.", ka: "T = string: Result string-ია." },
        { l: "16-20", en: "T = List<User>: Result is a list.", ka: "T = List<User>: Result სიაა." },
        { l: "21", en: "T = object: anything fits, but type safety is lost.", ka: "T = object: ყველაფერი ეტევა, მაგრამ type safety იკარგება." },
        { l: "27-28", en: "A generic method: T is inferred from the argument (int).", ka: "generic მეთოდი: T არგუმენტიდან დგინდება (int)." }
      ],
      practice: [
        {
          task: { en: "Create `Box<T>` with a `Value` property and use it with int and string.", ka: "შექმენი `Box<T>` `Value` property-ით და int-ითა და string-ით გამოიყენე." },
          solution: { lang: "cs", src: `class Box<T> { public T Value { get; set; } }
Box<int> a = new Box<int> { Value = 5 };
Box<string> b = new Box<string> { Value = "hi" };` }
        },
        {
          task: { en: "Write a generic `Pair<TFirst, TSecond>` and store a name and an age.", ka: "დაწერე generic `Pair<TFirst, TSecond>` და შეინახე სახელი და ასაკი." },
          solution: { lang: "cs", src: `class Pair<TFirst, TSecond>
{
    public TFirst First { get; set; }
    public TSecond Second { get; set; }
}
var p = new Pair<string, int> { First = "Nino", Second = 20 };` }
        },
        {
          task: { en: "Write a generic `Repository<T>` with a private List<T>, `Add`, `GetAll` and `Find(Predicate<T>)`; use it for products.", ka: "დაწერე generic `Repository<T>` private List<T>-ით, `Add`, `GetAll` და `Find(Predicate<T>)` მეთოდებით; პროდუქტებისთვის გამოიყენე." },
          solution: { lang: "cs", src: `class Repository<T>
{
    private List<T> _items = new List<T>();
    public void Add(T item) => _items.Add(item);
    public List<T> GetAll() => _items;
    public T Find(Predicate<T> match) => _items.Find(match);
}

var repo = new Repository<Product>();
repo.Add(new Product { Name = "Milk", Price = 3 });
Product milk = repo.Find(p => p.Name == "Milk");` },
          note: { en: "This pattern is common in real back-ends (Entity Framework repositories).", ka: "ეს პატერნი რეალურ back-end-ებში ხშირია (Entity Framework repository-ები)." }
        }
      ],
      tips: [
        { t: "do", en: "Prefer a specific type over `object` whenever you can.", ka: "როცა შეგიძლია, `object`-ს კონკრეტული ტიპი ამჯობინე." },
        { t: "dont", en: "Don't make a class generic if it only ever uses one type.", ka: "კლასს generic ნუ გახდი, თუ მხოლოდ ერთ ტიპს იყენებს." },
        { t: "note", en: "`List<T>` and `Dictionary<K,V>` are themselves generic classes written this way.", ka: "`List<T>` და `Dictionary<K,V>` თავადაც ასე დაწერილი generic კლასებია." }
      ],
      quiz: [
        { q: { en: "What is `T` in `class Box<T>`?", ka: "რა არის `T` `class Box<T>`-ში?" }, a: [{ en: "A type parameter (placeholder)", ka: "ტიპის პარამეტრი (placeholder)" }, { en: "A variable", ka: "ცვლადი" }, { en: "Text", ka: "ტექსტი" }], c: 0, why: { en: "Replaced by a real type when used.", ka: "გამოყენებისას რეალური ტიპით იცვლება." } },
        { q: { en: "Why avoid `Response<object>` when possible?", ka: "რატომ ვერიდებით შესაძლებლობისას `Response<object>`-ს?" }, a: [{ en: "It reduces type safety", ka: "type safety-ს ამცირებს" }, { en: "It's not allowed", ka: "დაუშვებელია" }], c: 0, why: { en: "You're back to casting.", ka: "ისევ casting-ს უბრუნდები." } },
        { q: { en: "Can methods be generic?", ka: "შეიძლება მეთოდი generic იყოს?" }, a: [{ en: "Yes: `T First<T>(List<T> l)`", ka: "კი: `T First<T>(List<T> l)`" }, { en: "No", ka: "არა" }], c: 0, why: { en: "Both classes and methods.", ka: "კლასებიც და მეთოდებიც." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/generics" }]
    },

    /* ---------------------------------------------------- 30 */
    {
      id: "exceptions",
      title: { en: "Exception handling", ka: "Exception-ების დამუშავება" },
      from: { en: "Lecture 15", ka: "ლექცია 15" },
      keywords: "exception try catch finally throw custom exception base message runtime error",
      theory: {
        en: [
          "An **exception** is an error that happens while the program runs (runtime). If we don't handle it, the program stops unexpectedly. Examples: wrong input format, searching for something that doesn't exist, dividing by zero.",
          "**try / catch**: write the risky code in `try`. If an error happens, the program jumps to `catch`, where we handle it, so the program doesn't stop. `ex.Message` gives the error text. `finally` runs in both cases.",
          "`catch (ExeptionMessage ex)` catches **only that type**; other errors would still stop the program. To catch everything, use the base type `Exception`. Put specific catches first, `Exception` last.",
          "**throw** throws an exception by hand: when a method finds a problem it can't solve itself, it throws and leaves the handling to the caller: `throw new ExeptionMessage($\"User with the id {id} doesn't exist!\");`. A **custom exception** is a class that inherits from `Exception` and passes the text to the parent with `: base(message)`."
        ],
        ka: [
          "**Exception** შეცდომაა, რომელიც პროგრამის მუშაობისას (runtime) ჩნდება. თუ მას არ დავამუშავებთ, პროგრამა მოულოდნელად გაჩერდება. მაგალითები: არასწორი ფორმატის შეყვანა, არარსებული ელემენტის მოძებნა, ნულზე გაყოფა.",
          "**try / catch**: try ბლოკში ვწერთ კოდს, რომელმაც შეიძლება შეცდომა გამოიწვიოს. თუ შეცდომა მოხდა, პროგრამა catch ბლოკში გადადის და იქ ვამუშავებთ, ამიტომ პროგრამა აღარ ჩერდება. `ex.Message` შეცდომის ტექსტს გვაძლევს. `finally` ორივე შემთხვევაში სრულდება.",
          "`catch (ExeptionMessage ex)` იჭერს **მხოლოდ ამ ტიპის** exception-ს; სხვა ტიპის შეცდომა ისევ გააჩერებს პროგრამას. ყველაფრის დასაჭერად საბაზო ტიპს `Exception` ვიყენებთ. კონკრეტული catch-ები პირველი, `Exception` ბოლოს.",
          "**throw** exception-ს ხელით აგდებს: როცა მეთოდი ხვდება პრობლემას, რომლის გადაჭრაც თვითონ არ შეუძლია, exception-ს აგდებს და დამუშავებას გამომძახებელს უტოვებს: `throw new ExeptionMessage($\"User with the id {id} doesn't exist!\");`. **Custom exception** კლასია, რომელიც `Exception`-ს მემკვიდრეობს და ტექსტს მშობელს `: base(message)`-ით გადასცემს."
        ]
      },
      code: {
        lang: "cs",
        src: `internal class ExeptionMessage : Exception
{
    public ExeptionMessage(string message) : base(message) { }
}

class User { public int Id; public string Name; }

static User GetUserById(List<User> users, int id)
{
    foreach (User u in users)
        if (u.Id == id) return u;
    throw new ExeptionMessage($"User with the id {id} doesn't exist!");
}

List<User> users = new List<User> { new User { Id = 1, Name = "Nino" } };

try
{
    int id = int.Parse(Console.ReadLine());
    User found = GetUserById(users, id);
    Console.WriteLine(found.Name);
}
catch (ExeptionMessage ex)
{
    Console.WriteLine(ex.Message);        // our own error
}
catch (FormatException)
{
    Console.WriteLine("Please type a number");
}
catch (Exception ex)
{
    Console.WriteLine("Unexpected: " + ex.Message);
}
finally
{
    Console.WriteLine("Search finished");
}`
      },
      explain: [
        { l: "1-4", en: "A custom exception: inherits Exception, passes the message to `base`.", ka: "custom exception: Exception-ს მემკვიდრეობს და შეტყობინებას `base`-ს გადასცემს." },
        { l: "8-13", en: "If no user matches, the method throws instead of returning.", ka: "თუ მომხმარებელი არ მოიძებნა, მეთოდი დაბრუნების ნაცვლად exception-ს აგდებს." },
        { l: "17-22", en: "Risky code: parsing input and searching.", ka: "სარისკო კოდი: შეყვანის გარდაქმნა და ძებნა." },
        { l: "23-26", en: "Catches only our own exception type.", ka: "იჭერს მხოლოდ ჩვენი exception-ის ტიპს." },
        { l: "27-30", en: "int.Parse with letters throws FormatException.", ka: "int.Parse ასოებით FormatException-ს აგდებს." },
        { l: "31-38", en: "Anything else is caught last; finally always runs.", ka: "დანარჩენი ბოლოს იჭერება; finally ყოველთვის სრულდება." }
      ],
      practice: [
        {
          task: { en: "Divide two numbers from the user; catch DivideByZeroException and FormatException.", ka: "გაყავი მომხმარებლის ორი რიცხვი; დაიჭირე DivideByZeroException და FormatException." },
          solution: { lang: "cs", src: `try
{
    int a = int.Parse(Console.ReadLine());
    int b = int.Parse(Console.ReadLine());
    Console.WriteLine(a / b);
}
catch (DivideByZeroException) { Console.WriteLine("Can't divide by zero"); }
catch (FormatException) { Console.WriteLine("Numbers only"); }` }
        },
        {
          task: { en: "Create `InsufficientFundsException` and throw it from `Withdraw` when the amount is too big.", ka: "შექმენი `InsufficientFundsException` და `Withdraw`-იდან ესროლე, როცა თანხა ზედმეტად დიდია." },
          solution: { lang: "cs", src: `class InsufficientFundsException : Exception
{
    public InsufficientFundsException(string msg) : base(msg) { }
}
public void Withdraw(decimal amount)
{
    if (amount > _balance)
        throw new InsufficientFundsException($"Balance is only {_balance}");
    _balance -= amount;
}` }
        },
        {
          task: { en: "Wrap the bank menu so any exception prints a red message and the menu keeps running (the loop doesn't stop).", ka: "საბანკო მენიუ ისე შეფუთე, რომ ნებისმიერმა exception-მა წითელი შეტყობინება დაბეჭდოს და მენიუ გაგრძელდეს (ციკლი არ გაჩერდეს)." },
          solution: { lang: "cs", src: `bool run = true;
while (run)
{
    try
    {
        // menu + switch here
    }
    catch (Exception ex)
    {
        Console.ForegroundColor = ConsoleColor.Red;
        Console.WriteLine(ex.Message);
        Console.ResetColor();
    }
}` },
          note: { en: "The try is INSIDE the loop, so after the catch the next round starts.", ka: "try ციკლის შიგნითაა, ამიტომ catch-ის შემდეგ შემდეგი ბრუნი იწყება." }
        }
      ],
      tips: [
        { t: "do", en: "Catch specific exceptions first, `Exception` last.", ka: "ჯერ კონკრეტული exception-ები დაიჭირე, `Exception` ბოლოს." },
        { t: "dont", en: "An empty `catch { }` hides bugs: at least log the message.", ka: "ცარიელი `catch { }` შეცდომებს მალავს: მინიმუმ შეტყობინება დაბეჭდე." },
        { t: "note", en: "After `throw`, the method stops immediately and control goes to the nearest matching catch.", ka: "`throw`-ის შემდეგ მეთოდის შესრულება წყდება და კონტროლი უახლოეს შესაბამის catch-ს გადაეცემა." }
      ],
      quiz: [
        { q: { en: "What happens to an unhandled exception?", ka: "რა ემართება დაუმუშავებელ exception-ს?" }, a: [{ en: "The program stops", ka: "პროგრამა ჩერდება" }, { en: "It's ignored", ka: "იგნორირდება" }], c: 0, why: { en: "That's why we use try/catch.", ka: "ამიტომ ვიყენებთ try/catch-ს." } },
        { q: { en: "Which block always runs?", ka: "რომელი ბლოკი სრულდება ყოველთვის?" }, a: ["try", "catch", "finally"], c: 2, why: { en: "finally runs with or without errors.", ka: "finally სრულდება შეცდომით თუ მის გარეშე." } },
        { q: { en: "A custom exception class should inherit from…", ka: "custom exception კლასმა მემკვიდრეობა უნდა მიიღოს…" }, a: ["Exception", "object only", "Console"], c: 0, why: { en: "And pass the message with : base(message).", ka: "და შეტყობინება : base(message)-ით გადასცეს." } },
        { q: { en: "What does `throw` do?", ka: "რას აკეთებს `throw`?" }, a: [{ en: "Throws an exception, leaving handling to the caller", ka: "exception-ს აგდებს და დამუშავებას გამომძახებელს უტოვებს" }, { en: "Catches an exception", ka: "exception-ს იჭერს" }], c: 0, why: { en: "catch handles it.", ka: "catch ამუშავებს." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/" }, { t: "W3Schools", u: "https://www.w3schools.com/cs/cs_exceptions.php" }]
    },

    /* ---------------------------------------------------- 31 */
    {
      id: "tryparse",
      title: { en: "TryParse and out", ka: "TryParse და out" },
      from: { en: "Lecture 15", ka: "ლექცია 15" },
      keywords: "TryParse out parameter discard out _ int.Parse FormatException validation input",
      theory: {
        en: [
          "`int.Parse(\"abc\")` throws a `FormatException`. `int.TryParse` is the safe version: it **doesn't throw**. It returns `true` if the conversion worked and `false` if not.",
          "The converted number comes back through an **out parameter**: `int.TryParse(input, out int id)`. `out` means the method **writes** into that variable. If it fails, `id` becomes 0.",
          "If you only want to check and don't need the number, use a **discard** `_`: `int.TryParse(input, out _)`.",
          "A pattern from class: read the id; if it's not a number, `throw` an exception (or show a message); then search; if nothing's found, throw again; `Main` catches it and the menu continues."
        ],
        ka: [
          "`int.Parse(\"abc\")` `FormatException`-ს აგდებს. `int.TryParse` უსაფრთხო ვერსიაა: exception-ს **არ აგდებს**. აბრუნებს `true`-ს, თუ გარდაქმნა გამოვიდა, და `false`-ს, თუ არა.",
          "გარდაქმნილი რიცხვი **out პარამეტრით** ბრუნდება: `int.TryParse(input, out int id)`. `out` ნიშნავს, რომ მეთოდი ამ ცვლადში **წერს**. წარუმატებლობისას `id` 0 ხდება.",
          "თუ მხოლოდ შემოწმება გინდა და რიცხვი არ გჭირდება, **discard** `_` გამოიყენე: `int.TryParse(input, out _)`.",
          "პატერნი კლასიდან: id-ის წაკითხვა; თუ რიცხვი არ არის, `throw` (ან შეტყობინება); შემდეგ ძებნა; თუ ვერ მოიძებნა, ისევ throw; `Main` იჭერს და მენიუ გრძელდება."
        ]
      },
      code: {
        lang: "cs",
        src: `Console.Write("Enter user id: ");
string input = Console.ReadLine();

if (int.TryParse(input, out int id))
{
    Console.WriteLine($"Searching for user {id}...");
}
else
{
    Console.WriteLine("Id must be a number!");
}

// only checking, value not needed
bool isNumber = int.TryParse("42", out _);

// keep asking until the input is valid
int age;
while (!int.TryParse(Console.ReadLine(), out age) || age < 0)
{
    Console.WriteLine("Please enter a valid age:");
}
Console.WriteLine($"Age: {age}");

// our own method with an out parameter
static bool TryDivide(int a, int b, out int result)
{
    result = 0;
    if (b == 0) return false;
    result = a / b;
    return true;
}`
      },
      explain: [
        { l: "4", en: "TryParse returns bool and puts the number into `id`.", ka: "TryParse bool-ს აბრუნებს და რიცხვს `id`-ში წერს." },
        { l: "14", en: "`out _` discards the number: we only want true/false.", ka: "`out _` რიცხვს უგულებელყოფს: მხოლოდ true/false გვინდა." },
        { l: "18-21", en: "Repeat until it's a number AND not negative.", ka: "მეორდება, სანამ რიცხვი არ იქნება და არაუარყოფითი." },
        { l: "25-31", en: "An `out` parameter must be assigned before the method returns.", ka: "`out` პარამეტრს მეთოდის დაბრუნებამდე მნიშვნელობა უნდა მიენიჭოს." }
      ],
      practice: [
        {
          task: { en: "Read a price as decimal with `decimal.TryParse`; print an error if invalid.", ka: "წაიკითხე ფასი decimal-ად `decimal.TryParse`-ით; არასწორზე შეცდომა დაბეჭდე." },
          solution: { lang: "cs", src: `if (decimal.TryParse(Console.ReadLine(), out decimal price))
    Console.WriteLine($"Price: {price}");
else
    Console.WriteLine("Invalid price");` }
        },
        {
          task: { en: "Write `ReadInt(string prompt)` that keeps asking until a valid integer is typed and returns it.", ka: "დაწერე `ReadInt(string prompt)`, რომელიც მანამდე კითხულობს, სანამ სწორ მთელ რიცხვს არ შეიყვანენ, და აბრუნებს მას." },
          solution: { lang: "cs", src: `static int ReadInt(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        if (int.TryParse(Console.ReadLine(), out int n)) return n;
        Console.WriteLine("Not a number, try again.");
    }
}` }
        },
        {
          task: { en: "In the users menu, read an id: if it's not a number, throw `ExeptionMessage(\"Id must be a number\")`; if no user has it, throw \"User not found\". Catch both in the menu loop.", ka: "მომხმარებლების მენიუში წაიკითხე id: თუ რიცხვი არ არის, ესროლე `ExeptionMessage(\"Id must be a number\")`; თუ ასეთი მომხმარებელი არ არის — „User not found“. ორივე მენიუს ციკლში დაიჭირე." },
          solution: { lang: "cs", src: `static User FindUser(List<User> users)
{
    if (!int.TryParse(Console.ReadLine(), out int id))
        throw new ExeptionMessage("Id must be a number");
    User found = users.Find(u => u.Id == id);
    if (found == null)
        throw new ExeptionMessage($"User with the id {id} doesn't exist!");
    return found;
}

while (true)
{
    try { Console.WriteLine(FindUser(users).Name); }
    catch (ExeptionMessage ex) { Console.WriteLine(ex.Message); }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Use TryParse for anything the user types: never trust input.", ka: "TryParse გამოიყენე ყველაფრისთვის, რასაც მომხმარებელი წერს: შეყვანას არასდროს ენდო." },
        { t: "dont", en: "Ignoring TryParse's return value: `int.TryParse(s, out int n);` then using n (it's 0 on failure).", ka: "TryParse-ის შედეგის იგნორირება: `int.TryParse(s, out int n);` და შემდეგ n-ის გამოყენება (წარუმატებლობისას 0-ია)." },
        { t: "note", en: "Every number type has it: double.TryParse, decimal.TryParse, DateTime.TryParse…", ka: "ყველა რიცხვით ტიპს აქვს: double.TryParse, decimal.TryParse, DateTime.TryParse…" }
      ],
      quiz: [
        { q: { en: "What does `int.TryParse(\"abc\", out int n)` return?", ka: "რას აბრუნებს `int.TryParse(\"abc\", out int n)`?" }, a: ["false", { en: "an exception", ka: "exception-ს" }, "0"], c: 0, why: { en: "It never throws; n becomes 0.", ka: "არასდროს აგდებს; n ხდება 0." } },
        { q: { en: "What does `out` mean?", ka: "რას ნიშნავს `out`?" }, a: [{ en: "The method writes a value into that variable", ka: "მეთოდი ამ ცვლადში მნიშვნელობას წერს" }, { en: "The variable is deleted", ka: "ცვლადი იშლება" }], c: 0, why: { en: "An extra output from a method.", ka: "მეთოდის დამატებითი გამოსავალი." } },
        { q: { en: "`out _` is…", ka: "`out _` არის…" }, a: [{ en: "a discard: the value isn't needed", ka: "discard: მნიშვნელობა არ გვჭირდება" }, { en: "an error", ka: "შეცდომა" }], c: 0, why: { en: "Only the bool matters.", ka: "მხოლოდ bool გვაინტერესებს." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/api/system.int32.tryparse" }]
    },

    /* ---------------------------------------------------- 32 */
    {
      id: "delegates",
      title: { en: "Delegates, lambdas, Func, Action, Predicate", ka: "Delegate, lambda, Func, Action, Predicate" },
      from: { en: "Lecture 16", ka: "ლექცია 16" },
      keywords: "delegate lambda => Func Action Predicate anonymous function callback",
      theory: {
        en: [
          "A **delegate** is a variable that stores a **method** (a reference to a function). It lets you pass behavior around, like callbacks in JavaScript.",
          "A **lambda** `=>` is a short anonymous function: `a => a * a`. Left of the arrow: parameters; right: what it returns.",
          "Three built-in delegate types:\n- `Func<…, TResult>`: takes parameters and **returns** a value; the **last** type is the return type. `Func<int, int> Sqrt = a => a * a;`, `Func<int, int, int> Compare = (a, b) => int.Max(a, b);`\n- `Action<…>`: takes parameters, returns **nothing** (void). `Action Greet = () => Console.WriteLine(\"Hi\");`, `Action<string, int> RepeatS`\n- `Predicate<T>`: takes one value, returns **bool**. `Predicate<int> Even = n => n % 2 == 0;`. `Predicate<int>` is the same as `Func<int, bool>`.",
          "We use these everywhere: `List.Find(Predicate)`, `List.ForEach(Action)` and all of LINQ (`Where(Func<T,bool>)`)."
        ],
        ka: [
          "**Delegate** ცვლადია, რომელიც **მეთოდს** ინახავს (ფუნქციაზე მიმართვას). საშუალებას გაძლევს ქცევა გადასცე, JavaScript-ის callback-ების მსგავსად.",
          "**Lambda** `=>` მოკლე უსახელო ფუნქციაა: `a => a * a`. ისრის მარცხნივ პარამეტრებია; მარჯვნივ — რასაც აბრუნებს.",
          "სამი ჩაშენებული delegate ტიპი:\n- `Func<…, TResult>`: იღებს პარამეტრებს და **აბრუნებს** მნიშვნელობას; **ბოლო** ტიპი დაბრუნების ტიპია. `Func<int, int> Sqrt = a => a * a;`, `Func<int, int, int> Compare = (a, b) => int.Max(a, b);`\n- `Action<…>`: იღებს პარამეტრებს, **არაფერს** აბრუნებს (void). `Action Greet = () => Console.WriteLine(\"Hi\");`, `Action<string, int> RepeatS`\n- `Predicate<T>`: იღებს ერთ მნიშვნელობას, აბრუნებს **bool**-ს. `Predicate<int> Even = n => n % 2 == 0;`. `Predicate<int>` იგივეა, რაც `Func<int, bool>`.",
          "ამათ ყველგან ვიყენებთ: `List.Find(Predicate)`, `List.ForEach(Action)` და მთელი LINQ (`Where(Func<T,bool>)`)."
        ]
      },
      code: {
        lang: "cs",
        src: `Func<int, int> Sqrt = a => a * a;
Func<int, int, int> Compare = (a, b) => int.Max(a, b);
Console.WriteLine(Sqrt(5));         // 25
Console.WriteLine(Compare(3, 9));   // 9

Action Greet = () => Console.WriteLine("Hello!");
Action<string, int> RepeatS = (text, times) =>
{
    for (int i = 0; i < times; i++) Console.WriteLine(text);
};
Greet();
RepeatS("C#", 3);

Predicate<int> Even = n => n % 2 == 0;
Func<int, bool> EvenToo = n => n % 2 == 0;   // same thing
Console.WriteLine(Even(4));         // True

// combined: filter, transform, print
List<int> nums = new List<int> { 3, 9, 12, 5, 20 };
Predicate<int> AboveEight = n => n > 8;
Func<int, int> DoubleIt = n => n * 2;
Action<int> Print = n => Console.WriteLine(n);

foreach (int n in nums.FindAll(AboveEight))
    Print(DoubleIt(n));             // 18, 24, 40`
      },
      explain: [
        { l: "1-2", en: "Func: the last type is the result (int).", ka: "Func: ბოლო ტიპი შედეგია (int)." },
        { l: "6-10", en: "Action: no result; a multi-line lambda uses `{ }`.", ka: "Action: შედეგის გარეშე; მრავალხაზიანი lambda `{ }`-ს იყენებს." },
        { l: "14-15", en: "Predicate<int> and Func<int, bool> are equivalent.", ka: "Predicate<int> და Func<int, bool> ეკვივალენტურია." },
        { l: "19-25", en: "Three small functions combined: keep >8, double, print.", ka: "სამი პატარა ფუნქცია ერთად: >8-ის დატოვება, გაორმაგება, ბეჭდვა." }
      ],
      practice: [
        {
          task: { en: "Write `Func<double, double> ToFahrenheit` and convert 25°C.", ka: "დაწერე `Func<double, double> ToFahrenheit` და 25°C გადაიყვანე." },
          solution: { lang: "cs", src: `Func<double, double> ToFahrenheit = c => c * 9 / 5 + 32;
Console.WriteLine(ToFahrenheit(25)); // 77` }
        },
        {
          task: { en: "Use `list.Find` with a lambda to find the first name longer than 4 letters.", ka: "`list.Find` lambda-თი გამოიყენე, რომ იპოვო პირველი 4 ასოზე გრძელი სახელი." },
          solution: { lang: "cs", src: `List<string> names = new List<string> { "Ana", "Nino", "Giorgi", "Luka" };
string longName = names.Find(n => n.Length > 4); // Giorgi` }
        },
        {
          task: { en: "Write `ApplyToAll(List<int> list, Func<int, int> f)` returning a new list, and call it with three different lambdas.", ka: "დაწერე `ApplyToAll(List<int> list, Func<int, int> f)`, რომელიც ახალ სიას აბრუნებს, და სამი სხვადასხვა lambda-თი გამოიძახე." },
          solution: { lang: "cs", src: `static List<int> ApplyToAll(List<int> list, Func<int, int> f)
{
    List<int> result = new List<int>();
    foreach (int x in list) result.Add(f(x));
    return result;
}
var nums = new List<int> { 1, 2, 3 };
ApplyToAll(nums, x => x * 10);   // 10, 20, 30
ApplyToAll(nums, x => x * x);    // 1, 4, 9
ApplyToAll(nums, x => -x);       // -1, -2, -3` },
          note: { en: "That's exactly what LINQ's `Select` does.", ka: "ზუსტად ამას აკეთებს LINQ-ის `Select`." }
        }
      ],
      tips: [
        { t: "do", en: "Remember: Func returns, Action doesn't, Predicate returns bool.", ka: "დაიმახსოვრე: Func აბრუნებს, Action არა, Predicate bool-ს აბრუნებს." },
        { t: "dont", en: "In `Func<int, string>` the input is int and the output is string, not the other way round.", ka: "`Func<int, string>`-ში შესავალი int-ია, გამოსავალი string, და არა პირიქით." },
        { t: "note", en: "C# lambdas look just like JavaScript arrow functions.", ka: "C#-ის lambda ზუსტად JavaScript-ის arrow ფუნქციას ჰგავს." }
      ],
      quiz: [
        { q: { en: "In `Func<int, int, string>`, the return type is…", ka: "`Func<int, int, string>`-ში დაბრუნების ტიპია…" }, a: ["string", "int", "void"], c: 0, why: { en: "The last type argument.", ka: "ბოლო ტიპის არგუმენტი." } },
        { q: { en: "Which one returns nothing?", ka: "რომელი არაფერს აბრუნებს?" }, a: ["Action", "Func", "Predicate"], c: 0, why: { en: "Action = void.", ka: "Action = void." } },
        { q: { en: "`Predicate<int>` equals…", ka: "`Predicate<int>` უდრის…" }, a: ["Func<int, bool>", "Action<int>", "Func<bool, int>"], c: 0, why: { en: "One input, bool output.", ka: "ერთი შესავალი, bool გამოსავალი." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions" }]
    },

    /* ---------------------------------------------------- 33 */
    {
      id: "linq-basics",
      title: { en: "LINQ: Where, OrderBy, Select", ka: "LINQ: Where, OrderBy, Select" },
      from: { en: "Lecture 17", ka: "ლექცია 17" },
      keywords: "LINQ Where OrderBy OrderByDescending Select ToList anonymous type var filter sort project",
      theory: {
        en: [
          "**LINQ** (Language Integrated Query) lets you filter, sort and transform collections in one readable line, with lambdas. Add `using System.Linq;` (included by default in new projects).",
          "- `Where(b => b.Rating > 4.5)`: **filter**: keep only matching items; combine conditions with `&&` / `||`\n- `OrderBy(b => b.Pages)` / `OrderByDescending(...)`: **sort**\n- `Select(b => b.Title)`: **transform** each item (projection): the result is a list of titles",
          "LINQ returns a \"query\", not a list. Call `.ToList()` to get a real `List<T>`. The query actually runs at that moment (**deferred execution**).",
          "`Select` can create an **anonymous type**: `new { b.Title, b.Rating, Label = b.Year < 1950 ? \"Classic\" : \"Modern\" }`. It has no class name, so the variable is declared with `var`."
        ],
        ka: [
          "**LINQ** (Language Integrated Query) კოლექციების ფილტრაციის, დალაგებისა და გარდაქმნის საშუალებას იძლევა ერთი წაკითხვადი ხაზით, lambda-ებით. დაამატე `using System.Linq;` (ახალ პროექტებში ნაგულისხმევად არის).",
          "- `Where(b => b.Rating > 4.5)`: **ფილტრი**: მხოლოდ შესაბამისები რჩება; პირობები `&&` / `||`-ით ერთიანდება\n- `OrderBy(b => b.Pages)` / `OrderByDescending(...)`: **დალაგება**\n- `Select(b => b.Title)`: თითოეული ელემენტის **გარდაქმნა** (projection): შედეგი სათაურების სიაა",
          "LINQ „მოთხოვნას“ აბრუნებს და არა სიას. ნამდვილი `List<T>`-სთვის `.ToList()` გამოიძახე. მოთხოვნა რეალურად სწორედ მაშინ სრულდება (**deferred execution**).",
          "`Select`-ს **anonymous type**-ის შექმნა შეუძლია: `new { b.Title, b.Rating, Label = b.Year < 1950 ? \"Classic\" : \"Modern\" }`. მას კლასის სახელი არ აქვს, ამიტომ ცვლადი `var`-ით ცხადდება."
        ]
      },
      code: {
        lang: "cs",
        src: `class Book
{
    public string Title { get; set; }
    public string Language { get; set; }
    public int Year { get; set; }
    public int Pages { get; set; }
    public double Rating { get; set; }
}

List<Book> books = new List<Book>
{
    new Book { Title = "Vepkhistkaosani", Language = "Georgian", Year = 1200, Pages = 300, Rating = 4.9 },
    new Book { Title = "Data Tutashkhia", Language = "Georgian", Year = 1975, Pages = 700, Rating = 4.8 },
    new Book { Title = "Crime and Punishment", Language = "Russian", Year = 1866, Pages = 550, Rating = 4.7 },
    new Book { Title = "1984", Language = "English", Year = 1949, Pages = 330, Rating = 4.6 },
    new Book { Title = "The Hobbit", Language = "English", Year = 1937, Pages = 310, Rating = 4.4 }
};

List<Book> top = books.Where(b => b.Rating > 4.5).ToList();
List<Book> oldGood = books.Where(b => b.Year < 1950 && b.Rating > 4.5).ToList();

List<Book> byPages = books.OrderBy(b => b.Pages).ToList();
List<Book> longest = books.OrderByDescending(b => b.Pages).ToList();

List<string> titles = books.Select(b => b.Title).ToList();

var labeled = books.Select(b => new
{
    b.Title,
    b.Rating,
    Label = b.Year < 1950 ? "Classic" : "Modern"
}).ToList();

foreach (var item in labeled)
    Console.WriteLine($"{item.Title} ({item.Label}) ★{item.Rating}");`
      },
      explain: [
        { l: "19", en: "Where keeps books rated above 4.5; ToList makes a real list.", ka: "Where 4.5-ზე მაღალი რეიტინგის წიგნებს ტოვებს; ToList ნამდვილ სიას ქმნის." },
        { l: "20", en: "Two conditions with `&&`.", ka: "ორი პირობა `&&`-ით." },
        { l: "22-23", en: "Sort ascending and descending by pages.", ka: "გვერდებით ზრდადობით და კლებადობით დალაგება." },
        { l: "25", en: "Select turns each Book into just its title (List<string>).", ka: "Select თითოეულ Book-ს მხოლოდ სათაურად აქცევს (List<string>)." },
        { l: "27-32", en: "An anonymous type with a computed Label; declared with `var`.", ka: "anonymous type გამოთვლილი Label-ით; `var`-ით ცხადდება." }
      ],
      practice: [
        {
          task: { en: "Get all English books as a list.", ka: "მიიღე ყველა ინგლისური წიგნი სიად." },
          solution: { lang: "cs", src: `var english = books.Where(b => b.Language == "English").ToList();` }
        },
        {
          task: { en: "Get the titles of Georgian books, sorted by year (oldest first).", ka: "მიიღე ქართული წიგნების სათაურები, წლით დალაგებული (უძველესი პირველი)." },
          solution: { lang: "cs", src: `var georgianTitles = books
    .Where(b => b.Language == "Georgian")
    .OrderBy(b => b.Year)
    .Select(b => b.Title)
    .ToList();` }
        },
        {
          task: { en: "Create a list of anonymous objects `{ Title, PagesPerStar }` (Pages / Rating rounded to 1 decimal) sorted by PagesPerStar descending.", ka: "შექმენი anonymous ობიექტების სია `{ Title, PagesPerStar }` (Pages / Rating, 1 ათწილადამდე დამრგვალებული), PagesPerStar-ით კლებადობით დალაგებული." },
          solution: { lang: "cs", src: `var stats = books
    .Select(b => new { b.Title, PagesPerStar = Math.Round(b.Pages / b.Rating, 1) })
    .OrderByDescending(x => x.PagesPerStar)
    .ToList();` }
        }
      ],
      tips: [
        { t: "do", en: "Chain methods on separate lines starting with `.` for readability.", ka: "წაკითხვადობისთვის მეთოდები ცალკე ხაზებზე, `.`-ით დაწყებული ჩაალაგე." },
        { t: "dont", en: "Forgetting `.ToList()` when you need a List: you'll get an IEnumerable type error.", ka: "`.ToList()`-ის დავიწყება, როცა List გჭირდება: IEnumerable ტიპის შეცდომას მიიღებ." },
        { t: "note", en: "LINQ ≈ JavaScript's filter/sort/map ≈ SQL's WHERE/ORDER BY/SELECT.", ka: "LINQ ≈ JavaScript-ის filter/sort/map ≈ SQL-ის WHERE/ORDER BY/SELECT." }
      ],
      quiz: [
        { q: { en: "Which LINQ method filters?", ka: "LINQ-ის რომელი მეთოდი ფილტრავს?" }, a: ["Where", "Select", "OrderBy"], c: 0, why: { en: "Where keeps matching items.", ka: "Where შესაბამის ელემენტებს ტოვებს." } },
        { q: { en: "`books.Select(b => b.Title)` gives…", ka: "`books.Select(b => b.Title)` იძლევა…" }, a: [{ en: "only the titles", ka: "მხოლოდ სათაურებს" }, { en: "books sorted by title", ka: "სათაურით დალაგებულ წიგნებს" }], c: 0, why: { en: "Select transforms.", ka: "Select გარდაქმნის." } },
        { q: { en: "Why is an anonymous type stored in `var`?", ka: "რატომ ინახება anonymous type `var`-ში?" }, a: [{ en: "It has no type name to write", ka: "დასაწერი ტიპის სახელი არ აქვს" }, { en: "var is faster", ka: "var უფრო სწრაფია" }], c: 0, why: { en: "The compiler names it internally.", ka: "კომპილატორი მას შიგნით ასახელებს." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/linq/" }]
    },

    /* ---------------------------------------------------- 34 */
    {
      id: "linq-advanced",
      title: { en: "LINQ: aggregates, GroupBy, Take", ka: "LINQ: aggregate, GroupBy, Take" },
      from: { en: "Lecture 17", ka: "ლექცია 17" },
      keywords: "LINQ Average Sum Min Max Count GroupBy Key Take Skip First FirstOrDefault Any All chaining",
      theory: {
        en: [
          "**Aggregate** methods turn a whole collection into one value: `Average(b => b.Rating)`, `Sum(b => b.Pages)`, `Min`, `Max`, `Count()` (or `Count(b => …)` with a condition). Combine with Where: `books.Where(b => b.Language == \"Russian\").Average(b => b.Rating)`.",
          "**GroupBy(b => b.Language)** splits items into groups by a key. Each group has `g.Key` (the language) and is itself a collection: `g.Count()`, `g.Average(...)`.",
          "**Take(3)** takes the first 3 (like SQL `TOP 3`); `Skip(n)` skips n (useful for paging). `First()` / `FirstOrDefault()` give one item (`FirstOrDefault` returns null instead of crashing). `Any(cond)` / `All(cond)` answer yes/no.",
          "**Method chaining**: top 3 by rating = `books.OrderByDescending(b => b.Rating).Take(3).ToList()`."
        ],
        ka: [
          "**Aggregate** მეთოდები მთელ კოლექციას ერთ მნიშვნელობად აქცევს: `Average(b => b.Rating)`, `Sum(b => b.Pages)`, `Min`, `Max`, `Count()` (ან `Count(b => …)` პირობით). Where-სთან ერთად: `books.Where(b => b.Language == \"Russian\").Average(b => b.Rating)`.",
          "**GroupBy(b => b.Language)** ელემენტებს key-ით ჯგუფებად ყოფს. თითოეულ ჯგუფს აქვს `g.Key` (ენა) და თავადაც კოლექციაა: `g.Count()`, `g.Average(...)`.",
          "**Take(3)** პირველ 3-ს იღებს (SQL-ის `TOP 3`-ივით); `Skip(n)` n-ს გამოტოვებს (გვერდებად დაყოფისთვის). `First()` / `FirstOrDefault()` ერთ ელემენტს იძლევა (`FirstOrDefault` ჩავარდნის ნაცვლად null-ს აბრუნებს). `Any(cond)` / `All(cond)` კი/არა პასუხს იძლევა.",
          "**Method chaining**: რეიტინგით ტოპ 3 = `books.OrderByDescending(b => b.Rating).Take(3).ToList()`."
        ]
      },
      code: {
        lang: "cs",
        src: `double avgRating = books.Average(b => b.Rating);
int totalPages = books.Sum(b => b.Pages);
int shortest = books.Min(b => b.Pages);
int newest = books.Max(b => b.Year);
int classics = books.Count(b => b.Year < 1950);

double russianAvg = books
    .Where(b => b.Language == "Russian")
    .Average(b => b.Rating);

var byLanguage = books.GroupBy(b => b.Language);
foreach (var g in byLanguage)
{
    Console.WriteLine($"{g.Key}: {g.Count()} books, avg ★{g.Average(b => b.Rating):F2}");
}

List<Book> top3 = books
    .OrderByDescending(b => b.Rating)
    .Take(3)
    .ToList();

Book firstEnglish = books.FirstOrDefault(b => b.Language == "English");
Book german = books.FirstOrDefault(b => b.Language == "German");   // null, no crash
bool anyLong = books.Any(b => b.Pages > 600);                        // True
bool allRated = books.All(b => b.Rating > 4);                        // True`
      },
      explain: [
        { l: "1-5", en: "Each line turns the list into a single number.", ka: "თითოეული ხაზი სიას ერთ რიცხვად აქცევს." },
        { l: "7-9", en: "Filter first, then aggregate: the average for Russian books.", ka: "ჯერ ფილტრი, შემდეგ aggregate: რუსული წიგნების საშუალო." },
        { l: "11-15", en: "GroupBy: g.Key is the language; each group can be counted and averaged.", ka: "GroupBy: g.Key ენაა; თითოეული ჯგუფის დათვლა და საშუალოს გამოთვლა შეიძლება." },
        { l: "17-20", en: "Chaining: sort, take 3, make a list.", ka: "chaining: დალაგება, 3-ის აღება, სიის შექმნა." },
        { l: "22-25", en: "FirstOrDefault is safe when nothing matches; Any/All return bool.", ka: "FirstOrDefault უსაფრთხოა, როცა არაფერი ემთხვევა; Any/All bool-ს აბრუნებს." }
      ],
      practice: [
        {
          task: { en: "Count how many books have more than 400 pages.", ka: "დათვალე, რამდენ წიგნს აქვს 400-ზე მეტი გვერდი." },
          solution: { lang: "cs", src: `int count = books.Count(b => b.Pages > 400);` }
        },
        {
          task: { en: "Print the title of the highest-rated Georgian book.", ka: "დაბეჭდე ყველაზე მაღალი რეიტინგის ქართული წიგნის სათაური." },
          solution: { lang: "cs", src: `string best = books
    .Where(b => b.Language == "Georgian")
    .OrderByDescending(b => b.Rating)
    .First()
    .Title;` }
        },
        {
          task: { en: "Paging: show books 3 per page. Write `GetPage(int page)` using Skip and Take.", ka: "გვერდებად დაყოფა: 3 წიგნი თითო გვერდზე. დაწერე `GetPage(int page)` Skip-ითა და Take-ით." },
          solution: { lang: "cs", src: `List<Book> GetPage(int page, int size = 3) =>
    books.OrderBy(b => b.Title)
         .Skip((page - 1) * size)
         .Take(size)
         .ToList();
GetPage(1); // first 3
GetPage(2); // next ones` }
        }
      ],
      tips: [
        { t: "do", en: "Use FirstOrDefault + a null check when a match might not exist.", ka: "FirstOrDefault + null-ის შემოწმება გამოიყენე, როცა დამთხვევა შეიძლება არ არსებობდეს." },
        { t: "dont", en: "`Average()` on an empty sequence throws: check `Any()` first.", ka: "ცარიელ მიმდევრობაზე `Average()` exception-ს აგდებს: ჯერ `Any()` შეამოწმე." },
        { t: "note", en: "GroupBy + Count is the LINQ version of SQL's GROUP BY with COUNT(*).", ka: "GroupBy + Count SQL-ის GROUP BY-ს LINQ ვერსიაა COUNT(*)-ით." }
      ],
      quiz: [
        { q: { en: "In GroupBy results, what is `g.Key`?", ka: "GroupBy-ის შედეგში რა არის `g.Key`?" }, a: [{ en: "The value we grouped by", ka: "მნიშვნელობა, რომლითაც დავაჯგუფეთ" }, { en: "The first item", ka: "პირველი ელემენტი" }], c: 0, why: { en: "e.g. the language.", ka: "მაგ. ენა." } },
        { q: { en: "Which takes the first N items?", ka: "რომელი იღებს პირველ N ელემენტს?" }, a: ["Take(N)", "Skip(N)", "First(N)"], c: 0, why: { en: "Like SQL TOP.", ka: "SQL-ის TOP-ივით." } },
        { q: { en: "FirstOrDefault with no match returns…", ka: "FirstOrDefault დამთხვევის გარეშე აბრუნებს…" }, a: [{ en: "null (default)", ka: "null-ს (default)" }, { en: "an exception", ka: "exception-ს" }], c: 0, why: { en: "First() would throw.", ka: "First() exception-ს ისროდა." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/" }]
    },

    /* ---------------------------------------------------- 35 */
    {
      id: "filestream",
      title: { en: "Files: FileStream and Encoding", ka: "ფაილები: FileStream და Encoding" },
      from: { en: "Lecture 19", ka: "ლექცია 19" },
      keywords: "FileStream FileMode Create Append Open FileAccess Encoding UTF8 GetBytes GetString bytes using System.IO",
      theory: {
        en: [
          "`FileStream` (namespace `System.IO`) works with files at the **byte** level. When creating it you choose:\n- `FileMode.Create`: create a new file (or empty an existing one)\n- `FileMode.Append`: add to the end\n- `FileMode.Open`: open an existing file\n- `FileAccess.Read` / `FileAccess.Write`",
          "A computer stores text as bytes, so we convert with `Encoding.UTF8`: `GetBytes(text)` → `byte[]` before writing; `GetString(bytes)` → text after reading. Georgian letters take **several bytes** each, so `content.Length` (characters) ≠ `bytes.Length`.",
          "Writing: `fs.Write(bytes, 0, bytes.Length)`. Reading: `byte[] bytes = new byte[fs.Length]; fs.Read(bytes, 0, bytes.Length);`.",
          "Always wrap a stream in **using**: it closes the file automatically, even after an error. Useful helpers: `File.Exists(path)`, `new FileInfo(path).Length == 0` (is it empty?)."
        ],
        ka: [
          "`FileStream` (namespace `System.IO`) ფაილებთან **ბაიტების** დონეზე მუშაობს. შექმნისას ირჩევ:\n- `FileMode.Create`: ახალი ფაილის შექმნა (ან არსებულის გასუფთავება)\n- `FileMode.Append`: ბოლოში დამატება\n- `FileMode.Open`: არსებული ფაილის გახსნა\n- `FileAccess.Read` / `FileAccess.Write`",
          "კომპიუტერი ტექსტს ბაიტებად ინახავს, ამიტომ `Encoding.UTF8`-ით ვაკონვერტირებთ: ჩაწერამდე `GetBytes(text)` → `byte[]`; წაკითხვის შემდეგ `GetString(bytes)` → ტექსტი. ქართული ასო **რამდენიმე ბაიტს** იკავებს, ამიტომ `content.Length` (სიმბოლოები) ≠ `bytes.Length`.",
          "ჩაწერა: `fs.Write(bytes, 0, bytes.Length)`. წაკითხვა: `byte[] bytes = new byte[fs.Length]; fs.Read(bytes, 0, bytes.Length);`.",
          "stream ყოველთვის **using**-ში შეფუთე: ფაილს ავტომატურად ხურავს, შეცდომის შემდეგაც. სასარგებლო დამხმარეები: `File.Exists(path)`, `new FileInfo(path).Length == 0` (ცარიელია?)."
        ]
      },
      code: {
        lang: "cs",
        src: `using System.Text;

string path = "contacts.txt";

static void AddContact(string name, string phone, string path = "contacts.txt")
{
    using (FileStream fs = new FileStream(path, FileMode.Append, FileAccess.Write))
    {
        string line = $"{name}: {phone}\\n";
        byte[] bytes = Encoding.UTF8.GetBytes(line);
        fs.Write(bytes, 0, bytes.Length);
    }
}

AddContact("ნინო", "555111222");
AddContact("Saba", "599333444");

if (File.Exists(path) && new FileInfo(path).Length > 0)
{
    using FileStream fs = new FileStream(path, FileMode.Open, FileAccess.Read);
    byte[] bytes = new byte[fs.Length];
    fs.Read(bytes, 0, bytes.Length);
    string content = Encoding.UTF8.GetString(bytes);

    string[] lines = content.Split('\\n', StringSplitOptions.RemoveEmptyEntries);
    foreach (string l in lines)
        Console.WriteLine(l.TrimEnd('\\r'));

    Console.WriteLine($"{content.Length} chars, {bytes.Length} bytes");
}

// clear the file: Create mode empties it
using (new FileStream(path, FileMode.Create)) { }`
      },
      explain: [
        { l: "5", en: "A default parameter for the file path.", ka: "default პარამეტრი ფაილის მისამართისთვის." },
        { l: "7", en: "Append + Write: open for adding to the end; using closes it.", ka: "Append + Write: ბოლოში დასამატებლად გახსნა; using ხურავს." },
        { l: "10-11", en: "Text → bytes → file.", ka: "ტექსტი → ბაიტები → ფაილი." },
        { l: "18", en: "Read only if the file exists and isn't empty.", ka: "წაიკითხე, მხოლოდ თუ ფაილი არსებობს და ცარიელი არ არის." },
        { l: "20-23", en: "File → bytes → text. A using declaration closes it at the end of the block.", ka: "ფაილი → ბაიტები → ტექსტი. using declaration ბლოკის ბოლოს ხურავს." },
        { l: "25-27", en: "Split into lines, skipping empty ones, and remove Windows' \\r.", ka: "ხაზებად დაყოფა ცარიელების გამოტოვებით და Windows-ის \\r-ის მოშორება." },
        { l: "29", en: "Georgian letters: more bytes than characters.", ka: "ქართული ასოები: ბაიტი სიმბოლოზე მეტია." },
        { l: "33", en: "FileMode.Create on an existing file empties it.", ka: "FileMode.Create არსებულ ფაილს ასუფთავებს." }
      ],
      practice: [
        {
          task: { en: "Write \"Hello, file!\" into notes.txt with FileStream (Create mode).", ka: "ჩაწერე „Hello, file!“ notes.txt-ში FileStream-ით (Create რეჟიმი)." },
          solution: { lang: "cs", src: `using (FileStream fs = new FileStream("notes.txt", FileMode.Create, FileAccess.Write))
{
    byte[] b = Encoding.UTF8.GetBytes("Hello, file!");
    fs.Write(b, 0, b.Length);
}` }
        },
        {
          task: { en: "Print how many bytes \"გამარჯობა\" takes in UTF-8 vs how many characters it has.", ka: "დაბეჭდე, რამდენ ბაიტს იკავებს „გამარჯობა“ UTF-8-ში და რამდენი სიმბოლოა." },
          solution: { lang: "cs", src: `string s = "გამარჯობა";
Console.WriteLine(s.Length);                         // 9
Console.WriteLine(Encoding.UTF8.GetBytes(s).Length); // 27` }
        },
        {
          task: { en: "Search contacts.txt: read all lines and print the ones that contain a name the user types (ignore case).", ka: "მოძებნე contacts.txt-ში: წაიკითხე ყველა ხაზი და დაბეჭდე ის, რომელიც მომხმარებლის დაწერილ სახელს შეიცავს (ასოების ზომის გათვალისწინების გარეშე)." },
          solution: { lang: "cs", src: `string search = Console.ReadLine();
using FileStream fs = new FileStream("contacts.txt", FileMode.Open, FileAccess.Read);
byte[] bytes = new byte[fs.Length];
fs.Read(bytes, 0, bytes.Length);
foreach (string line in Encoding.UTF8.GetString(bytes).Split('\\n', StringSplitOptions.RemoveEmptyEntries))
{
    string clean = line.TrimEnd('\\r');
    if (clean.Contains(search, StringComparison.OrdinalIgnoreCase))
        Console.WriteLine(clean);
}` }
        }
      ],
      tips: [
        { t: "do", en: "Always use `using` with streams so files never stay locked.", ka: "stream-ებთან ყოველთვის `using` გამოიყენე, რომ ფაილი დაბლოკილი არ დარჩეს." },
        { t: "dont", en: "FileMode.Create by mistake erases everything in the file.", ka: "შემთხვევით FileMode.Create ფაილის მთელ შიგთავსს შლის." },
        { t: "note", en: "The file is created next to the .exe (bin/Debug/netX.0) unless you give a full path.", ka: "ფაილი .exe-ის გვერდით იქმნება (bin/Debug/netX.0), თუ სრულ მისამართს არ მიუთითებ." }
      ],
      quiz: [
        { q: { en: "Which FileMode adds to the end of a file?", ka: "რომელი FileMode ამატებს ფაილის ბოლოში?" }, a: ["Append", "Create", "Open"], c: 0, why: { en: "Create would empty it.", ka: "Create გაასუფთავებდა." } },
        { q: { en: "What does `Encoding.UTF8.GetBytes` do?", ka: "რას აკეთებს `Encoding.UTF8.GetBytes`?" }, a: [{ en: "Text → bytes", ka: "ტექსტი → ბაიტები" }, { en: "Bytes → text", ka: "ბაიტები → ტექსტი" }], c: 0, why: { en: "GetString does the reverse.", ka: "GetString პირიქით აკეთებს." } },
        { q: { en: "Why use `using` with a FileStream?", ka: "რატომ `using` FileStream-თან?" }, a: [{ en: "It closes the file automatically", ka: "ფაილს ავტომატურად ხურავს" }, { en: "It makes it faster", ka: "უფრო სწრაფს ხდის" }], c: 0, why: { en: "Even if an error happens.", ka: "შეცდომის შემთხვევაშიც." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/api/system.io.filestream" }]
    },

    /* ---------------------------------------------------- 36 */
    {
      id: "file-helpers",
      title: { en: "File.ReadAllText, WriteAllText, using", ka: "File.ReadAllText, WriteAllText, using" },
      from: { en: "Lectures 19, 20", ka: "ლექციები 19, 20" },
      keywords: "File ReadAllText WriteAllText AppendAllText ReadAllLines WriteAllLines Exists Delete StreamReader StreamWriter using",
      theory: {
        en: [
          "For ordinary text files, the static `File` class is much simpler than FileStream: it opens, converts (UTF-8 by default) and closes in **one call**:\n- `File.WriteAllText(path, text)`: create/overwrite\n- `File.AppendAllText(path, text)`: add to the end\n- `File.ReadAllText(path)`: whole file as one string\n- `File.ReadAllLines(path)` / `WriteAllLines(path, lines)`: a `string[]` of lines\n- `File.Exists(path)`, `File.Delete(path)`",
          "`StreamReader` / `StreamWriter` sit in between: they read/write text line by line (`ReadLine()`, `WriteLine()`), good for big files. Use them with `using` too.",
          "Which to choose? Small text/JSON → `File.*`. Line-by-line processing of big files → StreamReader. Binary data or full control → FileStream."
        ],
        ka: [
          "ჩვეულებრივი ტექსტური ფაილებისთვის სტატიკური `File` კლასი FileStream-ზე ბევრად მარტივია: **ერთი გამოძახებით** ხსნის, აკონვერტირებს (ნაგულისხმევად UTF-8) და ხურავს:\n- `File.WriteAllText(path, text)`: შექმნა/გადაწერა\n- `File.AppendAllText(path, text)`: ბოლოში დამატება\n- `File.ReadAllText(path)`: მთელი ფაილი ერთ სტრინგად\n- `File.ReadAllLines(path)` / `WriteAllLines(path, lines)`: ხაზების `string[]`\n- `File.Exists(path)`, `File.Delete(path)`",
          "`StreamReader` / `StreamWriter` შუალედურია: ტექსტს ხაზ-ხაზ კითხულობს/წერს (`ReadLine()`, `WriteLine()`), დიდი ფაილებისთვის კარგია. მათაც `using`-ით იყენებ.",
          "რომელი ავირჩიოთ? პატარა ტექსტი/JSON → `File.*`. დიდი ფაილის ხაზ-ხაზ დამუშავება → StreamReader. ბინარული მონაცემები ან სრული კონტროლი → FileStream."
        ]
      },
      code: {
        lang: "cs",
        src: `string path = "todo.txt";

File.WriteAllText(path, "Buy milk\\n");
File.AppendAllText(path, "Learn LINQ\\n");
File.AppendAllText(path, "Practice SQL\\n");

string all = File.ReadAllText(path);
Console.WriteLine(all);

string[] lines = File.ReadAllLines(path);
Console.WriteLine($"{lines.Length} tasks");

List<string> remaining = lines.Where(l => l != "Buy milk").ToList();
File.WriteAllLines(path, remaining);

using (StreamWriter writer = new StreamWriter("log.txt", append: true))
{
    writer.WriteLine($"{DateTime.Now:g} app started");
}

using (StreamReader reader = new StreamReader("log.txt"))
{
    string line;
    while ((line = reader.ReadLine()) != null)
        Console.WriteLine(line);
}

if (File.Exists("old.txt")) File.Delete("old.txt");`
      },
      explain: [
        { l: "3-5", en: "Create the file, then append two lines: no streams needed.", ka: "ფაილის შექმნა და ორი ხაზის დამატება: stream-ები არ გვჭირდება." },
        { l: "7", en: "The whole file as a single string.", ka: "მთელი ფაილი ერთ სტრინგად." },
        { l: "10", en: "Every line as an array element.", ka: "თითოეული ხაზი მასივის ელემენტად." },
        { l: "13-14", en: "Remove a task with LINQ and save the rest.", ka: "LINQ-ით დავალების წაშლა და დანარჩენის შენახვა." },
        { l: "16-19", en: "StreamWriter in append mode, closed by using.", ka: "StreamWriter append რეჟიმში, using-ით დახურული." },
        { l: "21-26", en: "Read line by line until ReadLine returns null.", ka: "ხაზ-ხაზ კითხვა, სანამ ReadLine null-ს არ დააბრუნებს." }
      ],
      practice: [
        {
          task: { en: "Save the numbers 1–10, one per line, with File.WriteAllLines.", ka: "შეინახე რიცხვები 1–10, თითო ხაზზე, File.WriteAllLines-ით." },
          solution: { lang: "cs", src: `File.WriteAllLines("numbers.txt", Enumerable.Range(1, 10).Select(n => n.ToString()));` }
        },
        {
          task: { en: "Read numbers.txt and print the sum.", ka: "წაიკითხე numbers.txt და ჯამი დაბეჭდე." },
          solution: { lang: "cs", src: `int sum = File.ReadAllLines("numbers.txt").Sum(l => int.Parse(l));
Console.WriteLine(sum); // 55` }
        },
        {
          task: { en: "A tiny diary: on each run, append the date and a line the user types; then print the whole diary. If the file doesn't exist yet, print \"New diary\".", ka: "პატარა დღიური: ყოველ გაშვებაზე დაამატე თარიღი და მომხმარებლის დაწერილი ხაზი; შემდეგ მთელი დღიური დაბეჭდე. თუ ფაილი ჯერ არ არსებობს, დაბეჭდე „New diary“." },
          solution: { lang: "cs", src: `string path = "diary.txt";
if (!File.Exists(path)) Console.WriteLine("New diary");
Console.Write("Today: ");
File.AppendAllText(path, $"{DateTime.Now:dd.MM.yyyy} - {Console.ReadLine()}\\n");
Console.WriteLine(File.ReadAllText(path));` }
        }
      ],
      tips: [
        { t: "do", en: "Prefer `File.ReadAllText`/`WriteAllText` for small files and JSON.", ka: "პატარა ფაილებისა და JSON-ისთვის `File.ReadAllText`/`WriteAllText` ამჯობინე." },
        { t: "dont", en: "ReadAllText on a missing file throws FileNotFoundException: check File.Exists first.", ka: "არარსებულ ფაილზე ReadAllText FileNotFoundException-ს აგდებს: ჯერ File.Exists შეამოწმე." },
        { t: "note", en: "`using var x = …;` (no braces) closes x at the end of the current block.", ka: "`using var x = …;` (ფრჩხილების გარეშე) x-ს მიმდინარე ბლოკის ბოლოს ხურავს." }
      ],
      quiz: [
        { q: { en: "Which reads a whole file into one string?", ka: "რომელი კითხულობს მთელ ფაილს ერთ სტრინგად?" }, a: ["File.ReadAllText", "File.ReadAllLines", "File.Open"], c: 0, why: { en: "ReadAllLines gives an array.", ka: "ReadAllLines მასივს იძლევა." } },
        { q: { en: "`File.WriteAllText` on an existing file…", ka: "`File.WriteAllText` არსებულ ფაილზე…" }, a: [{ en: "overwrites it", ka: "გადაწერს მას" }, { en: "adds to the end", ka: "ბოლოში ამატებს" }], c: 0, why: { en: "AppendAllText adds.", ka: "AppendAllText ამატებს." } },
        { q: { en: "StreamReader.ReadLine() returns null when…", ka: "StreamReader.ReadLine() null-ს აბრუნებს, როცა…" }, a: [{ en: "the end of the file is reached", ka: "ფაილის ბოლოს მიაღწია" }, { en: "a line is empty", ka: "ხაზი ცარიელია" }], c: 0, why: { en: "Empty lines return \"\".", ka: "ცარიელი ხაზი \"\"-ს აბრუნებს." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/standard/io/how-to-read-text-from-a-file" }]
    },

    /* ---------------------------------------------------- 37 */
    {
      id: "json",
      title: { en: "JSON serialization", ka: "JSON სერიალიზაცია" },
      from: { en: "Lecture 20", ka: "ლექცია 20" },
      keywords: "JSON serialize deserialize System.Text.Json JsonSerializer object to text public properties constructor",
      theory: {
        en: [
          "**Serialization** turns a C# object into JSON text (to save it in a file or send it over the network). **Deserialization** turns JSON text back into a C# object. The built-in tool is `JsonSerializer` from `System.Text.Json`.",
          "`JsonSerializer.Serialize(book)` → `{\"Title\":\"Vepkhistkaosani\",\"Author\":\"Shota Rustaveli\",\"Pages\":300}`. Only **public properties** are serialized; private fields and plain fields are skipped by default.",
          "`JsonSerializer.Deserialize<Student>(json)`: you give the target type in `<>`. It works for lists too: `Deserialize<List<Contact>>(json)`.",
          "For deserialization the class needs a **parameterless constructor** (even an empty `public Contact() { }`) or a constructor whose parameter names match the properties. In a C# string, the JSON quotes must be escaped: `\"{\\\"Name\\\":\\\"Nino\\\"}\"`, or use a raw string `\"\"\"…\"\"\"`."
        ],
        ka: [
          "**სერიალიზაცია** C#-ის ობიექტს JSON ტექსტად აქცევს (ფაილში შესანახად ან ქსელით გასაგზავნად). **დესერიალიზაცია** JSON ტექსტს ისევ C# ობიექტად აქცევს. ჩაშენებული ინსტრუმენტია `JsonSerializer` `System.Text.Json`-იდან.",
          "`JsonSerializer.Serialize(book)` → `{\"Title\":\"Vepkhistkaosani\",\"Author\":\"Shota Rustaveli\",\"Pages\":300}`. სერიალიზდება მხოლოდ **public property-ები**; private და ჩვეულებრივი ველები ნაგულისხმევად გამოიტოვება.",
          "`JsonSerializer.Deserialize<Student>(json)`: სამიზნე ტიპს `<>`-ში უთითებ. სიებზეც მუშაობს: `Deserialize<List<Contact>>(json)`.",
          "დესერიალიზაციისთვის კლასს სჭირდება **უპარამეტრო კონსტრუქტორი** (თუნდაც ცარიელი `public Contact() { }`) ან კონსტრუქტორი, რომლის პარამეტრების სახელები property-ებს ემთხვევა. C#-ის სტრინგში JSON-ის ბრჭყალები უნდა დაეკრანოს: `\"{\\\"Name\\\":\\\"Nino\\\"}\"`, ან raw string `\"\"\"…\"\"\"` გამოიყენე."
        ]
      },
      code: {
        lang: "cs",
        src: `using System.Text.Json;

class Book
{
    public string Title { get; set; }
    public string Author { get; set; }
    public int Pages { get; set; }
    private string secret = "not in JSON";
}

class Student
{
    public string Name { get; set; }
    public int Age { get; set; }
    public Student() { }                       // needed for Deserialize
}

Book book = new Book { Title = "Vepkhistkaosani", Author = "Shota Rustaveli", Pages = 300 };
string json = JsonSerializer.Serialize(book);
Console.WriteLine(json);
// {"Title":"Vepkhistkaosani","Author":"Shota Rustaveli","Pages":300}

string studentJson = "{\\"Name\\":\\"Nino\\",\\"Age\\":20}";
Student s = JsonSerializer.Deserialize<Student>(studentJson);
Console.WriteLine($"{s.Name} is {s.Age}");

string listJson = """
[{"Name":"Saba","Age":19},{"Name":"Ana","Age":22}]
""";
List<Student> students = JsonSerializer.Deserialize<List<Student>>(listJson);
Console.WriteLine(students.Count);         // 2`
      },
      explain: [
        { l: "8", en: "A private field: never appears in the JSON.", ka: "private ველი: JSON-ში არასდროს ჩანს." },
        { l: "15", en: "An empty constructor so the serializer can create the object.", ka: "ცარიელი კონსტრუქტორი, რომ serializer-მა ობიექტი შექმნას." },
        { l: "19-21", en: "Object → JSON text (public properties only).", ka: "ობიექტი → JSON ტექსტი (მხოლოდ public property-ები)." },
        { l: "23-25", en: "JSON text with escaped quotes → Student object.", ka: "JSON ტექსტი დაეკრანებული ბრჭყალებით → Student ობიექტი." },
        { l: "27-31", en: "A raw string literal (\"\"\") needs no escaping; deserialize a whole list.", ka: "raw string (\"\"\") ეკრანირებას არ საჭიროებს; მთელი სიის დესერიალიზაცია." }
      ],
      practice: [
        {
          task: { en: "Serialize a `Product { Name, Price }` and print the JSON.", ka: "მოახდინე `Product { Name, Price }`-ის სერიალიზაცია და JSON დაბეჭდე." },
          solution: { lang: "cs", src: `var p = new Product { Name = "Milk", Price = 3.24M };
Console.WriteLine(JsonSerializer.Serialize(p));
// {"Name":"Milk","Price":3.24}` }
        },
        {
          task: { en: "Serialize a `List<Product>` of 3 items, deserialize it back and print the cheapest name.", ka: "3 ელემენტიანი `List<Product>`-ის სერიალიზაცია და უკან დესერიალიზაცია, შემდეგ ყველაზე იაფის სახელი დაბეჭდე." },
          solution: { lang: "cs", src: `string json = JsonSerializer.Serialize(products);
List<Product> back = JsonSerializer.Deserialize<List<Product>>(json);
Console.WriteLine(back.OrderBy(p => p.Price).First().Name);` }
        },
        {
          task: { en: "Why does this fail to deserialize? `class Contact { public string Name; public Contact(string n) { Name = n; } }`. Fix it.", ka: "რატომ ვერ ხერხდება ამის დესერიალიზაცია? `class Contact { public string Name; public Contact(string n) { Name = n; } }`. გაასწორე." },
          solution: { lang: "cs", src: `class Contact
{
    public string Name { get; set; }   // property, not field
    public Contact() { }               // parameterless constructor
    public Contact(string n) { Name = n; }
}` },
          note: { en: "Two problems: Name is a field (ignored), and there's no usable constructor (parameter \"n\" doesn't match \"Name\").", ka: "ორი პრობლემა: Name ველია (იგნორირდება) და გამოსადეგი კონსტრუქტორი არ არის (პარამეტრი „n“ „Name“-ს არ ემთხვევა)." }
        }
      ],
      tips: [
        { t: "do", en: "Use `{ get; set; }` properties on every class you'll save as JSON.", ka: "ყველა კლასზე, რომელსაც JSON-ად შეინახავ, `{ get; set; }` property-ები გამოიყენე." },
        { t: "dont", en: "Public fields without get/set are skipped: the JSON comes out `{}`.", ka: "get/set-ის გარეშე public ველები გამოიტოვება: JSON `{}` გამოდის." },
        { t: "note", en: "Same idea as JavaScript's JSON.stringify / JSON.parse.", ka: "იგივე იდეაა, რაც JavaScript-ის JSON.stringify / JSON.parse." }
      ],
      quiz: [
        { q: { en: "Serialization is…", ka: "სერიალიზაცია არის…" }, a: [{ en: "object → JSON text", ka: "ობიექტი → JSON ტექსტი" }, { en: "JSON text → object", ka: "JSON ტექსტი → ობიექტი" }], c: 0, why: { en: "Deserialization is the reverse.", ka: "დესერიალიზაცია პირიქითაა." } },
        { q: { en: "Which members does JsonSerializer include by default?", ka: "რომელ წევრებს რთავს JsonSerializer ნაგულისხმევად?" }, a: [{ en: "Public properties", ka: "public property-ებს" }, { en: "All fields", ka: "ყველა ველს" }, { en: "Private members", ka: "private წევრებს" }], c: 0, why: { en: "Only public properties.", ka: "მხოლოდ public property-ებს." } },
        { q: { en: "How do you deserialize a list?", ka: "როგორ მოვახდინოთ სიის დესერიალიზაცია?" }, a: ["Deserialize<List<Contact>>(json)", "Deserialize(json).ToList()"], c: 0, why: { en: "Give the full target type.", ka: "სრული სამიზნე ტიპი მიუთითე." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/how-to" }]
    },

    /* ---------------------------------------------------- 38 */
    {
      id: "json-options",
      title: { en: "JSON options and saving to a file", ka: "JSON პარამეტრები და ფაილში შენახვა" },
      from: { en: "Lecture 20", ka: "ლექცია 20" },
      keywords: "JsonSerializerOptions WriteIndented Encoder UnsafeRelaxedJsonEscaping JsonIgnore OutputEncoding WriteAllText ReadAllText contacts program",
      theory: {
        en: [
          "`JsonSerializerOptions` controls the output:\n- `WriteIndented = true`: nicely formatted, multi-line JSON\n- `Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping`: keeps Georgian letters readable instead of `\\u10E0…`\nAlso set `Console.OutputEncoding = Encoding.UTF8;` so the console shows Georgian.",
          "`[JsonIgnore]` (from `System.Text.Json.Serialization`) on a property excludes it from JSON: perfect for a `Password`.",
          "Saving and loading: `File.WriteAllText(path, JsonSerializer.Serialize(list, options))` and `JsonSerializer.Deserialize<List<Contact>>(File.ReadAllText(path))`.",
          "The pattern from the contacts program: **load** the list from the file at start (if it exists); during the program, change only the `List`; **save** the whole list when the user exits with 0."
        ],
        ka: [
          "`JsonSerializerOptions` გამოსავალს აკონტროლებს:\n- `WriteIndented = true`: ლამაზად დაფორმატებული, მრავალხაზიანი JSON\n- `Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping`: ქართულ ასოებს წაკითხვადად ტოვებს `\\u10E0…`-ის ნაცვლად\nასევე დააყენე `Console.OutputEncoding = Encoding.UTF8;`, რომ კონსოლმა ქართული აჩვენოს.",
          "`[JsonIgnore]` (`System.Text.Json.Serialization`-იდან) property-ზე მას JSON-იდან გამორიცხავს: იდეალურია `Password`-ისთვის.",
          "შენახვა და ჩატვირთვა: `File.WriteAllText(path, JsonSerializer.Serialize(list, options))` და `JsonSerializer.Deserialize<List<Contact>>(File.ReadAllText(path))`.",
          "პატერნი კონტაქტების პროგრამიდან: დასაწყისში სიის **ჩატვირთვა** ფაილიდან (თუ არსებობს); პროგრამის მსვლელობისას მხოლოდ `List`-ის ცვლილება; მომხმარებლის 0-ით გასვლისას მთელი სიის **შენახვა**."
        ]
      },
      code: {
        lang: "cs",
        src: `using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;

class Contact
{
    public string Name { get; set; }
    public string Phone { get; set; }
    [JsonIgnore]
    public string Password { get; set; }
}

Console.OutputEncoding = Encoding.UTF8;
string path = "contacts.json";
var options = new JsonSerializerOptions
{
    WriteIndented = true,
    Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
};

// 1. load at start
List<Contact> contacts = File.Exists(path)
    ? JsonSerializer.Deserialize<List<Contact>>(File.ReadAllText(path))
    : new List<Contact>();

// 2. work with the list
contacts.Add(new Contact { Name = "ნინო", Phone = "555111222", Password = "1234" });

// 3. save on exit
File.WriteAllText(path, JsonSerializer.Serialize(contacts, options));
Console.WriteLine(File.ReadAllText(path));
// [
//   {
//     "Name": "ნინო",
//     "Phone": "555111222"
//   }
// ]`
      },
      explain: [
        { l: "10-11", en: "[JsonIgnore]: the password is never written to the file.", ka: "[JsonIgnore]: პაროლი ფაილში არასდროს იწერება." },
        { l: "14", en: "Let the console print Georgian letters.", ka: "კონსოლს ქართული ასოების ბეჭდვის საშუალება მიეცი." },
        { l: "16-20", en: "Indented output and readable non-English letters.", ka: "დაშორებებიანი გამოსავალი და წაკითხვადი არაინგლისური ასოები." },
        { l: "23-25", en: "Load the saved list, or start with an empty one.", ka: "შენახული სიის ჩატვირთვა, ან ცარიელით დაწყება." },
        { l: "31", en: "Save the whole list as formatted JSON.", ka: "მთელი სიის შენახვა დაფორმატებულ JSON-ად." }
      ],
      practice: [
        {
          task: { en: "Serialize a product with WriteIndented and compare the output with the default.", ka: "მოახდინე პროდუქტის სერიალიზაცია WriteIndented-ით და შეადარე ნაგულისხმევს." },
          solution: { lang: "cs", src: `var p = new Product { Name = "Milk", Price = 3 };
Console.WriteLine(JsonSerializer.Serialize(p));
Console.WriteLine(JsonSerializer.Serialize(p, new JsonSerializerOptions { WriteIndented = true }));` }
        },
        {
          task: { en: "Add `[JsonIgnore]` to a `CardNumber` property of `User` and verify it's not in the output.", ka: "დაამატე `[JsonIgnore]` `User`-ის `CardNumber` property-ზე და შეამოწმე, რომ გამოსავალში არ არის." },
          solution: { lang: "cs", src: `class User
{
    public string Name { get; set; }
    [JsonIgnore] public string CardNumber { get; set; }
}
Console.WriteLine(JsonSerializer.Serialize(new User { Name = "Saba", CardNumber = "4111" }));
// {"Name":"Saba"}` }
        },
        {
          task: { en: "Build the full contacts program: load from JSON, menu 1 add, 2 list, 3 delete by name, 0 save and exit.", ka: "ააწყვე კონტაქტების სრული პროგრამა: JSON-იდან ჩატვირთვა, მენიუ 1 დამატება, 2 სია, 3 სახელით წაშლა, 0 შენახვა და გასვლა." },
          solution: { lang: "cs", src: `List<Contact> contacts = File.Exists(path)
    ? JsonSerializer.Deserialize<List<Contact>>(File.ReadAllText(path))
    : new List<Contact>();

while (true)
{
    Console.WriteLine("1-Add 2-List 3-Delete 0-Save & exit");
    string choice = Console.ReadLine();
    if (choice == "0")
    {
        File.WriteAllText(path, JsonSerializer.Serialize(contacts, options));
        break;
    }
    switch (choice)
    {
        case "1":
            contacts.Add(new Contact { Name = Console.ReadLine(), Phone = Console.ReadLine() });
            break;
        case "2":
            foreach (var c in contacts) Console.WriteLine($"{c.Name}: {c.Phone}");
            break;
        case "3":
            string name = Console.ReadLine();
            contacts.RemoveAll(c => c.Name == name);
            break;
    }
}` }
        }
      ],
      tips: [
        { t: "do", en: "Create the options object once and reuse it.", ka: "options ობიექტი ერთხელ შექმენი და ხელახლა გამოიყენე." },
        { t: "dont", en: "Don't store passwords in plain JSON files: ignore them or hash them.", ka: "პაროლები ღია JSON ფაილებში ნუ შეინახე: გამორიცხე ან დაჰეშე." },
        { t: "note", en: "\"Unsafe\" in UnsafeRelaxedJsonEscaping only matters when the JSON is put into HTML; for files it's fine.", ka: "„Unsafe“ UnsafeRelaxedJsonEscaping-ში მხოლოდ მაშინ აქვს მნიშვნელობა, როცა JSON HTML-ში ჩაისმება; ფაილებისთვის ნორმალურია." }
      ],
      quiz: [
        { q: { en: "What does `WriteIndented = true` do?", ka: "რას აკეთებს `WriteIndented = true`?" }, a: [{ en: "Formats JSON on multiple lines", ka: "JSON-ს მრავალ ხაზზე აფორმატებს" }, { en: "Encrypts it", ka: "შიფრავს" }], c: 0, why: { en: "Readability only.", ka: "მხოლოდ წაკითხვადობისთვის." } },
        { q: { en: "`[JsonIgnore]` on Password means…", ka: "`[JsonIgnore]` Password-ზე ნიშნავს…" }, a: [{ en: "it's left out of the JSON", ka: "JSON-ში არ შედის" }, { en: "it's required", ka: "სავალდებულოა" }], c: 0, why: { en: "Excluded from serialization.", ka: "სერიალიზაციიდან გამორიცხულია." } },
        { q: { en: "In the contacts pattern, when is the file written?", ka: "კონტაქტების პატერნში როდის იწერება ფაილი?" }, a: [{ en: "When the user exits (0)", ka: "მომხმარებლის გასვლისას (0)" }, { en: "After every key press", ka: "ყოველი ღილაკის დაჭერის შემდეგ" }], c: 0, why: { en: "Load at start, save at the end.", ka: "დასაწყისში ჩატვირთვა, ბოლოს შენახვა." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/customize-properties" }]
    },

    /* ---------------------------------------------------- 39 */
    {
      id: "attributes",
      title: { en: "Attributes", ka: "ატრიბუტები" },
      from: { en: "Lecture 21", ka: "ლექცია 21" },
      keywords: "attribute Obsolete Flags Conditional JsonPropertyName Serializable AttributeUsage custom attribute metadata",
      theory: {
        en: [
          "An **attribute** is extra information (metadata) attached to a class, method or property in square brackets `[ ]`. It doesn't change the code itself; the compiler, a library or the framework reads it and acts accordingly.",
          "Common built-in attributes:\n- `[Obsolete]`, `[Obsolete(\"Use NewMethod\")]`: a warning when someone uses the old method; `[Obsolete(\"msg\", true)]` makes it a compile **error**\n- `[Flags]` on an enum: values can be combined (`Read | Write`) and print as \"Read, Write\"; values must be powers of 2 (1, 2, 4…)\n- `[Conditional(\"DEBUG\")]`: the method's calls run only in Debug builds\n- `[JsonPropertyName(\"user_name\")]`: a different name in JSON; `[JsonIgnore]`; `[Serializable]`",
          "You can write your **own** attribute: a class that inherits `Attribute`, with `[AttributeUsage(...)]` saying where it can be used. Reading custom attributes at runtime is done with **reflection** (later)."
        ],
        ka: [
          "**ატრიბუტი** დამატებითი ინფორმაციაა (მეტამონაცემი), რომელიც კლასს, მეთოდს ან property-ს კვადრატულ ფრჩხილებში `[ ]` ემაგრება. თავად კოდს არ ცვლის; კომპილატორი, ბიბლიოთეკა ან framework მას კითხულობს და შესაბამისად მოქმედებს.",
          "გავრცელებული ჩაშენებული ატრიბუტები:\n- `[Obsolete]`, `[Obsolete(\"Use NewMethod\")]`: გაფრთხილება, როცა ვინმე ძველ მეთოდს იყენებს; `[Obsolete(\"msg\", true)]` კომპილაციის **შეცდომად** აქცევს\n- `[Flags]` enum-ზე: მნიშვნელობების გაერთიანება შეიძლება (`Read | Write`) და იბეჭდება როგორც „Read, Write“; მნიშვნელობები 2-ის ხარისხები უნდა იყოს (1, 2, 4…)\n- `[Conditional(\"DEBUG\")]`: მეთოდის გამოძახებები მხოლოდ Debug build-ში სრულდება\n- `[JsonPropertyName(\"user_name\")]`: JSON-ში სხვა სახელი; `[JsonIgnore]`; `[Serializable]`",
          "შეგიძლია **საკუთარი** ატრიბუტი დაწერო: კლასი, რომელიც `Attribute`-ს მემკვიდრეობს, `[AttributeUsage(...)]`-ით, რომელიც ამბობს, სად შეიძლება მისი გამოყენება. custom ატრიბუტების runtime-ზე წაკითხვა **reflection**-ით ხდება (მოგვიანებით)."
        ]
      },
      code: {
        lang: "cs",
        src: `using System.Diagnostics;
using System.Text.Json.Serialization;

class Calculator
{
    [Obsolete("Use AddNumbers instead")]
    public int Add(int a, int b) => a + b;              // warning when used

    [Obsolete("Removed, use AddNumbers", true)]
    public int Plus(int a, int b) => a + b;             // error when used

    public int AddNumbers(int a, int b) => a + b;

    [Conditional("DEBUG")]
    public void Log(string msg) => Console.WriteLine($"[debug] {msg}");
}

[Flags]
enum Permissions { None = 0, Read = 1, Write = 2, Delete = 4 }

Permissions p = Permissions.Read | Permissions.Write;
Console.WriteLine(p);                                   // Read, Write
Console.WriteLine(p.HasFlag(Permissions.Delete));       // False

class User
{
    [JsonPropertyName("user_name")]
    public string UserName { get; set; }
}

[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
public class AuthorAttribute : Attribute
{
    public string Name { get; }
    public AuthorAttribute(string name) => Name = name;
}

[Author("Mate")]
class Report { }`
      },
      explain: [
        { l: "6-7", en: "Using Add still compiles but shows a warning with our message.", ka: "Add-ის გამოყენება ისევ კომპილირდება, მაგრამ ჩვენი შეტყობინებით გაფრთხილებას აჩვენებს." },
        { l: "9-10", en: "`true` turns the warning into a compile error.", ka: "`true` გაფრთხილებას კომპილაციის შეცდომად აქცევს." },
        { l: "14-15", en: "Calls to Log disappear in Release builds.", ka: "Log-ის გამოძახებები Release build-ში ქრება." },
        { l: "18-23", en: "[Flags]: combine with `|`, check with HasFlag.", ka: "[Flags]: `|`-ით გაერთიანება, HasFlag-ით შემოწმება." },
        { l: "27-28", en: "In JSON this property is called \"user_name\".", ka: "JSON-ში ეს property „user_name“-ად იწოდება." },
        { l: "31-36", en: "A custom attribute: inherits Attribute; usable on classes and methods.", ka: "custom ატრიბუტი: Attribute-ს მემკვიდრეობს; კლასებსა და მეთოდებზე გამოიყენება." },
        { l: "38", en: "Using it: the \"Attribute\" suffix is dropped.", ka: "გამოყენება: სუფიქსი „Attribute“ გამოიტოვება." }
      ],
      practice: [
        {
          task: { en: "Mark an old method `GetData()` as obsolete with the message \"Use GetDataAsync\".", ka: "ძველი მეთოდი `GetData()` მონიშნე obsolete-ად შეტყობინებით „Use GetDataAsync“." },
          solution: { lang: "cs", src: `[Obsolete("Use GetDataAsync")]
public string GetData() => "old";` }
        },
        {
          task: { en: "Create a [Flags] enum `Days` and store \"Monday and Friday\" in one variable.", ka: "შექმენი [Flags] enum `Days` და ერთ ცვლადში შეინახე „Monday and Friday“." },
          solution: { lang: "cs", src: `[Flags]
enum Days { None = 0, Monday = 1, Tuesday = 2, Wednesday = 4, Thursday = 8, Friday = 16 }
Days d = Days.Monday | Days.Friday;
Console.WriteLine(d); // Monday, Friday` }
        },
        {
          task: { en: "Make a custom `[Version(\"1.2\")]` attribute usable only on classes and put it on a class.", ka: "შექმენი custom `[Version(\"1.2\")]` ატრიბუტი, გამოსაყენებელი მხოლოდ კლასებზე, და კლასზე დაადე." },
          solution: { lang: "cs", src: `[AttributeUsage(AttributeTargets.Class)]
public class VersionAttribute : Attribute
{
    public string Number { get; }
    public VersionAttribute(string number) => Number = number;
}

[Version("1.2")]
class PaymentService { }` }
        }
      ],
      tips: [
        { t: "do", en: "Use [Obsolete] instead of deleting a method others still use: it gives them time to switch.", ka: "იმ მეთოდის წაშლის ნაცვლად, რომელსაც სხვები ჯერ იყენებენ, [Obsolete] გამოიყენე: დროს აძლევს გადასასვლელად." },
        { t: "dont", en: "[Flags] enum values that aren't powers of two (1, 2, 3) mix up badly.", ka: "[Flags] enum-ის მნიშვნელობები, რომლებიც 2-ის ხარისხები არ არის (1, 2, 3), არასწორად ერევა." },
        { t: "note", en: "ASP.NET is full of attributes: [HttpGet], [Route], [Authorize], [ApiController]…", ka: "ASP.NET ატრიბუტებით სავსეა: [HttpGet], [Route], [Authorize], [ApiController]…" }
      ],
      quiz: [
        { q: { en: "What is an attribute?", ka: "რა არის ატრიბუტი?" }, a: [{ en: "Metadata in [ ] attached to code", ka: "კოდზე მიმაგრებული მეტამონაცემი [ ]-ში" }, { en: "A kind of variable", ka: "ცვლადის სახეობა" }], c: 0, why: { en: "Read by the compiler or libraries.", ka: "კომპილატორი ან ბიბლიოთეკები კითხულობს." } },
        { q: { en: "`[Obsolete(\"msg\", true)]` causes…", ka: "`[Obsolete(\"msg\", true)]` იწვევს…" }, a: [{ en: "a compile error when used", ka: "გამოყენებისას კომპილაციის შეცდომას" }, { en: "only a warning", ka: "მხოლოდ გაფრთხილებას" }], c: 0, why: { en: "true = error.", ka: "true = შეცდომა." } },
        { q: { en: "A custom attribute class must inherit from…", ka: "custom ატრიბუტის კლასი უნდა იმემკვიდრებდეს…" }, a: ["Attribute", "Exception", "object only"], c: 0, why: { en: "System.Attribute.", ka: "System.Attribute." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/reflection-and-attributes/" }]
    },

    /* ---------------------------------------------------- 40 */
    {
      id: "validation",
      title: { en: "Data annotations and Validator", ka: "Data annotation-ები და Validator" },
      from: { en: "Lecture 21", ka: "ლექცია 21" },
      keywords: "data annotations Required EmailAddress Range StringLength MinLength MaxLength RegularExpression Phone Url Compare Validator TryValidateObject ValidationContext ValidationResult",
      theory: {
        en: [
          "**Data annotations** (`System.ComponentModel.DataAnnotations`) are validation attributes on properties:\n- `[Required(ErrorMessage = \"…\")]`\n- `[EmailAddress]`, `[Phone]`, `[Url]`\n- `[Range(18, 100)]`\n- `[StringLength(20, MinimumLength = 3)]`, `[MinLength(8)]`, `[MaxLength(50)]`\n- `[RegularExpression(@\"^5\\d{8}$\")]`: a Georgian mobile number (5 + 8 digits)\n- `[Compare(\"Password\")]`: must equal another property",
          "In a console app we check them by hand with `Validator.TryValidateObject(user, new ValidationContext(user), results, validateAllProperties: true)`. It returns `true`/`false` and fills `results` (a `List<ValidationResult>`) with every error; print `r.ErrorMessage`.",
          "In ASP.NET the same attributes are checked **automatically** for every request, and the errors go back to the front-end (just like Angular's form validators)."
        ],
        ka: [
          "**Data annotation-ები** (`System.ComponentModel.DataAnnotations`) property-ებზე დასმული ვალიდაციის ატრიბუტებია:\n- `[Required(ErrorMessage = \"…\")]`\n- `[EmailAddress]`, `[Phone]`, `[Url]`\n- `[Range(18, 100)]`\n- `[StringLength(20, MinimumLength = 3)]`, `[MinLength(8)]`, `[MaxLength(50)]`\n- `[RegularExpression(@\"^5\\d{8}$\")]`: ქართული მობილურის ნომერი (5 + 8 ციფრი)\n- `[Compare(\"Password\")]`: სხვა property-ს უნდა უდრიდეს",
          "კონსოლის აპლიკაციაში მათ ხელით ვამოწმებთ: `Validator.TryValidateObject(user, new ValidationContext(user), results, validateAllProperties: true)`. აბრუნებს `true`/`false`-ს და `results`-ს (`List<ValidationResult>`) ყველა შეცდომით ავსებს; ბეჭდავ `r.ErrorMessage`-ს.",
          "ASP.NET-ში იგივე ატრიბუტები ყოველ მოთხოვნაზე **ავტომატურად** მოწმდება და შეცდომები front-end-ს უბრუნდება (ზუსტად Angular-ის ფორმის ვალიდატორებივით)."
        ]
      },
      code: {
        lang: "cs",
        src: `using System.ComponentModel.DataAnnotations;

class RegisterUser
{
    [Required(ErrorMessage = "Name is required")]
    [StringLength(20, MinimumLength = 3, ErrorMessage = "Name: 3-20 characters")]
    public string Name { get; set; }

    [Required, EmailAddress(ErrorMessage = "Invalid email")]
    public string Email { get; set; }

    [Range(18, 100, ErrorMessage = "Age must be 18-100")]
    public int Age { get; set; }

    [RegularExpression(@"^5\\d{8}$", ErrorMessage = "Phone: 5XXXXXXXX")]
    public string Phone { get; set; }

    [Required, MinLength(8, ErrorMessage = "Password: at least 8 characters")]
    public string Password { get; set; }

    [Compare("Password", ErrorMessage = "Passwords don't match")]
    public string ConfirmPassword { get; set; }
}

var user = new RegisterUser
{
    Name = "Al", Email = "not-an-email", Age = 15,
    Phone = "599123", Password = "123", ConfirmPassword = "321"
};

var results = new List<ValidationResult>();
bool isValid = Validator.TryValidateObject(user, new ValidationContext(user), results, validateAllProperties: true);

if (!isValid)
{
    foreach (ValidationResult r in results)
        Console.WriteLine($"❌ {r.ErrorMessage}");
}`
      },
      explain: [
        { l: "5-7", en: "Two rules on one property: required and 3–20 characters.", ka: "ორი წესი ერთ property-ზე: სავალდებულო და 3–20 სიმბოლო." },
        { l: "9", en: "Several attributes in one bracket, separated by commas.", ka: "რამდენიმე ატრიბუტი ერთ ფრჩხილში, მძიმეებით." },
        { l: "15", en: "Regex: starts with 5, then exactly 8 digits.", ka: "Regex: იწყება 5-ით, შემდეგ ზუსტად 8 ციფრი." },
        { l: "21", en: "Compare: must equal the Password property.", ka: "Compare: Password property-ს უნდა უდრიდეს." },
        { l: "31-32", en: "Run every rule; errors are collected in `results`.", ka: "ყველა წესის შემოწმება; შეცდომები `results`-ში გროვდება." },
        { l: "34-38", en: "Print each error message.", ka: "თითოეული შეცდომის შეტყობინების ბეჭდვა." }
      ],
      practice: [
        {
          task: { en: "Add validation to `Product`: Name required (max 50), Price in range 0.01–10000.", ka: "დაამატე ვალიდაცია `Product`-ზე: Name სავალდებულო (მაქს. 50), Price დიაპაზონში 0.01–10000." },
          solution: { lang: "cs", src: `class Product
{
    [Required, MaxLength(50)]
    public string Name { get; set; }
    [Range(0.01, 10000)]
    public decimal Price { get; set; }
}` }
        },
        {
          task: { en: "Write a generic `static List<string> Validate(object obj)` that returns all error messages.", ka: "დაწერე generic `static List<string> Validate(object obj)`, რომელიც ყველა შეცდომის შეტყობინებას აბრუნებს." },
          solution: { lang: "cs", src: `static List<string> Validate(object obj)
{
    var results = new List<ValidationResult>();
    Validator.TryValidateObject(obj, new ValidationContext(obj), results, true);
    return results.Select(r => r.ErrorMessage).ToList();
}` }
        },
        {
          task: { en: "Registration loop: read the fields from the console, validate, and if there are errors print them in red and ask again; when valid, save the user to users.json.", ka: "რეგისტრაციის ციკლი: ველები კონსოლიდან წაიკითხე, დაავალიდირე, შეცდომების შემთხვევაში წითლად დაბეჭდე და თავიდან იკითხე; სწორის შემთხვევაში მომხმარებელი users.json-ში შეინახე." },
          solution: { lang: "cs", src: `while (true)
{
    var u = new RegisterUser();
    Console.Write("Name: "); u.Name = Console.ReadLine();
    Console.Write("Email: "); u.Email = Console.ReadLine();
    Console.Write("Age: "); int.TryParse(Console.ReadLine(), out int age); u.Age = age;
    // … other fields
    List<string> errors = Validate(u);
    if (errors.Count == 0)
    {
        File.WriteAllText("users.json", JsonSerializer.Serialize(u));
        break;
    }
    Console.ForegroundColor = ConsoleColor.Red;
    errors.ForEach(e => Console.WriteLine(e));
    Console.ResetColor();
}` }
        }
      ],
      tips: [
        { t: "do", en: "Always pass `validateAllProperties: true`, otherwise only [Required] is checked.", ka: "ყოველთვის გადაეცი `validateAllProperties: true`, თორემ მხოლოდ [Required] მოწმდება." },
        { t: "dont", en: "Front-end validation alone isn't enough: the back-end must check too.", ka: "მხოლოდ front-end ვალიდაცია საკმარისი არ არის: back-end-მაც უნდა შეამოწმოს." },
        { t: "note", en: "In a verbatim string `@\"…\"` the backslash isn't an escape: `@\"^5\\d{8}$\"`.", ka: "verbatim სტრინგში `@\"…\"` backslash ეკრანირება არ არის: `@\"^5\\d{8}$\"`." }
      ],
      quiz: [
        { q: { en: "Which attribute limits a number to a range?", ka: "რომელი ატრიბუტი ზღუდავს რიცხვს დიაპაზონით?" }, a: ["[Range]", "[StringLength]", "[Compare]"], c: 0, why: { en: "[Range(min, max)].", ka: "[Range(min, max)]." } },
        { q: { en: "What does `Validator.TryValidateObject` return?", ka: "რას აბრუნებს `Validator.TryValidateObject`?" }, a: [{ en: "bool, and it fills the results list", ka: "bool-ს და results სიას ავსებს" }, { en: "an exception", ka: "exception-ს" }], c: 0, why: { en: "Errors go into results.", ka: "შეცდომები results-ში ხვდება." } },
        { q: { en: "`[Compare(\"Password\")]` checks that…", ka: "`[Compare(\"Password\")]` ამოწმებს, რომ…" }, a: [{ en: "the value equals the Password property", ka: "მნიშვნელობა Password property-ს უდრის" }, { en: "the password is strong", ka: "პაროლი ძლიერია" }], c: 0, why: { en: "Typical for ConfirmPassword.", ka: "ტიპურია ConfirmPassword-ისთვის." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/api/system.componentmodel.dataannotations" }]
    },

    /* ---------------------------------------------------- 41 */
    {
      id: "async",
      title: { en: "async / await", ka: "async / await" },
      from: { en: "Extra topic (from the official docs)", ka: "დამატებითი თემა (ოფიციალური დოკუმენტაციიდან)" },
      keywords: "async await Task Task<T> Task.Delay HttpClient GetStringAsync ReadAllTextAsync WhenAll non-blocking",
      theory: {
        en: [
          "Some operations are slow: reading a file, querying a database, calling an API. If the program just waits, it's **blocked**. With `async`/`await` the program can do other work while waiting.",
          "An async method returns `Task` (no value) or `Task<T>` (a value of type T), and its name ends with **Async** by convention. Inside it, `await` waits for another async operation **without blocking**.",
          "Examples: `await Task.Delay(1000)` (wait 1 second), `await File.ReadAllTextAsync(path)`, `await httpClient.GetStringAsync(url)`. `Task.WhenAll(t1, t2)` runs several tasks at the same time and waits for all of them.",
          "It's the same idea as `async/await` in JavaScript (Promise ≈ Task). In ASP.NET almost every controller method and database call is async."
        ],
        ka: [
          "ზოგი ოპერაცია ნელია: ფაილის წაკითხვა, ბაზაზე მოთხოვნა, API-ის გამოძახება. თუ პროგრამა უბრალოდ ელოდება, ის **იბლოკება**. `async`/`await`-ით პროგრამას ლოდინისას სხვა საქმის კეთება შეუძლია.",
          "async მეთოდი აბრუნებს `Task`-ს (მნიშვნელობის გარეშე) ან `Task<T>`-ს (T ტიპის მნიშვნელობა), და მისი სახელი შეთანხმებით **Async**-ით მთავრდება. მის შიგნით `await` სხვა async ოპერაციას **დაბლოკვის გარეშე** ელოდება.",
          "მაგალითები: `await Task.Delay(1000)` (1 წამის ლოდინი), `await File.ReadAllTextAsync(path)`, `await httpClient.GetStringAsync(url)`. `Task.WhenAll(t1, t2)` რამდენიმე task-ს ერთდროულად უშვებს და ყველას ელოდება.",
          "ეს იგივე იდეაა, რაც `async/await` JavaScript-ში (Promise ≈ Task). ASP.NET-ში თითქმის ყველა controller-ის მეთოდი და ბაზის გამოძახება async-ია."
        ]
      },
      code: {
        lang: "cs",
        src: `using System.Diagnostics;

static async Task<string> DownloadAsync(string name, int ms)
{
    Console.WriteLine($"Start {name}");
    await Task.Delay(ms);                  // simulates a slow operation
    Console.WriteLine($"Done {name}");
    return $"{name} data";
}

var watch = Stopwatch.StartNew();

// one after another: ~3 seconds
string a = await DownloadAsync("users", 1000);
string b = await DownloadAsync("products", 2000);

// at the same time: ~2 seconds
Task<string> t1 = DownloadAsync("orders", 1000);
Task<string> t2 = DownloadAsync("reviews", 2000);
string[] both = await Task.WhenAll(t1, t2);

Console.WriteLine($"{watch.ElapsedMilliseconds} ms");

await File.WriteAllTextAsync("note.txt", "saved asynchronously");
string text = await File.ReadAllTextAsync("note.txt");

using HttpClient http = new HttpClient();
string json = await http.GetStringAsync("https://jsonplaceholder.typicode.com/todos/1");
Console.WriteLine(json);`
      },
      explain: [
        { l: "3", en: "async + Task<string>: will eventually return a string.", ka: "async + Task<string>: საბოლოოდ string-ს დააბრუნებს." },
        { l: "6", en: "await waits without blocking the thread.", ka: "await ელოდება thread-ის დაბლოკვის გარეშე." },
        { l: "14-15", en: "Awaiting one by one: the times add up.", ka: "სათითაოდ ლოდინი: დროები იკრიბება." },
        { l: "18-20", en: "Start both first, then await them together: only the longest time counts.", ka: "ჯერ ორივე გაუშვი, შემდეგ ერთად დაელოდე: მხოლოდ ყველაზე გრძელი დრო ითვლება." },
        { l: "24-25", en: "Async versions of the File helpers.", ka: "File დამხმარეების async ვერსიები." },
        { l: "27-28", en: "Call a real API asynchronously.", ka: "ნამდვილი API-ის ასინქრონული გამოძახება." }
      ],
      practice: [
        {
          task: { en: "Write `async Task CountdownAsync(int from)` that prints from..1 with a 1-second pause.", ka: "დაწერე `async Task CountdownAsync(int from)`, რომელიც from..1-ს 1 წამიანი პაუზით ბეჭდავს." },
          solution: { lang: "cs", src: `static async Task CountdownAsync(int from)
{
    for (int i = from; i >= 1; i--)
    {
        Console.WriteLine(i);
        await Task.Delay(1000);
    }
}
await CountdownAsync(3);` }
        },
        {
          task: { en: "Rewrite the contacts load/save with ReadAllTextAsync / WriteAllTextAsync.", ka: "კონტაქტების ჩატვირთვა/შენახვა ReadAllTextAsync / WriteAllTextAsync-ით გადაწერე." },
          solution: { lang: "cs", src: `static async Task<List<Contact>> LoadAsync(string path) =>
    File.Exists(path)
        ? JsonSerializer.Deserialize<List<Contact>>(await File.ReadAllTextAsync(path))
        : new List<Contact>();

static async Task SaveAsync(string path, List<Contact> list) =>
    await File.WriteAllTextAsync(path, JsonSerializer.Serialize(list));` }
        },
        {
          task: { en: "Fetch todos 1, 2 and 3 from jsonplaceholder at the same time with Task.WhenAll and print each length.", ka: "jsonplaceholder-იდან todos 1, 2 და 3 ერთდროულად ჩამოტვირთე Task.WhenAll-ით და თითოეულის სიგრძე დაბეჭდე." },
          solution: { lang: "cs", src: `using HttpClient http = new HttpClient();
var tasks = new[] { 1, 2, 3 }
    .Select(id => http.GetStringAsync($"https://jsonplaceholder.typicode.com/todos/{id}"));
string[] results = await Task.WhenAll(tasks);
foreach (string r in results) Console.WriteLine(r.Length);` }
        }
      ],
      tips: [
        { t: "do", en: "End async method names with Async and return Task / Task<T>.", ka: "async მეთოდის სახელი Async-ით დაასრულე და Task / Task<T> დააბრუნე." },
        { t: "dont", en: "Avoid `async void` (except event handlers): errors can't be caught.", ka: "`async void`-ს მოერიდე (event handler-ების გარდა): შეცდომების დაჭერა შეუძლებელია." },
        { t: "note", en: "`.Result` or `.Wait()` blocks and can deadlock: use await instead.", ka: "`.Result` ან `.Wait()` ბლოკავს და შეიძლება deadlock გამოიწვიოს: ნაცვლად await გამოიყენე." }
      ],
      quiz: [
        { q: { en: "What does an async method that returns an int declare?", ka: "რას აცხადებს async მეთოდი, რომელიც int-ს აბრუნებს?" }, a: ["Task<int>", "int", "async int"], c: 0, why: { en: "The value comes wrapped in a Task.", ka: "მნიშვნელობა Task-შია შეფუთული." } },
        { q: { en: "What does `await` do?", ka: "რას აკეთებს `await`?" }, a: [{ en: "Waits for a task without blocking", ka: "task-ს ელოდება დაბლოკვის გარეშე" }, { en: "Stops the program", ka: "პროგრამას აჩერებს" }], c: 0, why: { en: "The thread is free meanwhile.", ka: "ამ დროს thread თავისუფალია." } },
        { q: { en: "Two 1-second tasks with Task.WhenAll take about…", ka: "ორი 1-წამიანი task Task.WhenAll-ით დაახლოებით…" }, a: [{ en: "1 second", ka: "1 წამი" }, { en: "2 seconds", ka: "2 წამი" }], c: 0, why: { en: "They run at the same time.", ka: "ერთდროულად სრულდება." } }
      ],
      links: [{ t: "Microsoft Learn", u: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/" }]
    }
  ]
});
