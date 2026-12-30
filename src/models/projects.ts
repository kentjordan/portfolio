import type { Project } from "@/types/projects";

import PahaposWebsite from "@/assets/work/pahapos/website.webp";
import LaSearchAdmin from "@/assets/work/lasearch/admin.webp";
import LaSearchChatSources from "@/assets/work/lasearch/chat-sources.webp";
import LaSearchChat from "@/assets/work/lasearch/chat.webp";
import LaSearchFilter from "@/assets/work/lasearch/filter.webp";
import LaSearchInsights from "@/assets/work/lasearch/insights.webp";
import LaSearchPapers from "@/assets/work/lasearch/papers.webp";
import LaSearchSearch from "@/assets/work/lasearch/search.webp";
import PahaposHome from "@/assets/work/pahapos/app-home.webp";
import PahaposOrder from "@/assets/work/pahapos/app-order.webp";
import PahaposPasugo from "@/assets/work/pahapos/app-pasugo.webp";
import WolabDiff from "@/assets/work/wolab/diff.webp";
import WolabChart from "@/assets/work/wolab/chart.webp";
import WolabSpreadsheet from "@/assets/work/wolab/spreadsheet.webp";
import WolabDatabase from "@/assets/work/wolab/database.webp";
import WolabNewProject from "@/assets/work/wolab/new-project.webp";
import KleenerCleanup from "@/assets/work/kleener/smart-cleanup.webp";
import KleenerOverview from "@/assets/work/kleener/overview.webp";
import KleenerAnalyzer from "@/assets/work/kleener/analyzer.webp";
import KleenerDuplicates from "@/assets/work/kleener/duplicates.webp";
import KleenerApplications from "@/assets/work/kleener/applications.webp";
import CliembLogin from "@/assets/work/cliemb/admin-login.webp";
import CliembEmergency from "@/assets/work/cliemb/app-emergency.webp";
import CliembLevels from "@/assets/work/cliemb/app-levels.webp";
import GoExploreHome from "@/assets/work/go-explore/home.webp";
import GoExploreInterests from "@/assets/work/go-explore/interests.webp";
import GoExploreFestivals from "@/assets/work/go-explore/festivals.webp";
import PeachTreeHome from "@/assets/work/ptd/home.webp";
import PeachTreeAddProject from "@/assets/work/ptd/add-project.webp";
import SentProfile from "@/assets/work/sent/profile.webp";
import SentNewMessage from "@/assets/work/sent/new-message.webp";
import SentUpdatePost from "@/assets/work/sent/update-post.webp";
import KabsahiCart from "@/assets/work/kabsahi-cart/cart.webp";
import KabsahiHome from "@/assets/work/kabsahi-cart/home.webp";
import BinarySearchOriginal from "@/assets/work/bs-visualizer/original.webp";
import Calculator from "@/assets/work/calculator/order-of-operations.webp";
import CovidStart from "@/assets/work/covid-tracker/start-and-world.webp";
import CovidQuestions from "@/assets/work/covid-tracker/questions-and-countries.webp";
import SentimentNegative from "@/assets/work/sentiment-analysis/negative.webp";
import SentimentPositive from "@/assets/work/sentiment-analysis/positive.webp";
import RegressionOriginal from "@/assets/work/lr-visualizer/original.webp";
import DigitsGuess from "@/assets/work/digits-classification/guess.webp";

/**
 * Every project with a page at /works/<id>. "Next project" at the bottom of a
 * page follows this order and wraps around. The cards on the home page are
 * written by hand in src/components/home/work.tsx and ai.tsx.
 */
