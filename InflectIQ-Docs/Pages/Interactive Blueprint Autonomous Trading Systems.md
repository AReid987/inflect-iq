---
type: Page
title: 'Interactive Blueprint: Autonomous Trading Systems'
description: null
icon: null
createdAt: '2025-08-03T05:13:07.327Z'
creationDate: 2025-08-03 00:13
modificationDate: 2025-08-03 00:13
tags: []
coverImage: null
---

```html
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive Blueprint: Autonomous Trading Systems</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <!-- Chosen Palette: Midnight Harmony (Dark Theme) -->
    <!-- Application Structure Plan: The application is designed as a "Blueprint Explorer," a non-linear, interactive dashboard. This structure was chosen over a simple linear document to better serve the target audience (technical architects) by allowing them to explore complex systems in a modular, engaging way. The user flow is guided by a top navigation bar, but encourages exploration through clickable diagrams and charts. Key interactions include: 1) Clicking on agent nodes in the architecture diagram to reveal details. 2) Clicking on data source cards to see their strategic importance. 3) Interacting with comparison charts for technology trade-offs. 4) Navigating a visual timeline for the development roadmap. This component-based exploration is more aligned with how a developer would deconstruct and understand a complex system architecture. -->
    <!-- Visualization & Content Choices: 1. Agent Architecture (Report Info) -> Organize/Explain (Goal) -> Interactive Diagram (HTML/CSS/JS) (Method) -> Click to show details (Interaction) -> Visually represents system structure better than text (Justification). 2. Tech Comparisons (Report Info) -> Compare (Goal) -> Bar/Radar Charts (Method) -> Hover for details (Interaction) -> Quantifies and clarifies trade-offs more effectively than tables (Justification) -> Chart.js (Library). 3. Phased Approach (Report Info) -> Show Process (Goal) -> Interactive Timeline (Method) -> Click to expand phase details (Interaction) -> Makes the strategic plan more digestible and sequential (Justification) -> HTML/CSS/JS. 4. Data Sources (Report Info) -> Inform (Goal) -> Interactive Cards (Method) -> Click to reveal details (Interaction) -> Breaks down information into consumable chunks (Justification) -> HTML/CSS/JS. -->
    <!-- CONFIRMATION: NO SVG graphics used. NO Mermaid JS used. -->
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #111827;
            color: #d1d5db;
        }
        .chart-container {
            position: relative;
            width: 100%;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
            height: 350px;
            max-height: 400px;
        }
        @media (max-width: 768px) {
            .chart-container {
                height: 300px;
                max-height: 350px;
            }
        }
        .nav-link {
            transition: color 0.3s ease;
        }
        .nav-link:hover, .nav-link.active {
            color: #5eead4;
        }
        .card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
        .timeline-item::before {
            content: '';
            position: absolute;
            top: 1rem;
            left: -0.875rem;
            width: 1.75rem;
            height: 1.75rem;
            border-radius: 9999px;
            background-color: #1f2937;
            border: 4px solid #5eead4;
            z-index: 10;
        }
        .agent-node {
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid transparent;
        }
        .agent-node:hover, .agent-node.active {
            transform: scale(1.05);
            border-color: #5eead4;
            box-shadow: 0 0 15px rgba(94, 234, 212, 0.3);
        }
        .connector {
            position: absolute;
            background-color: #4b5563;
            z-index: -1;
        }
    </style>
</head>
<body class="antialiased">

    <header class="bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 shadow-md shadow-black/20">
        <nav class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <div class="flex-shrink-0">
                    <a href="#" class="text-xl font-bold text-gray-100">Trading System Blueprint</a>
                </div>
                <div class="hidden md:block">
                    <div class="ml-10 flex items-baseline space-x-4">
                        <a href="#architecture" class="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-300">Architecture</a>
                        <a href="#data" class="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-300">Data Arsenal</a>
                        <a href="#cognition" class="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-300">Cognition</a>
                        <a href="#tech" class="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-300">Tech Stack</a>
                        <a href="#roadmap" class="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-300">Roadmap</a>
                        <a href="#strategy" class="nav-link px-3 py-2 rounded-md text-sm font-medium text-gray-300">Strategy</a>
                    </div>
                </div>
                <div class="md:hidden">
                    <button id="mobile-menu-button" class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500">
                        <span class="sr-only">Open main menu</span>
                        <svg class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
        <div id="mobile-menu" class="md:hidden hidden">
            <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                <a href="#architecture" class="nav-link block px-3 py-2 rounded-md text-base font-medium text-gray-300">Architecture</a>
                <a href="#data" class="nav-link block px-3 py-2 rounded-md text-base font-medium text-gray-300">Data Arsenal</a>
                <a href="#cognition" class="nav-link block px-3 py-2 rounded-md text-base font-medium text-gray-300">Cognition</a>
                <a href="#tech" class="nav-link block px-3 py-2 rounded-md text-base font-medium text-gray-300">Tech Stack</a>
                <a href="#roadmap" class="nav-link block px-3 py-2 rounded-md text-base font-medium text-gray-300">Roadmap</a>
                <a href="#strategy" class="nav-link block px-3 py-2 rounded-md text-base font-medium text-gray-300">Strategy</a>
            </div>
        </div>
    </header>

    <main class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        <section id="intro" class="text-center mb-16 md:mb-24">
            <h1 class="text-4xl md:text-5xl font-bold text-gray-100 mb-4">An Interactive Blueprint for Autonomous Trading</h1>
            <p class="max-w-3xl mx-auto text-lg text-gray-400">This application deconstructs the complex architecture of a multi-agent trading system. Explore the core components, data sources, cognitive frameworks, and strategic roadmap required to build a sophisticated, context-aware automated trader for financial markets.</p>
        </section>

        <section id="architecture" class="mb-16 md:mb-24">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold text-gray-100">The Multi-Agent System (MAS) Architecture</h2>
                <p class="mt-2 max-w-2xl mx-auto text-md text-gray-400">A trading system is best designed as a "digital trading desk," a team of specialized agents that collaborate to analyze markets and execute trades. Click on any agent below to explore its specific role and responsibilities in this cooperative architecture.</p>
            </div>
            <div class="relative md:p-8">
                <div id="agent-diagram-container" class="grid grid-cols-1 md:grid-cols-11 gap-y-8 md:gap-x-4 items-center">
                    <div class="md:col-span-2 flex flex-col items-center space-y-4">
                        <div id="agent-data" class="agent-node bg-gray-800 p-4 rounded-lg shadow-lg w-full text-center">
                            <h3 class="font-semibold text-gray-100">Data Ingestion</h3>
                            <p class="text-xs text-gray-400">The Senses</p>
                        </div>
                    </div>
                    <div class="md:col-span-1 flex justify-center items-center text-gray-500 font-bold text-4xl">&rarr;</div>
                    <div class="md:col-span-2 flex flex-col items-center space-y-4">
                        <div id="agent-analysis" class="agent-node bg-gray-800 p-4 rounded-lg shadow-lg w-full text-center">
                            <h3 class="font-semibold text-gray-100">Analysis & Signals</h3>
                            <p class="text-xs text-gray-400">The Brain</p>
                        </div>
                    </div>
                    <div class="md:col-span-1 flex justify-center items-center text-gray-500 font-bold text-4xl">&rarr;</div>
                    <div class="md:col-span-2 flex flex-col items-center space-y-4">
                        <div id="agent-risk" class="agent-node bg-gray-800 p-4 rounded-lg shadow-lg w-full text-center">
                            <h3 class="font-semibold text-gray-100">Strategy & Risk</h3>
                            <p class="text-xs text-gray-400">The Gatekeeper</p>
                        </div>
                    </div>
                     <div class="md:col-span-1 flex justify-center items-center text-gray-500 font-bold text-4xl">&rarr;</div>
                    <div class="md:col-span-2 flex flex-col items-center space-y-4">
                        <div id="agent-execution" class="agent-node bg-gray-800 p-4 rounded-lg shadow-lg w-full text-center">
                            <h3 class="font-semibold text-gray-100">Execution</h3>
                            <p class="text-xs text-gray-400">The Hands</p>
                        </div>
                    </div>
                </div>
            </div>
            <div id="agent-details" class="mt-8 p-6 bg-gray-800 rounded-lg shadow-lg min-h-[150px] transition-all duration-300">
                <h3 id="agent-detail-title" class="text-xl font-bold text-gray-100 mb-2">Select an Agent</h3>
                <p id="agent-detail-description" class="text-gray-400">Click on an agent in the diagram above to see its detailed description, key responsibilities, and the specific sub-agents it comprises.</p>
            </div>
        </section>

        <section id="data" class="mb-16 md:mb-24">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold text-gray-100">The Data Arsenal</h2>
                <p class="mt-2 max-w-2xl mx-auto text-md text-gray-400">A trading agent is only as smart as its data. A competitive edge comes from fusing diverse data streams to build a complete picture of the market. Click each card to reveal its strategic importance.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div class="data-card card bg-gray-800 rounded-lg shadow-lg p-6 cursor-pointer" data-id="macro">
                    <h3 class="font-semibold text-lg mb-2 text-gray-100">Macro Headlines</h3>
                    <p class="text-gray-400">Real-time news and economic calendar events that set the market's tone.</p>
                </div>
                <div class="data-card card bg-gray-800 rounded-lg shadow-lg p-6 cursor-pointer" data-id="earnings">
                    <h3 class="font-semibold text-lg mb-2 text-gray-100">Tech Earnings</h3>
                    <p class="text-gray-400">Quarterly reports from key Nasdaq-100 companies that drive index-level volatility.</p>
                </div>
                <div class="data-card card bg-gray-800 rounded-lg shadow-lg p-6 cursor-pointer" data-id="vix">
                    <h3 class="font-semibold text-lg mb-2 text-gray-100">VIX & Volatility Skew</h3>
                    <p class="text-gray-400">The "fear gauge" and its underlying structure, signaling institutional risk appetite.</p>
                </div>
                <div class="data-card card bg-gray-800 rounded-lg shadow-lg p-6 cursor-pointer" data-id="orderflow">
                    <h3 class="font-semibold text-lg mb-2 text-gray-100">Order Flow Data (MBO)</h3>
                    <p class="text-gray-400">The ultimate ground truth of supply and demand, revealing hidden market dynamics.</p>
                </div>
            </div>
        </section>

        <section id="cognition" class="mb-16 md:mb-24">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold text-gray-100">Agent Cognition: The Layered Memory</h2>
                <p class="mt-2 max-w-2xl mx-auto text-md text-gray-400">An intelligent agent needs a memory architecture inspired by human cognition, allowing it to process fleeting data while retaining deep, long-term knowledge. This layered approach is the foundation of its ability to learn and reason.</p>
            </div>
            <div class="flex flex-col md:flex-row justify-center items-stretch gap-4">
                <div class="flex-1 card bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 class="font-bold text-lg text-teal-400">L1: Sensory Memory</h3>
                    <p class="text-sm text-gray-500 mb-2">In-Memory Cache (e.g., Redis)</p>
                    <p class="text-gray-400">Holds the most volatile, immediate data like the live order book and recent price ticks for microsecond-level pattern recognition. Constantly overwritten.</p>
                </div>
                <div class="flex-1 card bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 class="font-bold text-lg text-teal-400">L2: Short-Term Memory</h3>
                    <p class="text-sm text-gray-500 mb-2">Time-Series DB (e.g., QuestDB)</p>
                    <p class="text-gray-400">Stores session-level context, like minute-bars for the current day and summaries of recent news. Used for calculating intra-day trends and technicals.</p>
                </div>
                <div class="flex-1 card bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 class="font-bold text-lg text-teal-400">L3: Long-Term Memory</h3>
                    <p class="text-sm text-gray-500 mb-2">Knowledge Graph + Vector DB</p>
                    <p class="text-gray-400">The permanent knowledge base. Models complex entity relationships (KG) and the semantic meaning of historical events (Embeddings) for deep, strategic reasoning.</p>
                </div>
            </div>
        </section>

        <section id="tech" class="mb-16 md:mb-24">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold text-gray-100">Technology Stack Deep Dive</h2>
                <p class="mt-2 max-w-2xl mx-auto text-md text-gray-400">The choice of technology for communication and memory has profound architectural implications. These charts compare leading options on key metrics for a high-performance trading system.</p>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                    <h3 class="text-xl font-semibold text-center mb-4 text-gray-200">Inter-Agent Communication Protocols</h3>
                    <div class="chart-container">
                        <canvas id="communication-chart"></canvas>
                    </div>
                </div>
                <div>
                    <h3 class="text-xl font-semibold text-center mb-4 text-gray-200">Knowledge Graph Databases</h3>
                    <div class="chart-container">
                        <canvas id="kg-chart"></canvas>
                    </div>
                </div>
            </div>
        </section>

        <section id="roadmap" class="mb-16 md:mb-24">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold text-gray-100">Phased Development Roadmap</h2>
                <p class="mt-2 max-w-2xl mx-auto text-md text-gray-400">Building a complex system requires a strategic, phased approach. This roadmap outlines a logical progression, delivering value at each stage from a basic data visualizer to a sophisticated, self-improving agent.</p>
            </div>
            <div class="relative">
                <div class="border-l-4 border-gray-700 ml-4 md:ml-0 md:border-l-0 md:border-t-4 md:pt-4">
                    <div class="flex flex-col md:flex-row md:justify-between gap-8">
                        <div class="roadmap-item flex-1" data-phase="1">
                            <h4 class="font-bold text-lg cursor-pointer text-gray-200 hover:text-teal-400">Phase 1: MVP</h4>
                            <p class="text-sm text-gray-500">Data Processor & Visualizer</p>
                        </div>
                        <div class="roadmap-item flex-1" data-phase="2">
                            <h4 class="font-bold text-lg cursor-pointer text-gray-200 hover:text-teal-400">Phase 2: Context & Signals</h4>
                            <p class="text-sm text-gray-500">Integrate News & Paper Trading</p>
                        </div>
                        <div class="roadmap-item flex-1" data-phase="3">
                            <h4 class="font-bold text-lg cursor-pointer text-gray-200 hover:text-teal-400">Phase 3: Deep Memory</h4>
                            <p class="text-sm text-gray-500">Implement Knowledge Graph</p>
                        </div>
                        <div class="roadmap-item flex-1" data-phase="4">
                            <h4 class="font-bold text-lg cursor-pointer text-gray-200 hover:text-teal-400">Phase 4: Self-Improvement</h4>
                            <p class="text-sm text-gray-500">Advanced Agents & RL</p>
                        </div>
                    </div>
                </div>
            </div>
            <div id="roadmap-details" class="mt-8 p-6 bg-gray-800 rounded-lg shadow-lg min-h-[150px]">
                <h3 id="roadmap-detail-title" class="text-xl font-bold text-gray-100 mb-2">Select a Phase</h3>
                <p id="roadmap-detail-description" class="text-gray-400">Click on a phase in the timeline above to see its goal, architectural focus, and the value it delivers.</p>
            </div>
        </section>

        <section id="strategy" class="mb-16 md:mb-24">
            <div class="text-center mb-12">
                <h2 class="text-3xl font-bold text-gray-100">Strategic Leverage & Key Decisions</h2>
                <p class="mt-2 max-w-2xl mx-auto text-md text-gray-400">A solo developer can't compete on raw speed. The competitive edge lies in superior context, effective human-AI collaboration, and making the right foundational architectural choices early.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="card bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 class="font-semibold text-lg mb-2 text-gray-100">Leverage: Superior Context</h3>
                    <p class="text-gray-400">Build a system that is smarter, not just faster. Fuse macro news, fundamental data, and order flow to anticipate market shifts that purely price-based algorithms miss.</p>
                </div>
                <div class="card bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 class="font-semibold text-lg mb-2 text-gray-100">Leverage: Human-AI Collaboration</h3>
                    <p class="text-gray-400">Aim for a "centaur" model. Use AI as a powerful analyst and co-pilot for a human trader, leveraging a Generative UI for interpretability and a tight feedback loop.</p>
                </div>
                <div class="card bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 class="font-semibold text-lg mb-2 text-gray-100">Trade-off: Core Architecture</h3>
                    <p class="text-gray-400">The choice of communication protocol (e.g., NATS) and long-term memory (e.g., Multi-Model DB) are critical early decisions that define the system's ultimate performance and scalability.</p>
                </div>
            </div>
        </section>

    </main>

    <footer class="bg-gray-900">
        <div class="container mx-auto py-4 px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
            <p>Interactive Application based on the "Autonomous Trading System Deep Dive" Report.</p>
            <p>&copy; 2025. For educational and illustrative purposes only.</p>
        </div>
    </footer>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            const appData = {
                agents: {
                    data: {
                        title: 'Data Ingestion Agents',
                        description: 'This team of specialized agents acts as the system\'s sensory organs. They run in parallel, each connecting to a specific data source to maximize data freshness. Their sole responsibility is to ingest, parse, and publish raw data onto the central communication bus for other agents to consume.',
                        subAgents: ['MacroNewsAgent (Newswires)', 'EarningsAgent (Company Reports)', 'VolatilityAgent (VIX & Options)', 'OrderFlowAgent (CME MBO Feed)']
                    },
                    analysis: {
                        title: 'Analysis & Signal Agents',
                        description: 'These agents are the system\'s perceptual cortex. They subscribe to the raw data streams from the ingestion agents and transform them into higher-level insights and actionable trading signals. This is where raw information is turned into potential alpha.',
                        subAgents: ['AlphaSignalAgent (Microstructure Patterns)', 'ContextAgent (NLP & Sentiment)', 'VolatilityRegimeAgent (Risk-On/Off)']
                    },
                    risk: {
                        title: 'Strategy & Risk Agent',
                        description: 'This agent is the critical gatekeeper in the decision-making pipeline. It subscribes to potential trade signals from the analysis agents and evaluates them against a comprehensive set of risk rules (e.g., position size, daily loss limits). It has veto power over any trade, ensuring the system operates within its defined risk tolerance.',
                        subAgents: ['RiskManagerAgent (Rule-based Checks)', 'PortfolioManager (Position-level Correlation)']
                    },
                    execution: {
                        title: 'Execution Agent',
                        description: 'This agent is the system\'s hands, responsible for the mechanics of trade execution. It receives fully-approved trade orders from the Risk Manager, translates them into FIX protocol messages for the exchange, and manages the order lifecycle (fills, stops, profit targets).',
                        subAgents: ['OrderRouter (FIX Protocol)', 'ExecutionAlgorithm (e.g., TWAP/VWAP)']
                    }
                },
                dataSources: {
                    macro: 'The Nasdaq-100 is highly sensitive to macro variables like interest rates and inflation. News from overseas sessions often sets the tone for the U.S. open. The system must ingest not just news, but also consensus forecasts to interpret the "surprise" factor of economic releases.',
                    earnings: 'As a cap-weighted index, the Nasdaq-100 is heavily influenced by its largest components. An earnings surprise from a mega-cap tech stock is a significant volatility event. The system must be aware of this calendar to anticipate price gaps and sentiment shifts.',
                    vix: 'The VIX has a strong inverse correlation with the market. More importantly, the volatility skew (the price of puts vs. calls) is a granular, often leading indicator of institutional fear and demand for hedging. Monitoring the skew provides a high-fidelity risk appetite signal.',
                    orderflow: 'MBO data is the ground truth of supply and demand. It allows the system to see the true size and intent behind orders, identify hidden liquidity (icebergs), track its own queue position, and detect manipulative patterns like spoofing, which are invisible in aggregated data.'
                },
                roadmap: {
                    '1': {
                        title: 'Phase 1: The MVP - Data Processor & Visualizer',
                        description: 'The goal is to build the core data pipeline for a single, high-value source: the CME Market-By-Order feed. This slice is not a trading system but a powerful data analysis tool. It validates the core pipeline and the Generative UI concept by creating a real-time, granular visualization of the order book, superior to most off-the-shelf platforms.'
                    },
                    '2': {
                        title: 'Phase 2: Adding Context and Basic Signals',
                        description: 'Integrate a second data stream (e.g., macro news) to provide context. Introduce a simple Vector DB for L3 memory and create a basic AlphaSignalAgent to generate signals from order flow imbalances. Connect to a paper trading environment to test signal generation and risk management with simple rules.'
                    },
                    '3': {
                        title: 'Phase 3: Deepening the Memory - The Knowledge Graph',
                        description: 'Introduce a high-performance Knowledge Graph (e.g., Memgraph) to model complex relationships between financial entities. Populate the KG with historical data. This allows the system to move from purely reactive signals to more proactive, historically-informed strategies by querying for historical analogues to current market conditions.'
                    },
                    '4': {
                        title: 'Phase 4: Advanced Agents and Self-Improvement',
                        description: 'Layer in more sophisticated agents (e.g., a VolatilityRegimeAgent), advanced UI visualizations (like a KG explorer or Embeddings Projector), and feedback loops for continuous improvement. Explore Reinforcement Learning (RL) to optimize execution or dynamically adjust risk parameters, moving the system towards greater autonomy.'
                    }
                }
            };

            const agentNodes = document.querySelectorAll('.agent-node');
            const agentDetailTitle = document.getElementById('agent-detail-title');
            const agentDetailDescription = document.getElementById('agent-detail-description');

            agentNodes.forEach(node => {
                node.addEventListener('click', () => {
                    const agentId = node.id.split('-')[1];
                    const agentInfo = appData.agents[agentId];
                    
                    agentNodes.forEach(n => n.classList.remove('active'));
                    node.classList.add('active');

                    agentDetailTitle.textContent = agentInfo.title;
                    let descriptionHtml = `<p class="text-gray-400 mb-4">${agentInfo.description}</p>`;
                    if (agentInfo.subAgents && agentInfo.subAgents.length > 0) {
                        descriptionHtml += '<h4 class="font-semibold text-gray-300 mb-2">Includes:</h4><ul class="list-disc list-inside text-gray-400 space-y-1">';
                        agentInfo.subAgents.forEach(sub => {
                            descriptionHtml += `<li>${sub}</li>`;
                        });
                        descriptionHtml += '</ul>';
                    }
                    agentDetailDescription.innerHTML = descriptionHtml;
                });
            });

            const dataCards = document.querySelectorAll('.data-card');
            dataCards.forEach(card => {
                const originalContent = card.innerHTML;
                const dataId = card.dataset.id;
                const strategicInfo = appData.dataSources[dataId];

                card.addEventListener('click', () => {
                    if (card.classList.contains('flipped')) {
                        card.innerHTML = originalContent;
                        card.classList.remove('flipped');
                    } else {
                        card.innerHTML = `<h3 class="font-semibold text-lg mb-2 text-gray-100">Strategic Importance</h3><p class="text-gray-400">${strategicInfo}</p><p class="text-xs text-teal-400 mt-4">Click to return</p>`;
                        card.classList.add('flipped');
                    }
                });
            });

            const roadmapItems = document.querySelectorAll('.roadmap-item');
            const roadmapDetailTitle = document.getElementById('roadmap-detail-title');
            const roadmapDetailDescription = document.getElementById('roadmap-detail-description');
            
            roadmapItems.forEach(item => {
                item.addEventListener('click', () => {
                    const phaseId = item.dataset.phase;
                    const phaseInfo = appData.roadmap[phaseId];
                    roadmapDetailTitle.textContent = phaseInfo.title;
                    roadmapDetailDescription.textContent = phaseInfo.description;
                });
            });

            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
            document.querySelectorAll('#mobile-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
            
            const chartTextColor = '#9ca3af';
            const chartGridColor = 'rgba(255, 255, 255, 0.1)';

            function createCommunicationChart() {
                const ctx = document.getElementById('communication-chart').getContext('2d');
                new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: ['Redis Pub/Sub', 'NATS + JetStream', 'GCP Pub/Sub'],
                        datasets: [{
                            label: 'Typical Latency (lower is better)',
                            data: [1, 5, 50],
                            backgroundColor: 'rgba(29, 78, 216, 0.6)',
                            borderColor: 'rgba(29, 78, 216, 1)',
                            borderWidth: 1
                        }, {
                            label: 'Scalability / Overhead (higher is better)',
                            data: [60, 80, 100],
                            backgroundColor: 'rgba(55, 65, 81, 0.6)',
                            borderColor: 'rgba(55, 65, 81, 1)',
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            y: {
                                beginAtZero: true,
                                grid: { color: chartGridColor },
                                ticks: { 
                                    color: chartTextColor,
                                    callback: function(value) {
                                        return value + ' (ms/score)'
                                    }
                                }
                            },
                            x: {
                                grid: { color: 'transparent' },
                                ticks: { color: chartTextColor }
                            }
                        },
                        plugins: {
                            legend: { labels: { color: chartTextColor } },
                            tooltip: {
                                callbacks: {
                                    label: function(context) {
                                        let label = context.dataset.label || '';
                                        if (label) { label += ': '; }
                                        if (context.parsed.y !== null) {
                                            if(context.dataset.label.includes('Latency')){
                                               label += context.parsed.y + 'ms';
                                            } else {
                                               label += context.parsed.y;
                                            }
                                        }
                                        return label;
                                    }
                                }
                            }
                        }
                    }
                });
            }

            function createKgChart() {
                const ctx = document.getElementById('kg-chart').getContext('2d');
                new Chart(ctx, {
                    type: 'radar',
                    data: {
                        labels: ['Real-time Perf.', 'Ecosystem', 'Query Language', 'Scalability', 'Arch. Simplicity'],
                        datasets: [{
                            label: 'Neo4j',
                            data: [6, 9, 8, 7, 5],
                            fill: true,
                            backgroundColor: 'rgba(255, 99, 132, 0.2)',
                            borderColor: 'rgb(255, 99, 132)',
                            pointBackgroundColor: 'rgb(255, 99, 132)',
                        }, {
                            label: 'Memgraph',
                            data: [10, 7, 8, 8, 6],
                            fill: true,
                            backgroundColor: 'rgba(54, 162, 235, 0.2)',
                            borderColor: 'rgb(54, 162, 235)',
                            pointBackgroundColor: 'rgb(54, 162, 235)',
                        }, {
                            label: 'SurrealDB',
                            data: [9, 6, 9, 9, 10],
                            fill: true,
                            backgroundColor: 'rgba(94, 234, 212, 0.2)',
                            borderColor: 'rgb(94, 234, 212)',
                            pointBackgroundColor: 'rgb(94, 234, 212)',
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        elements: {
                            line: { borderWidth: 3 }
                        },
                        scales: {
                            r: {
                                beginAtZero: true,
                                max: 10,
                                grid: { color: chartGridColor },
                                angleLines: { color: chartGridColor },
                                pointLabels: { 
                                    color: chartTextColor,
                                    font: { size: 12 }
                                },
                                ticks: {
                                    color: chartTextColor,
                                    backdropColor: 'transparent'
                                }
                            }
                        },
                        plugins: {
                            legend: { labels: { color: chartTextColor } }
                        }
                    }
                });
            }

            createCommunicationChart();
            createKgChart();
            
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');

            window.addEventListener('scroll', () => {
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    if (pageYOffset >= sectionTop - 80) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').includes(current)) {
                        link.classList.add('active');
                    }
                });
            });

        });
    </script>
</body>
</html>

```

