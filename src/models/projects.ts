import type { Project } from "@/types/projects";
import { linearRegression, logisticRegression, neuralNetwork } from "@/models/ml-from-scratch-code";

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
import RegressionFalling from "@/assets/work/lr-visualizer/falling.webp";
import RegressionRising from "@/assets/work/lr-visualizer/rising.webp";
import DigitsGuess from "@/assets/work/digits-classification/guess.webp";
import AslAnswers from "@/assets/work/asl-recognition/answers.webp";
import AslTrainingCode from "@/assets/work/asl-recognition/training-code.webp";
import AslTrainingLog from "@/assets/work/asl-recognition/training-log.webp";
import AutoencoderCat from "@/assets/work/autoencoders/rebuilt.webp";
import AutoencoderNetwork from "@/assets/work/autoencoders/network.webp";
import AutoencoderTraining from "@/assets/work/autoencoders/training.webp";
import LegalityFeatures from "@/assets/work/legality/features.webp";
import LegalityHome from "@/assets/work/legality/app-home.webp";
import LegalityOffers from "@/assets/work/legality/offers.webp";
import LegalityWebsite from "@/assets/work/legality/website.webp";
import ScratchCost from "@/assets/work/ml-from-scratch/cost.webp";
import ScratchLinear from "@/assets/work/ml-from-scratch/linear.webp";
import ScanDishHome from "@/assets/work/scandish/app-home.webp";
import ScanDishLogin from "@/assets/work/scandish/app-login.webp";
import ScanDishRecipe from "@/assets/work/scandish/app-recipe.webp";
import ScanDishSignup from "@/assets/work/scandish/app-signup.webp";
import ScanDishTrainingCode from "@/assets/work/scandish/training-code.webp";
import ScanDishTrainingLog from "@/assets/work/scandish/training-log.webp";
import ScanDishCover from "@/assets/work/scandish/cover.webp";
import StockChart from "@/assets/work/stock-forecasting/chart.webp";
import StockModel from "@/assets/work/stock-forecasting/model.webp";
import StockPrices from "@/assets/work/stock-forecasting/prices.webp";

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
        id: "digits-classification",
        name: "Digits Classification",
        title: "Digits Classification, a neural network demo",
        ground: "#000000",
        ink: "#f5f5f7",
        lead: "Sketch any digit from 0 to 9 and watch a neural network read your handwriting.",
        when: "April 2024",
        kind: "Machine learning",
        stack: "Next.js, Tailwind CSS, FastAPI, TensorFlow, NumPy, TypeScript, Python",
        first: "No two people write a 7 the same way, which makes handwriting a classic challenge for computers.",
        story: "This app hands you a canvas: draw a digit, hit Guess, and a convolutional neural network trained on tens of thousands of real handwritten samples tells you what you wrote. I built it from scratch, from training the model to wiring it into a live app you can try in seconds.",
        live: { href: "https://digits-classification.vercel.app/" },
        top: { src: DigitsGuess, alt: "The app reading a hand-drawn 5 and guessing 5" },
    },
    {
        id: "lr-visualizer",
        name: "Linear Regression Visualizer",
        title: "Linear Regression Visualizer, step by step",
        ground: "#000000",
        ink: "#f5f5f7",
        lead: "See machine learning in action as gradient descent fits a line to the data, one step at a time.",
        when: "January to July 2024",
        kind: "Machine learning",
        stack: "HTML, Tailwind CSS, JavaScript",
        first: "Machine learning can feel like a black box, and this visualizer opens it up.",
        story: "Watch gradient descent nudge a regression line, step by step, until it settles on the best fit for the data, with the line’s equation shown right on the chart. I created it when I was first learning ML so I could see how a model actually learns, and now it does the same for anyone who watches.",
        live: { href: "https://visualize-linear-regression.vercel.app" },
        top: { src: RegressionRising, alt: "The app’s chart of 30 points that rise from left to right, with a line fitted through them and its equation, y = 0.83x + 27.4" },
        more: [
            { src: RegressionFalling, alt: "The app’s chart of 27 points that fall from left to right, with the line y = -0.81x + 275" },
        ],
    },
    {
        id: "asl-recognition",
        name: "ASL Letter Recognition",
        title: "ASL Letter Recognition in PyTorch",
        ground: "#26335c",
        ink: "#ffffff",
        lead: "A neural network that reads the American Sign Language alphabet from photos.",
        when: "May 2024",
        kind: "Machine learning",
        stack: "PyTorch, FastAPI, OpenCV, Jupyter, Python",
        first: "Show it a hand sign and it answers with the letter.",
        story: "I built a convolutional neural network and trained it on ASL Alphabet, a public set of photos by Akash on Kaggle. It tells apart 29 signs: the 26 letters, space, delete, and no hand at all. A small API takes a photo and returns the answer. The picture at the top shows what it says for each of the set’s 28 test photos. It mistakes U for R and Z for L, and because all the photos were taken the same way, a new hand in a new room would be harder for it.",
        live: { href: "https://github.com/kentjordan/ml-asl-grapheme", label: "View on GitHub" },
        top: { src: AslAnswers, alt: "28 photos of hand signs, each with the model’s answer under it. Two are marked as wrong: U read as R, and Z read as L." },
        more: [
            { src: AslTrainingCode, alt: "The notebook’s code that sets up the model and trains it" },
            { src: AslTrainingLog, alt: "The end of the notebook’s training log, with the loss falling as the model learns" },
        ],
    },
    {
        id: "stock-forecasting",
        name: "Stock Price Forecasting",
        title: "Stock Price Forecasting with an LSTM",
        ground: "#10382a",
        ink: "#ffffff",
        lead: "A neural network that learned from 20 years of Microsoft’s prices to predict the next close.",
        when: "July 2025",
        kind: "Machine learning",
        stack: "PyTorch, yfinance, Matplotlib, Jupyter, Python",
        first: "It reads 29 trading days and predicts the 30th.",
        story: "I trained an LSTM, a neural network made for sequences, on Microsoft’s closing prices from 2000 to 2020, then tested it on the years it hadn’t seen. Each 30-day window is scaled on its own, so a $35 stock and a $500 stock look alike to the model. The chart shows its first 300 test days: it follows the trend, but smooths over the sharp moves. I built it to learn how sequence models work, not to trade with.",
        live: { href: "https://github.com/kentjordan/deep-learning", label: "View on GitHub" },
        top: { src: StockChart, alt: "Line chart of Microsoft’s stock price from July 2020 to September 2021, with the model’s predictions following the actual price less sharply", panel: { color: "#ffffff", width: 560 } },
        more: [
            { src: StockPrices, alt: "The notebook’s chart of Microsoft’s closing price from 2000 to 2025, the data behind the model" },
            { src: StockModel, alt: "The notebook’s code for the model: an LSTM followed by three linear layers" },
        ],
    },
    {
        id: "autoencoders",
        name: "Autoencoders",
        title: "Autoencoders, rebuilding pictures",
        ground: "#f3dccb",
        ink: "#1d1d1f",
        lead: "A neural network that squeezes a picture into a small code, then draws it again from that code.",
        when: "March to June 2025",
        kind: "Machine learning",
        stack: "PyTorch, torchvision, Matplotlib, Jupyter, Python",
        first: "Forget most of a picture, then draw it again from what’s left.",
        story: "Each picture is 150 by 150 pixels, which makes 67,500 color values. The first half of the network squeezes them down to 4,096, and the second half rebuilds the whole picture from those alone. The cat at the top is the model’s own drawing, after five passes over a set of cat photos. I started with a simpler version for handwritten digits, to learn how a model finds what matters in a picture without being told.",
        live: { href: "https://github.com/kentjordan/learn-autoencoders", label: "View on GitHub" },
        top: { src: AutoencoderCat, alt: "An orange cat looking at the camera, slightly blurry, as the model rebuilt it", panel: { color: "#fbf1ea", width: 400 } },
        more: [
            { src: AutoencoderNetwork, alt: "The notebook’s printout of the network, layer by layer" },
            { src: AutoencoderTraining, alt: "The notebook’s training code, with the rebuilt cat under it" },
        ],
    },
    {
        id: "ml-from-scratch",
        name: "Machine Learning from Scratch",
        title: "Machine Learning from Scratch in NumPy",
        ground: "#1c1c1e",
        ink: "#f5f5f7",
        lead: "Linear and logistic regression, written out by hand to see how they work.",
        when: "January to March 2024",
        kind: "Machine learning",
        stack: "NumPy, pandas, Matplotlib, scikit-learn, Jupyter, Python",
        first: "The line my code finds lands right on scikit-learn’s.",
        story: "A library can fit a model in one call. I wanted to know what happens inside it, so I wrote the math myself: the cost, its derivatives, and gradient descent. On the same data, my linear regression and scikit-learn’s both give y = 66.358x + 0.511. My logistic regression predicts heart disease from 13 patient measurements, and the second chart shows its cost falling as it learns. The forward pass of a small neural network is in there too.",
        live: { href: "https://github.com/kentjordan/ml-from-scratch", label: "View on GitHub" },
        top: { src: ScratchLinear, alt: "Scatter plot of 500 points with one line through them. My code and scikit-learn both give y = 66.358x + 0.511.", panel: { color: "#ffffff", width: 640 } },
        more: [
            { src: ScratchCost, alt: "Line chart of the logistic regression’s cost, falling from 0.64 to 0.27 in the first 100 iterations and leveling off at 0.22", panel: { color: "#ffffff", width: 640 } },
        ],
        code: [
            { title: "Linear regression", href: "https://github.com/kentjordan/ml-from-scratch/blob/main/linear_regression.ipynb", source: linearRegression },
            { title: "Logistic regression", href: "https://github.com/kentjordan/ml-from-scratch/blob/main/logistic_regression.ipynb", source: logisticRegression },
            { title: "Neural network, forward pass", href: "https://github.com/kentjordan/ml-from-scratch/blob/main/forward_prop_ann.ipynb", source: neuralNetwork },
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
        kind: "Applied AI/ML, web app",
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
        id: "legality",
        name: "Legality",
        title: "Legality, an AI legal help app",
        ground: "#062a38",
        ink: "#ffffff",
        lead: "A legal help app for the Philippines, with an AI agent that answers questions about the law.",
        when: "September to October 2024",
        kind: "Startup, mobile app and AI",
        stack: "LangChain, FAISS, Llama 3.1, FastAPI, React Native, Expo, Next.js, Tailwind CSS, TypeScript, Python",
        first: "Ask in your own words, and it looks for the law that covers your problem.",
        story: "The AI agent rewrites your question in legal terms, searches a library of Philippine laws for the closest match, and answers from that text. It’s told to cite the law it used, and to say so when it doesn’t know. I was CTO and one of three co-founders, with Michael Perry (CEO, UI/UX) and Franz Dela Victoria (COO, database and backend). I built the AI agent, and wrote the code for the app and the website. The phone screen here is from our prototype.",
        live: { href: "https://legality-ai.vercel.app", label: "Open the site" },
        links: [{ label: "AI agent on GitHub", href: "https://github.com/kentjordan/api-agent-legality" }],
        top: { src: LegalityWebsite, alt: "Legality website with the line “Justice Served Right” over three phones" },
        phones: [
            { src: LegalityHome, alt: "Prototype of the Legality app’s home screen, with legal advice from AI, attorneys, documents, cases, and a law of the day" },
        ],
        more: [
            { src: LegalityOffers, alt: "Website section on what Legality offers: legal advice from an AI agent, trusted attorneys, legal documents, and case tracking" },
            { src: LegalityFeatures, alt: "Website section on Legality’s features: attorney recommendations, private chat, bookings, and daily law reminders" },
        ],
    },
    {
        id: "scandish",
        name: "ScanDish",
        title: "ScanDish, Filipino recipes from a photo",
        ground: "#ed9a48",
        ink: "#1d1d1f",
        lead: "Take a photo of a Filipino dish, and get its name and a recipe.",
        when: "April to May 2025",
        kind: "Mobile app and AI",
        stack: "Flutter, Supabase, FastAPI, PyTorch, LangChain, Llama 4, Dart, Python",
        first: "Point your phone at a plate of sisig, and it tells you how to cook it.",
        story: "An image model that I fine-tuned names the dish, then Llama 4 writes a recipe for it, and the app saves it to your list. It knows five dishes: adobong manok, inasal na manok, sinigang, sisig, and tortang talong. I built all of it: the image model, the API, and the Flutter app. Gian Aibo Chua Boyero made the logo. The app’s database is offline now, so nobody can sign in, and the code is the way to see the rest. The recipe on screen is a sample, and its photo is by dbgg1979 on Flickr (CC BY 2.0).",
        live: { href: "https://github.com/kentjordan/scandish", label: "App on GitHub" },
        links: [{ label: "API on GitHub", href: "https://github.com/kentjordan/api-scandish" }],
        top: { src: ScanDishCover, alt: "The ScanDish logo beside two phones: one taking a photo of chicken adobo with the camera, and one showing the recipe for it under the same photo" },
        phones: [
            { src: ScanDishLogin, alt: "The app’s login screen, with email and password" },
            { src: ScanDishSignup, alt: "The app’s sign-up screen, with name, email and password" },
            { src: ScanDishHome, alt: "The app’s home screen for a new account, with a camera button to make the first recipe" },
            { src: ScanDishRecipe, alt: "A recipe in the app: a photo of chicken adobo, the name Adobong Manok, the ingredients, and the first steps" },
        ],
        more: [
            { src: ScanDishTrainingCode, alt: "The notebook’s code that fine-tunes the image model, a DenseNet-201, on five dishes" },
            { src: ScanDishTrainingLog, alt: "The start of the notebook’s training log, with the loss falling as the model learns" },
        ],
    },
];
