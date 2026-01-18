---
type: Page
title: The Discretionary Trader's Weekly Cadence
description: null
icon: null
createdAt: '2025-08-03T06:43:35.831Z'
creationDate: 2025-08-03 01:43
modificationDate: 2025-08-03 01:44
tags: []
coverImage: null
---

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Discretionary Trader's Weekly Cadence</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #111827; /* bg-gray-900 */
        }
        .stage-card {
            background-color: #1F2937; /* bg-gray-800 */
            border: 1px solid #374151; /* border-gray-700 */
            transition: all 0.3s ease-in-out;
        }
        .stage-card:hover {
            border-color: #38BDF8; /* hover:border-sky-400 */
            transform: translateY(-5px);
        }
        .details-panel {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.5s ease-in-out, padding 0.5s ease-in-out;
            background-color: #111827;
            border-left: 2px solid #38BDF8; /* border-sky-400 */
        }
        .details-panel.open {
            max-height: 1000px; /* Large enough for content */
            padding-top: 1.5rem;
            padding-bottom: 1.5rem;
        }
        .highlight-text {
            color: #38BDF8; /* text-sky-400 */
        }
        .section-title {
            border-bottom: 2px solid #4B5563; /* border-gray-600 */
        }
        .step-item {
            background-color: #374151; /* bg-gray-700 */
        }
    </style>
