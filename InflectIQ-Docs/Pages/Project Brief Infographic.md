---
type: Page
title: Project Brief Infographic
description: null
icon: null
createdAt: '2025-08-12T22:25:01.354Z'
creationDate: 2025-08-12 17:25
modificationDate: 2025-08-12 17:25
tags: []
coverImage: null
---

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Chosen Palette: Midnight Blueprint -->
    <!-- Application Structure Plan: The SPA is structured with a fixed sidebar navigation mirroring the sections of the project brief (Intro, Vision, MVP, etc.). This provides a clear, logical, and familiar structure for exploring the project plan. The main content area dynamically displays the selected section. Key interactions include clicking navigation links to switch views and hovering over the agent diagram to highlight components, making the complex system architecture easy to understand. This structure was chosen for its clarity and direct mapping to the source document, prioritizing user understanding of the project's scope and goals. -->
    <!-- Visualization & Content Choices: 
        - Introduction -> Text: Simple text for a direct summary.
        - Vision & Goals -> Cards with Icons: Goal -> Inform -> Use distinct visual blocks to separate high-level concepts for quick comprehension.
        - 7-Agent System -> Interactive HTML/CSS Diagram: Goal -> Organize/Relationships -> A custom diagram is more engaging than a list and shows the flow between agents. Interaction: Hover effects to highlight agent roles. Justification: Central concept of the brief, deserves a central, interactive visualization. Method: HTML/CSS with JS for interaction.
        - Technical Stack -> Cards with Icons: Goal -> Inform -> Use cards for a modern, clean presentation of key technologies.
        - All other text from the brief is presented in a clean, readable format within its respective section.
        - CONFIRMATION: NO SVG graphics used. NO Mermaid JS used. -->
    <!-- CONFIRMATION: NO SVG graphics used. NO Mermaid JS used. -->
    <title>Interactive Project Brief: Autonomous Trader Team</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', sans-serif;
        }
        .sidebar-link.active {
            background-color: #4A5568;
            color: #FFFFFF;
        }
        .dark .sidebar-link.active {
            background-color: #3b82f6;
        }
        .sidebar-link:not(.active):hover {
            background-color: #E2E8F0;
        }
        .dark .sidebar-link:not(.active):hover {
            background-color: #374151;
        }
        .agent-node {
            transition: all 0.2s ease-in-out;
        }
        .agent-node:hover {
            transform: scale(1.05);
            box-shadow: 0 0 15px rgba(74, 85, 104, 0.5);
        }
        .dark .agent-node:hover {
            box-shadow: 0 0 15px rgba(59, 130, 246, 0.4);
        }
        .chart-container {
            position: relative;
            width: 100%;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
            height: 300px;
            max-height: 400px;
        }
        /* Toggle Switch Styles */
        .toggle-checkbox:checked {
            right: 0;
            border-color: #68D391;
        }
        .toggle-checkbox:checked + .toggle-label {
            background-color: #68D391;
        }
    </style>
