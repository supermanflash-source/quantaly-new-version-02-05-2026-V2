# **App Name**: Quantaly

## Core Features:

- Tutor AI Conversazionale: Engage in real-time chat with an AI tutor that asks guiding questions and retains conversation history.
- Simulatore Interrogazione: Simulate exams by uploading PDF notes or pasting text; AI evaluates answers, provides scores, explains errors, and generates reports.
- Riassuntore Intelligente: Summarize uploaded PDF documents (max 10MB) or pasted text, with selectable detail levels, leveraging Groq/Gemini APIs for efficiency.
- Flashcard con Spaced Repetition: Automatically generate flashcards from uploaded notes and optimize memorization using an SM-2 spaced repetition algorithm.
- Correttore Elaborati: Analyze and correct pasted or uploaded text for grammar, style, and coherence, with detailed feedback and rewriting suggestions.
- Planner Studio AI: Generate a personalized daily study plan based on subjects, exam dates, and available study hours, displayed on an interactive calendar.
- Traduttore con Analisi Grammaticale: Translate text across multiple languages, highlighting grammatical structures and explaining their usage, with an interactive learning mode.
- Problem Solver Matematica e Fisica: Solve math and physics problems provided via text or photo upload, showing step-by-step solutions with KaTeX rendering and explanations.
- Generatore Mappe Concettuali: Create interactive and visual concept maps from text/notes, allowing user modification and export as PNG.
- Analisi Stile di Studio: Track study time, frequent errors, and subject performance; receive AI-driven personalized advice based on a dashboard with visual trends.
- Quiz Multiplayer in Tempo Reale: Host real-time, AI-generated quizzes for friends with live leaderboards, using WebSockets for dynamic interactions.
- Spiegazioni con Analogie Personalizzate: Receive explanations of difficult concepts using analogies tailored to your interests, saved to Firestore.
- Dizionario Contestuale Integrato: Get instant definitions, etymology, synonyms, and context-specific explanations for any selected word within the app.
- Registro Voti e Analisi Progressi: Manage academic grades, calculate weighted averages, visualize progress with graphs, and receive AI predictions for final scores.
- Pomodoro AI Intelligente: Utilize a customizable Pomodoro timer that includes AI-generated flash questions during breaks and integrated lofi music streams.

## Style Guidelines:

- Primary color: Neon Pink (#FF2D78) for vibrant, energetic accents and interactive elements, conveying a high-tech and dynamic feel. (RGB: 255, 45, 120)
- Background color: Deep Black (#0A0A0A) for the main canvas, providing a sophisticated, high-contrast base for the neon elements. (RGB: 10, 10, 10)
- Accent color: Neon Green (#00FF9D) for success messages and positive indicators, offering a strong, modern complementary contrast to the primary pink. (RGB: 0, 255, 157)
- Secondary background color: Dark Grey (#111111) used for cards and UI components to maintain depth within the dark theme. (RGB: 17, 17, 17)
- Main font: 'Inter', a sans-serif typeface, used for all text; headings are bold and body text is regular, ensuring modern legibility and a clean aesthetic.
- Utilize modern, clean, linear or outline-style icons that maintain legibility and aesthetic consistency against the dark glassmorphism backgrounds.
- Card and interactive elements feature a glassmorphism effect (rgba(255,255,255,0.03) background, backdrop-filter: blur(20px)) with prominent neon pink glow effects (box-shadow: 0 0 20px rgba(255,45,120,0.4)) on hover.
- Consistent use of rounded corners: 16px border-radius for cards and 12px for buttons, adding a polished and inviting tactile feel.
- Subtle Framer Motion animations such as fade-in, slide-up, and scale on hover applied to all UI elements to ensure a dynamic, fluid, and responsive user experience.