</head>
<body class="text-gray-200 p-4 sm:p-6 md:p-8">

    <div class="max-w-5xl mx-auto">

        <!-- Header -->
        <header class="text-center mb-12">
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-2">The Discretionary Trader's Weekly Cadence</h1>
            <p class="text-lg sm:text-xl text-gray-400">Modeling the Expert Human Workflow</p>
        </header>

        <!-- Main Content -->
        <main>
            <!-- Visual First Artifact: Workflow Diagram -->
            <section class="mb-16">
                <h2 class="text-2xl font-bold text-white mb-6 section-title pb-2">The Trader's Workflow: From Strategy to Execution</h2>
                <div class="bg-gray-800 p-6 sm:p-8 rounded-lg border border-gray-700">
                    <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" class="w-full">
                        <!-- Definitions -->
                        <defs>
                            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style="stop-color:#0EA5E9;stop-opacity:1" />
                                <stop offset="100%" style="stop-color:#22D3EE;stop-opacity:1" />
                            </linearGradient>
                            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" fill="#6B7280" />
                            </marker>
                        </defs>

                        <!-- Stage 1: Strategic Foundation -->
                        <g transform="translate(50, 50)">
                            <rect x="-40" y="-25" width="80" height="50" rx="10" fill="#374151" />
                            <text x="0" y="-5" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="white" text-anchor="middle">Strategic</text>
                            <text x="0" y="10" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="white" text-anchor="middle">Foundation</text>
                             <text x="0" y="40" font-family="Inter, sans-serif" font-size="8" fill="#9CA3AF" text-anchor="middle">(Pre-Week)</text>
                        </g>

                        <!-- Stage 2: Tactical Loop -->
                        <g transform="translate(200, 50)">
                            <rect x="-40" y="-25" width="80" height="50" rx="10" fill="#374151" />
                            <text x="0" y="-5" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="white" text-anchor="middle">Tactical</text>
                            <text x="0" y="10" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="white" text-anchor="middle">Loop</text>
                            <text x="0" y="40" font-family="Inter, sans-serif" font-size="8" fill="#9CA3AF" text-anchor="middle">(Intra-Day)</text>
                        </g>

                        <!-- Stage 3: Feedback Loop -->
                        <g transform="translate(350, 50)">
                            <rect x="-40" y="-25" width="80" height="50" rx="10" fill="#374151" />
                            <text x="0" y="-5" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="white" text-anchor="middle">Feedback</text>
                            <text x="0" y="10" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="white" text-anchor="middle">Loop</text>
                             <text x="0" y="40" font-family="Inter, sans-serif" font-size="8" fill="#9CA3AF" text-anchor="middle">(Post-Market)</text>
                        </g>

                        <!-- Arrows -->
                        <path d="M 95,50 H 155" stroke="#6B7280" stroke-width="2" marker-end="url(#arrowhead)" />
                        <path d="M 245,50 H 305" stroke="#6B7280" stroke-width="2" marker-end="url(#arrowhead)" />
                        <path d="M 350,80 Q 200,150 50,80" stroke="#6B7280" stroke-width="2" fill="none" marker-end="url(#arrowhead)" />
                        
                        <text x="200" y="130" font-family="Inter, sans-serif" font-size="8" fill="#9CA3AF" text-anchor="middle">Review informs the next cycle's strategy</text>
                    </svg>
                </div>
            </section>

            <div id="infographic-container" class="space-y-4">

                <!-- Stage 1: Pre-Week Preparation -->
                <div class="stage-container">
                    <div id="stage-1" class="stage-card p-6 rounded-lg cursor-pointer flex justify-between items-center">
                        <div class="flex items-center space-x-4">
                            <div class="flex-shrink-0 bg-sky-900/50 p-3 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 highlight-text" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-white">1. Pre-Week Preparation</h3>
                                <p class="text-gray-400">The Strategic Foundation</p>
                            </div>
                        </div>
                        <svg id="arrow-1" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-500 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </div>
                    <div id="details-1" class="details-panel pl-6 ml-6">
                        <div class="space-y-4">
                            <div class="step-item p-4 rounded-md">
                                <h4 class="font-semibold text-white">Macro & News Context</h4>
                                <p class="text-sm text-gray-300">Absorb the macro narrative, review economic calendars (FOMC, CPI), and identify potential volatility catalysts for the week.</p>
                            </div>
                            <div class="step-item p-4 rounded-md">
                                <h4 class="font-semibold text-white">Higher Time-Frame Analysis</h4>
                                <p class="text-sm text-gray-300">Analyze weekly and daily charts to identify the dominant trend and map key support/resistance levels and moving averages.</p>
                            </div>
                            <div class="step-item p-4 rounded-md">
                                <h4 class="font-semibold text-white">Formulate a Game Plan</h4>
                                <p class="text-sm text-gray-300">Synthesize context and analysis into a flexible hypothesis for the week, outlining primary plans and event-based adjustments.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Stage 2: Intra-Day Execution -->
                <div class="stage-container">
                    <div id="stage-2" class="stage-card p-6 rounded-lg cursor-pointer flex justify-between items-center">
                        <div class="flex items-center space-x-4">
                            <div class="flex-shrink-0 bg-sky-900/50 p-3 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 highlight-text" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-white">2. Intra-Day Execution</h3>
                                <p class="text-gray-400">The Tactical Loop</p>
                            </div>
                        </div>
                        <svg id="arrow-2" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-500 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </div>
                    <div id="details-2" class="details-panel pl-6 ml-6">
                         <div class="space-y-4">
                            <div class="step-item p-4 rounded-md">
                                <h4 class="font-semibold text-white">Observe Price Action at Key Levels</h4>
                                <p class="text-sm text-gray-300">Watch market behavior at pre-defined support/resistance levels, looking for confirmation or rejection patterns.</p>
                            </div>
                            <div class="step-item p-4 rounded-md">
                                <h4 class="font-semibold text-white">Adapt to Real-Time Information</h4>
                                <p class="text-sm text-gray-300">Continuously monitor news and order flow to confirm or invalidate the initial game plan, adapting as necessary.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Stage 3: Post-Market Review -->
                <div class="stage-container">
                    <div id="stage-3" class="stage-card p-6 rounded-lg cursor-pointer flex justify-between items-center">
                        <div class="flex items-center space-x-4">
                            <div class="flex-shrink-0 bg-sky-900/50 p-3 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 highlight-text" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h5M20 20v-5h-5" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 11a8 8 0 1011.53-6.53" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13a8 8 0 10-11.53 6.53" /></svg>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-white">3. Post-Market Review</h3>
                                <p class="text-gray-400">The Feedback Loop</p>
                            </div>
                        </div>
                        <svg id="arrow-3" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-500 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </div>
                    <div id="details-3" class="details-panel pl-6 ml-6">
                        <div class="space-y-4">
                            <div class="step-item p-4 rounded-md">
                                <h4 class="font-semibold text-white">Trade Journaling</h4>
                                <p class="text-sm text-gray-300">Meticulously log every trade, including the rationale, outcome, and emotional state to create a rich dataset for analysis.</p>
                            </div>
                            <div class="step-item p-4 rounded-md">
                                <h4 class="font-semibold text-white">Performance Analysis</h4>
                                <p class="text-sm text-gray-300">Review the journal daily and weekly to analyze P&L, win rates, and adherence to the plan, refining strategies based on data.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Architectural Insight -->
            <section class="mt-16">
                <h2 class="text-2xl font-bold text-white mb-4 section-title pb-2">Architectural Insight</h2>
                <div class="bg-sky-900/30 border border-sky-700/50 p-6 rounded-lg">
                    <p class="text-sky-200 leading-relaxed">
                        This human workflow reveals a critical design principle: an autonomous system cannot treat all data as a flat firehose. It must have a <span class="font-bold">hierarchical architecture</span> that builds a high-level strategic context (from pre-market analysis) to guide its interpretation of and reaction to low-level, real-time data (from intra-day execution). This is a fundamentally <span class="font-bold">Bayesian process</span> of updating a prior belief with new evidence, which the system's design must reflect.
                    </p>
                </div>
            </section>
        </main>
    </div>

    <script>
        const stages = document.querySelectorAll('.stage-card');
        
        stages.forEach(stage => {
            stage.addEventListener('click', () => {
                const stageId = stage.id.split('-')[1];
                const detailsPanel = document.getElementById(`details-${stageId}`);
                const arrow = document.getElementById(`arrow-${stageId}`);

                // Close other open panels
                document.querySelectorAll('.details-panel.open').forEach(openPanel => {
                    if (openPanel.id !== `details-${stageId}`) {
                        openPanel.classList.remove('open');
                        const otherArrowId = openPanel.id.split('-')[1];
                        document.getElementById(`arrow-${otherArrowId}`).classList.remove('rotate-180');
                    }
                });

                // Toggle current panel
                detailsPanel.classList.toggle('open');
                arrow.classList.toggle('rotate-180');
            });
        });
    </script>

</body>
</html>

```