</head>
<body class="dark">

    <div class="flex h-screen bg-gray-100 dark:bg-[#0D1117] text-gray-800 dark:text-[#C9D1D9]">
        <!-- Sidebar -->
        <aside class="w-64 bg-white dark:bg-[#161B22] border-r border-gray-200 dark:border-[#30363D] p-4 flex-shrink-0 flex flex-col">
            <h1 class="text-xl font-bold text-gray-900 dark:text-[#F0F6FC] mb-6">Project Brief</h1>
            <nav id="sidebar-nav" class="space-y-1 flex-grow">
                <a href="#introduction" class="sidebar-link active flex items-center p-2 rounded-md text-gray-700 dark:text-gray-300">
                    <span class="mr-3">✧</span> Introduction
                </a>
                <a href="#vision" class="sidebar-link flex items-center p-2 rounded-md text-gray-700 dark:text-gray-300">
                    <span class="mr-3">✧</span> Vision & Goals
                </a>
                 <a href="#audience" class="sidebar-link flex items-center p-2 rounded-md text-gray-700 dark:text-gray-300">
                    <span class="mr-3">✧</span> Target Audience
                </a>
                <a href="#mvp-features" class="sidebar-link flex items-center p-2 rounded-md text-gray-700 dark:text-gray-300">
                    <span class="mr-3">✧</span> MVP Features
                </a>
                <a href="#post-mvp" class="sidebar-link flex items-center p-2 rounded-md text-gray-700 dark:text-gray-300">
                    <span class="mr-3">✧</span> Post-MVP Scope
                </a>
                <a href="#tech" class="sidebar-link flex items-center p-2 rounded-md text-gray-700 dark:text-gray-300">
                    <span class="mr-3">✧</span> Technical Stack
                </a>
            </nav>
            <!-- Theme Toggle -->
            <div class="mt-6">
                <label for="theme-toggle" class="flex items-center cursor-pointer">
                    <div class="relative">
                        <input type="checkbox" id="theme-toggle" class="sr-only">
                        <div class="block bg-gray-600 dark:bg-gray-700 w-14 h-8 rounded-full"></div>
                        <div class="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform"></div>
                    </div>
                    <div class="ml-3 text-gray-700 dark:text-gray-300 font-medium">
                        <span class="light-mode-text">Light Mode</span>
                        <span class="dark-mode-text hidden">Dark Mode</span>
                    </div>
                </label>
            </div>
        </aside>

        <!-- Main Content -->
        <main id="main-content" class="flex-1 p-6 md:p-10 overflow-y-auto">
            
            <!-- Introduction Section -->
            <section id="introduction" class="content-section">
                <h2 class="text-3xl font-extrabold text-gray-900 dark:text-[#F0F6FC] mb-4">Autonomous Trader Team Platform</h2>
                <div class="bg-white dark:bg-[#161B22] p-8 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                    <h3 class="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">Introduction & Problem Statement</h3>
                    <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
                        Discretionary futures traders, even experts, face challenges in processing vast, multi-modal data streams in real-time to make optimal trading decisions. The goal is to develop a sophisticated multi-agent system that acts as an AI co-pilot for a single professional trader (Chris), augmenting his ability to trade E-mini Nasdaq-100 (/NQ) futures by providing deep contextual awareness, novel signal discovery, and robust risk management.
                    </p>
                </div>
            </section>

            <!-- Vision & Goals Section -->
            <section id="vision" class="content-section hidden">
                <h2 class="text-3xl font-extrabold text-gray-900 dark:text-[#F0F6FC] mb-4">Vision & Goals</h2>
                <div class="grid md:grid-cols-2 gap-6">
                    <div class="bg-white dark:bg-[#161B22] p-6 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                        <h3 class="text-lg font-bold mb-2 text-gray-800 dark:text-gray-200">Vision</h3>
                        <p class="text-gray-600 dark:text-gray-400">To create a collaborative "centaur" trading system where a human trader provides strategic oversight and intuition, while a team of specialized AI agents handles immense data processing, signal generation, and tactical execution.</p>
                    </div>
                    <div class="bg-white dark:bg-[#161B22] p-6 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                        <h3 class="text-lg font-bold mb-2 text-gray-800 dark:text-gray-200">Success Metrics</h3>
                        <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                            <li>Successful deployment and stable operation of the 7-agent system.</li>
                            <li>Positive feedback from Chris on the utility and clarity of the dashboard.</li>
                            <li>The system's ability to generate signals that Chris deems valuable.</li>
                        </ul>
                    </div>
                </div>
                <div class="bg-white dark:bg-[#161B22] p-6 mt-6 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                    <h3 class="text-lg font-bold mb-3 text-gray-800 dark:text-gray-200">Primary Goals (MVP)</h3>
                    <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                        <li>Unify the existing backend trading logic and frontend UI into a single, deployable application on Vercel.</li>
                        <li>Implement a 7-agent system to ingest and analyze macro news, earnings data, volatility, and order-flow data.</li>
                        <li>Provide a real-time dashboard for Chris to monitor agent signals, system status, and P&L.</li>
                        <li>Enable on-demand, generative UI visualizations to make agent insights immediately interpretable.</li>
                    </ul>
                </div>
            </section>

            <!-- Target Audience Section -->
            <section id="audience" class="content-section hidden">
                <h2 class="text-3xl font-extrabold text-gray-900 dark:text-[#F0F6FC] mb-4">Target Audience</h2>
                 <div class="bg-white dark:bg-[#161B22] p-8 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                    <h3 class="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">Primary User: Chris</h3>
                    <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
                        The initial and sole user is an experienced futures trader specializing in short-term directional bets on the /NQ contract. He is technically savvy and requires a data-dense, highly performant interface that provides deep insights, not a simplified or "black box" experience.
                    </p>
                </div>
            </section>

            <!-- MVP Features Section -->
            <section id="mvp-features" class="content-section hidden">
                <h2 class="text-3xl font-extrabold text-gray-900 dark:text-[#F0F6FC] mb-4">MVP Features</h2>
                <div class="bg-white dark:bg-[#161B22] p-8 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                    <h3 class="text-xl font-bold mb-6 text-center text-gray-800 dark:text-gray-200">7-Agent System Architecture</h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        <div class="agent-node p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                            <h4 class="font-bold">Macro Scraper</h4><p class="text-xs text-gray-500 dark:text-gray-400">Ingests news & events</p>
                        </div>
                        <div class="agent-node p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                            <h4 class="font-bold">Earnings Calendar</h4><p class="text-xs text-gray-500 dark:text-gray-400">Tracks earnings reports</p>
                        </div>
                        <div class="agent-node p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                            <h4 class="font-bold">Volatility Monitor</h4><p class="text-xs text-gray-500 dark:text-gray-400">Analyzes VIX & skew</p>
                        </div>
                        <div class="agent-node p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                            <h4 class="font-bold">Order-Flow Analyzer</h4><p class="text-xs text-gray-500 dark:text-gray-400">Processes MBO data</p>
                        </div>
                        <div class="agent-node p-4 bg-blue-50 dark:bg-blue-900/50 rounded-lg border-2 border-blue-500">
                            <h4 class="font-bold text-blue-800 dark:text-blue-300">Risk Manager</h4><p class="text-xs text-blue-600 dark:text-blue-400">Central decision & risk logic</p>
                        </div>
                        <div class="agent-node p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                            <h4 class="font-bold">Execution Engine</h4><p class="text-xs text-gray-500 dark:text-gray-400">Places trades</p>
                        </div>
                        <div class="agent-node p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 md:col-span-3">
                            <h4 class="font-bold">Back-tester</h4><p class="text-xs text-gray-500 dark:text-gray-400">Replays historical data through the agent stack</p>
                        </div>
                    </div>
                    <hr class="my-8 border-gray-200 dark:border-gray-700">
                    <h3 class="text-lg font-bold mb-3 text-gray-800 dark:text-gray-200">Other Key Features</h3>
                     <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
                        <li>A real-time dashboard displaying agent signals, current positions, and P&L.</li>
                        <li>Generative UI for on-demand data visualizations (e.g., sentiment charts, correlation plots).</li>
                        <li>Secure user authentication and management for brokerage API keys.</li>
                    </ul>
                </div>
            </section>
            
            <!-- Post-MVP Section -->
            <section id="post-mvp" class="content-section hidden">
                <h2 class="text-3xl font-extrabold text-gray-900 dark:text-[#F0F6FC] mb-4">Post-MVP Scope</h2>
                <div class="grid md:grid-cols-3 gap-6">
                    <div class="bg-white dark:bg-[#161B22] p-6 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                        <h3 class="text-lg font-bold mb-2 text-gray-800 dark:text-gray-200">Advanced Memory</h3>
                        <p class="text-gray-600 dark:text-gray-400">A sophisticated Knowledge Graph and Vector Database to serve as the agent team's long-term memory.</p>
                    </div>
                    <div class="bg-white dark:bg-[#161B22] p-6 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                        <h3 class="text-lg font-bold mb-2 text-gray-800 dark:text-gray-200">Reinforcement Learning</h3>
                        <p class="text-gray-600 dark:text-gray-400">Using the back-tester as a training environment to allow the system to proactively discover and propose new strategies.</p>
                    </div>
                    <div class="bg-white dark:bg-[#161B22] p-6 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                        <h3 class="text-lg font-bold mb-2 text-gray-800 dark:text-gray-200">Advanced Visualizations</h3>
                        <p class="text-gray-600 dark:text-gray-400">An interactive Knowledge Graph explorer and an Embeddings Projector.</p>
                    </div>
                </div>
            </section>

            <!-- Technical Stack Section -->
            <section id="tech" class="content-section hidden">
                <h2 class="text-3xl font-extrabold text-gray-900 dark:text-[#F0F6FC] mb-4">Technical Stack & Preferences</h2>
                <div class="bg-white dark:bg-[#161B22] p-8 rounded-lg shadow-md border border-gray-200 dark:border-[#30363D]">
                    <h3 class="text-lg font-bold mb-4 text-gray-800 dark:text-gray-200">Constraints</h3>
                    <ul class="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1 mb-6">
                        <li>System must be designed for a single user initially.</li>
                        <li>Architecture must support high-throughput, low-latency analysis of MBO data.</li>
                    </ul>
                    <h3 class="text-lg font-bold mb-4 text-gray-800 dark:text-gray-200">Architectural Preferences</h3>
                    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 text-center"><span class="font-semibold">Repository:</span> Turborepo</div>
                        <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 text-center"><span class="font-semibold">Service:</span> Python MAS</div>
                        <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 text-center"><span class="font-semibold">Communication:</span> GCP Pub/Sub</div>
                        <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 text-center"><span class="font-semibold">Frontend:</span> Next.js</div>
                        <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 text-center"><span class="font-semibold">UI Pattern:</span> Generative UI</div>
                        <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 text-center"><span class="font-semibold">Deployment:</span> Vercel</div>
                    </div>
                </div>
            </section>

        </main>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const navLinks = document.querySelectorAll('#sidebar-nav a');
            const sections = document.querySelectorAll('.content-section');
            const mainContent = document.getElementById('main-content');
            const themeToggle = document.getElementById('theme-toggle');
            const lightModeText = document.querySelector('.light-mode-text');
            const darkModeText = document.querySelector('.dark-mode-text');
            const toggleDot = document.querySelector('.dot');

            function applyTheme(theme) {
                if (theme === 'light') {
                    document.body.classList.remove('dark');
                    themeToggle.checked = true;
                    lightModeText.classList.remove('hidden');
                    darkModeText.classList.add('hidden');
                    toggleDot.style.transform = 'translateX(1.5rem)';
                } else {
                    document.body.classList.add('dark');
                    themeToggle.checked = false;
                    lightModeText.classList.add('hidden');
                    darkModeText.classList.remove('hidden');
                    toggleDot.style.transform = 'translateX(0)';
                }
            }

            function showSection(targetId) {
                sections.forEach(section => {
                    if ('#' + section.id === targetId) {
                        section.classList.remove('hidden');
                    } else {
                        section.classList.add('hidden');
                    }
                });

                navLinks.forEach(link => {
                    if (link.getAttribute('href') === targetId) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
                mainContent.scrollTop = 0;
            }

            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href');
                    showSection(targetId);
                });
            });
            
            themeToggle.addEventListener('change', () => {
                const theme = themeToggle.checked ? 'light' : 'dark';
                localStorage.setItem('theme', theme);
                applyTheme(theme);
            });

            const savedTheme = localStorage.getItem('theme') || 'dark';
            applyTheme(savedTheme);
            showSection('#introduction');
        });
    </script>

</body>
</html>

```