export const projects: Project[] = [
    {
        id: "pahapos",
        name: "Pahapos",
        title: "Pahapos, a local food delivery app",
        ground: "#d32f2f",
        ink: "#ffffff",
        lead: "A local food delivery app, live on the App Store and Google Play.",
        when: "January 2026 to present",
        kind: "Startup, web app and mobile app",
        stack: "Flutter, PostgreSQL, PostGIS",
        first: "It started as a web app, so my office mates could order their lunch.",
        story: "When the web app couldn’t handle notifications, I brought in co-founder Franz Dela Victoria to develop the app in Flutter, and recruited Michael Perry to lead operations and marketing. I built the web app and the merchant portal. Today people order from more than 90 merchants in Bacolod, La Carlota, Hinigaran, and Himamaylan. Pasugo covers errands too: Pabili buys what you need from any store, and Padala delivers documents, gifts, and packages to another barangay or town.",
        live: { href: "https://www.pahapos.com", label: "Visit pahapos.com" },
        links: [
            { label: "App Store", href: "https://apps.apple.com/us/app/pahapos/id6813884566" },
            { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.qsp.pahapos" },
        ],
        top: { src: PahaposWebsite, alt: "Pahapos website with search, Pabili and Padala errands, popular spots, and drinks" },
        phones: [
            { src: PahaposHome, alt: "Pahapos app home screen with nearby restaurants in Hinigaran" },
            { src: PahaposOrder, alt: "Pahapos app screen for ordering Ensaladang Talong" },
            { src: PahaposPasugo, alt: "Pahapos app screen for Pasugo errands, Pabili and Padala" },
        ],
    },
    {
        id: "wolab",
        name: "wolab",
        title: "wolab, an AI data workspace for Mac",
        ground: "#131417",
        ink: "#f5f5f7",
        lead: "An agentic-first working environment for data, made for Mac.",
        when: "December 2026 to present",
        kind: "Mac app",
        stack: "Tauri, Rust, React, TypeScript, Python, DuckDB, Monaco, Claude Agent SDK",
        first: "Your notebooks, your data files, and Claude Code, working together in one app.",
        story: "Ask Claude Code for a change and it edits the notebook for you. Every change shows up as a diff, so you accept what you like and revert what you don’t. Charts pop out into their own window, Excel files keep their formats and formulas, and SQLite and DuckDB databases open with SQL. One click starts a new project, with Python and Jupyter already set up.",
        live: { href: "https://github.com/kentjordan/wolab", label: "View on GitHub" },
        top: { src: WolabDiff, alt: "wolab with a notebook open and Claude Code changes shown as a diff with Accept and Revert" },
        more: [
            { src: WolabChart, alt: "wolab chart opened in its own window" },
            { src: WolabSpreadsheet, alt: "wolab showing an Excel spreadsheet" },
            { src: WolabDatabase, alt: "wolab database viewer with a SQL query" },
            { src: WolabNewProject, alt: "wolab dialog for starting a new project" },
        ],
    },
    {
        id: "kleener",
        name: "Kleener",
        title: "Kleener, a free disk cleaner for Mac",
        ground: "#cfe2fb",
        ink: "#1d1d1f",
        lead: "See what’s taking up space on your Mac, and safely get it back.",
        when: "December 2026 to present",
        kind: "Mac app, free and open source",
        stack: "Tauri, Rust, React, TypeScript, Tailwind CSS",
        first: "Every number you see comes from a real scan of your Mac.",
        story: "Kleener finds caches, logs, leftovers from apps you removed, duplicates, large files, and what is sitting in the Trash. Nothing is removed until you review it, and the app never connects to the internet. It is free and open source under the MIT license, for Macs with Apple silicon.",
        live: { href: "https://github.com/kentjordan/kleener", label: "View on GitHub" },
        top: { src: KleenerCleanup, alt: "Kleener Smart Cleanup showing 5.1 gigabytes of space to recover" },
        more: [
            { src: KleenerOverview, alt: "Kleener overview of what is using the disk" },
            { src: KleenerAnalyzer, alt: "Kleener disk analyzer" },
            { src: KleenerDuplicates, alt: "Kleener list of duplicate files" },
            { src: KleenerApplications, alt: "Kleener list of installed apps" },
        ],
    },
    {
        id: "cliemb",
        name: "CLIEMB",
        title: "CLIEMB, a campus clinic emergency app",
        ground: "#8c0f07",
        ink: "#ffffff",
        lead: "One tap tells the campus clinic who needs help, where, and how urgently, in real time.",
        when: "January to May 2024",
        kind: "Web app and mobile app",
        stack: "Next.js, React, Tailwind CSS, NestJS, Socket.IO, PostgreSQL, TypeScript, NGINX",
        first: "In an emergency, every minute spent asking who and where is a minute lost.",
        story: "Built for a clinic at Batangas State University, CLIEMB lets students, professors, and staff call for help at the press of a button. The clinic’s live dashboard instantly shows the severity, room and floor, equipment needed, and even a photo, so staff know how fast to move, where to go, and what to bring. I delivered all of it, from the mobile app to the clinic dashboard and the real-time backend.",
        quote: {
            text: "Kuya Kent did an excellent job on our project because he exceeded our expectations and even gave some suggestions to enhance the user interface. He clearly explained his plan for developing the program and always kept us informed about its progress.",
            by: "Maria De Castro, client",
        },
        top: { src: CliembLogin, alt: "CLIEMB admin login over a photo of the Batangas State University campus" },
        phones: [
            { src: CliembEmergency, alt: "CLIEMB app screen with one large red emergency button" },
            { src: CliembLevels, alt: "CLIEMB app screen listing emergency levels" },
        ],
    },
    {
        id: "go-explore",
        name: "Go Explore Batangas",
        title: "Go Explore Batangas, a local travel guide",
        ground: "#1d1d1f",
        ink: "#f5f5f7",
        lead: "Your guide to the best of Batangas: beaches, resorts, nature trips, and festivals all year round.",
        when: "August to December 2023",
        kind: "Web app",
        stack: "PostgreSQL, TypeScript",
        first: "Batangas is packed with beaches, resorts, and festivals, and Go Explore puts them all in one place.",
        story: "Built for a team at STI College Lipa. Destinations are sorted by interest, with a month-by-month festival calendar and favorites for planning the next trip. I built the backend that powers it, from accounts and ratings to the analytics that show admins which destinations travelers love most, then took the entire platform live. The team passed their capstone with it.",
        quote: {
            text: "Hello Sir Kent Jordan. Thank You for being a developer po ng aming capstone project. Solid po yung naging website namin and naipasa po namin yung aming capstone. Thank You po again.",
            by: "Joshua Yabyabin, client",
        },
        top: { src: GoExploreHome, alt: "Go Explore home page with a carousel of Batangas places" },
        more: [
            { src: GoExploreInterests, alt: "Go Explore page listing resorts by interest" },
            { src: GoExploreFestivals, alt: "Go Explore festival calendar with a month filter" },
        ],
    },
    {
        id: "ptd",
        name: "Peach Tree Designs",
        title: "Peach Tree Designs, a studio site and CMS",
        ground: "#1b4332",
        ink: "#ffffff",
        lead: "A self-managed portfolio for a US level-design studio, so new work goes live without waiting on a developer.",
        when: "July 2023",
        kind: "Web app",
        stack: "Next.js, Tailwind CSS, PostgreSQL, TypeScript, Docker",
        first: "Peach Tree Designs crafts detailed game worlds, and their portfolio has to keep up with every new build.",
        story: "For this US-based studio, I built the content management system behind their site: a private admin panel where the team adds a project with its image and write-up, plus the backend that publishes it straight to their portfolio. No code, no back-and-forth with a developer, just a showcase that grows as fast as they create.",
        top: { src: PeachTreeHome, alt: "Peach Tree Designs home page over a castle and a dragon built from blocks" },
        more: [
            { src: PeachTreeAddProject, alt: "Peach Tree Designs admin panel with a form for adding a project" },
        ],
    },
    {
        id: "sent",
        name: "Sent",
        title: "Sent, a social app with real-time chat",
        ground: "#f5f5f7",
        ink: "#1d1d1f",
        lead: "Follow friends, share what’s on your mind, and chat in real time, all in one clean social app.",
        when: "December 2023 to June 2024",
        kind: "Web app",
        stack: "Next.js, Tailwind CSS, NestJS, PostgreSQL, TypeScript",
        first: "Sent is a social platform built around real conversations.",
        story: "Find people, follow them, share posts, and jump into a real-time chat where messages arrive the moment they’re sent. I designed and built every layer myself, from the interface to the server and database, then launched it to real users, who signed up, followed each other, and started posting. It’s proof I can take a product with live, interactive features from idea to launch on my own.",
        live: { href: "https://sent-beta.vercel.app/" },
        top: { src: SentProfile, alt: "Sent profile page with a first post" },
        more: [
            { src: SentNewMessage, alt: "Sent inbox with a new message search" },
            { src: SentUpdatePost, alt: "Sent dialog for updating a post" },
        ],
    },
    {
        id: "kabsahi-cart",
        name: "Kabsahi Cart",
        title: "Kabsahi Cart, a restaurant ordering concept",
        ground: "#a00053",
        ink: "#ffffff",
        lead: "A concept ordering experience that takes hungry customers from craving to checkout in a few clicks.",
        when: "January to February 2023",
        kind: "Web app concept",
        stack: "Next.js, Tailwind CSS, TypeScript",
        first: "Every extra step in an online order is a chance for a hungry customer to give up.",
        story: "This concept for Kabsahi, a restaurant serving Arabian and Filipino favorites, keeps the path short: choose delivery or pickup, browse best sellers and the full menu, save favorites, and fine-tune the cart with a running subtotal. The cart stays in sync across the whole page as you go, the kind of smooth experience that turns first orders into repeat ones.",
        // "devlopment" is how the deployed site's address is spelled.
        live: { href: "https://kabsahi-devlopment.vercel.app/" },
        top: { src: KabsahiCart, alt: "Kabsahi order page with the cart open and two meals inside" },
        more: [
            { src: KabsahiHome, alt: "Kabsahi home page asking for delivery or pickup" },
        ],
    },
    {
        id: "bs-visualizer",
        name: "Binary Search Visualizer",
        title: "Binary Search Visualizer, step by step",
        ground: "#000000",
        ink: "#f5f5f7",
        lead: "Watch binary search close in on any number by cutting the list in half at every step.",
        when: "September 2022",
        kind: "Web app",
        stack: "React, TypeScript",
        first: "Finding one item among a million sorted ones takes about 20 steps instead of up to a million.",
        story: "This visualizer shows why: enter a number and follow the left, middle, and right markers as each comparison rules out half of what’s left, until the target is found. It turns one of the most important ideas in computer science into something you can understand at a glance.",
        live: { href: "https://kjordan-visualize.vercel.app/algorithms/searching/binary-search/demo" },
        top: "binary-search",
        more: [
            { src: BinarySearchOriginal, alt: "The original visualizer with a grid of numbers and left, middle, and right markers" },
        ],
    },
    {
        id: "calculator",
        name: "Calculator",
        title: "Calculator with order of operations",
        ground: "#f5f5f7",
        ink: "#1d1d1f",
        lead: "A distraction-free calculator that follows the order of operations, so 2 + 3 × 4 gives you 14, not 20.",
        when: "May to September 2021",
        kind: "Web app",
        stack: "Flutter",
        first: "Many basic calculators work strictly left to right, so they can quietly hand you the wrong answer.",
        story: "This one follows MDAS, handling multiplication and division before addition and subtraction, inside a clean interface with nothing to get in your way. It runs right in the browser from a single cross-platform codebase, the same approach that lets one app ship to the web, iOS, and Android.",
        live: { href: "https://calc-kjordan.vercel.app/" },
        top: { src: Calculator, alt: "Calculator showing 5 + 5 × 2 ÷ 2 equals 10" },
    },
    {
        id: "covid-tracker",
        name: "COVID 19 Data Tracker",
        title: "COVID 19 Data Tracker, an Android app",
        ground: "#1f5a2a",
        ink: "#ffffff",
        lead: "Global case counts, vaccine progress, and trusted health answers, all in one Android app.",
        when: "October 2020",
        kind: "Mobile app",
        stack: "Android",
        first: "During the pandemic, reliable COVID-19 information was spread across different sources.",
        story: "I built this Android app as a freshman to bring it together in one place: worldwide and Philippine case counts, country rankings, a vaccine tracker that follows candidates through each trial phase, and answers to common questions from the Department of Health. It’s where my habit of turning scattered public data into something clear and useful began.",
        top: { src: CovidStart, alt: "Two phones showing the app start screen and the world data with a vaccine tracker" },
        more: [
            { src: CovidQuestions, alt: "Three phones showing health questions, data sources, and country rankings" },
        ],
    },
    {
        id: "lasearch",
        name: "LaSearch AI",
        title: "LaSearch AI, a search engine for theses",
        ground: "#016630",
        ink: "#ffffff",
        lead: "Ask a question, and get an answer that links to the exact pages it came from.",
        when: "November 2025",
        kind: "Thesis, web app",
        stack: "Qwen3-235B, retrieval-augmented generation (RAG), RAGAS",
        first: "Students struggle with scattered files and keyword search, so we built a search that understands the question.",
        story: "LaSearch AI can expand your question into several related ones. Then it finds the papers that match and sums up what they say, and every point links to the page it came from, so you can check it. You can filter by year, field of study, publication type, and author, or chat with a single paper about its findings and gaps. Admins upload the papers, manage users, and read feedback. I led our group of four and coded the technical side. In April 2026 it won Best Thesis from the College of Computing Studies at the University of St. La Salle.",
        top: { src: LaSearchSearch, alt: "LaSearch AI with a question, five related questions, and an answer that cites the pages of each paper" },
        more: [
            { src: LaSearchInsights, alt: "LaSearch AI full answer, with applications, challenges, and a summary" },
            { src: LaSearchChat, alt: "LaSearch AI chat about the findings and gaps of one paper" },
            { src: LaSearchChatSources, alt: "LaSearch AI chat answer that ends with the pages it used" },
            { src: LaSearchPapers, alt: "LaSearch AI list of relevant papers with abstracts and authors" },
            { src: LaSearchFilter, alt: "LaSearch AI filter by year, field of study, publication type, and author" },
            { src: LaSearchAdmin, alt: "LaSearch AI admin page with the papers that were uploaded" },
        ],
    },
    {
        id: "sentiment-analysis",
        name: "Sentiment Analysis",
        title: "Sentiment Analysis, an NLP app in PyTorch",
        ground: "#0062ce",
        ink: "#ffffff",
        lead: "Type any sentence and an AI model tells you whether it sounds positive or negative.",
        when: "July 2024",
        kind: "AI and machine learning",
        stack: "Next.js, Tailwind CSS, FastAPI, PyTorch, pandas, NumPy, Jupyter, TypeScript, Python, Docker",
        first: "Is that comment happy or annoyed? This app answers in a click.",
        story: "Type any sentence and a model trained on Sentiment140, a large dataset of real tweets, labels it positive or negative. It was my first step into Natural Language Processing, and I took it all the way, from training the model to shipping it as a live app. It’s the same core idea behind tools that track customer feedback and brand sentiment at scale.",
        live: { href: "https://sentiment-analysis-kjordan.vercel.app/" },
        top: { src: SentimentNegative, alt: "The app labeling a sentence about Monday traffic as negative" },
        more: [
            { src: SentimentPositive, alt: "The app labeling a sentence as positive" },
        ],
    },
    {
        id: "lr-visualizer",
        name: "Linear Regression Visualizer",
        title: "Linear Regression Visualizer, step by step",
        ground: "#000000",
        ink: "#f5f5f7",
        lead: "See machine learning in action as gradient descent fits a line to the data, one step at a time.",
        when: "January to July 2024",
        kind: "AI and machine learning",
        stack: "HTML, Tailwind CSS, JavaScript",
        first: "Machine learning can feel like a black box, and this visualizer opens it up.",
        story: "Watch gradient descent nudge a regression line, step by step, until it settles on the best fit for the data, with the line’s equation shown right on the chart. I created it when I was first learning ML so I could see how a model actually learns, and now it does the same for anyone who watches.",
        live: { href: "https://visualize-linear-regression.vercel.app" },
        top: "gradient-descent",
        more: [
            { src: RegressionOriginal, alt: "The original visualizer with a fitted line and its equation" },
        ],
    },
    {
        id: "digits-classification",
        name: "Digits Classification",
        title: "Digits Classification, a neural network demo",
        ground: "#000000",
        ink: "#f5f5f7",
        lead: "Sketch any digit from 0 to 9 and watch a neural network read your handwriting.",
        when: "April 2024",
        kind: "AI and machine learning",
        stack: "Next.js, Tailwind CSS, FastAPI, TensorFlow, NumPy, TypeScript, Python",
        first: "No two people write a 7 the same way, which makes handwriting a classic challenge for computers.",
        story: "This app hands you a canvas: draw a digit, hit Guess, and a convolutional neural network trained on tens of thousands of real handwritten samples tells you what you wrote. I built it from scratch, from training the model to wiring it into a live app you can try in seconds.",
        live: { href: "https://digits-classification.vercel.app/" },
        top: { src: DigitsGuess, alt: "The app reading a hand-drawn 5 and guessing 5" },
    },
];
