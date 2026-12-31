// Lightweight AR/EN switcher for NexusLab standalone guides (zero loops, zero dependencies)
(function initNexusGuideI18n() {
  const LS_KEY = "nx27_lang";
  const path = (window.location.pathname || "").split("/").pop() || "index.html";

  function readSavedLang() {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "ar") {
        localStorage.setItem(LS_KEY, q);
        return q;
      }
      const saved = localStorage.getItem(LS_KEY);
      if (saved === "en" || saved === "ar") return saved;
      const siteLang = localStorage.getItem("bac_lang_2027") || localStorage.getItem("lang");
      if (siteLang === "en" || siteLang === "ar") return siteLang;
    } catch (_) {}
    return "ar";
  }

  function makeTable(headers, rows) {
    const th = headers.map((h) => `<th>${h}</th>`).join("");
    const tr = rows
      .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
      .join("");
    return `<table style="width:100%;border-collapse:collapse;margin:14px 0;font-size:.92rem;"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>`;
  }

  function makeGuide(badge, title, subtitle, bodyHtml) {
    return (
      `<span class="badge">${badge}</span>` +
      `<h1>${title}</h1>` +
      `<p class="lead">${subtitle}</p>` +
      bodyHtml +
      `<div style="margin-top:24px;padding-top:16px;border-top:1px solid rgba(148,163,184,0.22);display:flex;flex-wrap:wrap;gap:10px;">` +
      `<a href="guides.html" style="padding:9px 16px;border-radius:10px;background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.4);color:#38bdf8;text-decoration:none;font-weight:700;">All Guides (12)</a>` +
      `<a href="index.html" style="padding:9px 16px;border-radius:10px;background:rgba(251,191,36,0.14);border:1px solid rgba(251,191,36,0.4);color:#fbbf24;text-decoration:none;font-weight:700;">Home (83+ Tools)</a>` +
      `</div>`
    );
  }

  const EN_GUIDES = {
    "ai-guide-ar.html": {
      pageTitle: "AI vs ML vs DL vs GenAI Explained | NexusLab AI",
      html: makeGuide(
        "Simplified Technical Guide • 2027",
        "The Difference Between AI, Machine Learning, Deep Learning, and Generative AI",
        "A clear, practical breakdown of the four layers of modern AI with real code examples and comparison tables.",
        `<h2>1. Artificial Intelligence (AI) — The Broad Umbrella</h2>
        <p>Includes any software system simulating human reasoning, decision-making, or classification. Early AI relied on explicit <strong>if-else rules</strong> written by programmers.</p>
        <pre><code>function isSpam(text) {
  return text.includes("win prize") || text.includes("click link");
}</code></pre>
        <h2>2. Machine Learning (ML) — Learning From Data</h2>
        <p>Instead of hardcoding rules, ML algorithms train on labeled examples (spam vs. safe messages) to learn weights and statistical patterns automatically.</p>
        <h2>3. Deep Learning (DL) — Multi-Layer Neural Networks</h2>
        <p>DL uses deep artificial neural networks that automatically extract complex features from raw images, audio, and text without manual feature engineering.</p>
        <h2>4. Generative AI (GenAI) — Creating New Content</h2>
        <p>Built on massive architectures such as Transformers, GenAI generates brand-new text, code, summaries, and images from context prompts.</p>
        <h2>Side-by-Side Comparison</h2>` +
        makeTable(
          ["Layer", "Core Mechanism", "Typical Examples"],
          [
            ["AI", "Logical rules, search & decision trees", "Classic chess engines, rule-based filters"],
            ["ML", "Statistical learning from labeled data", "Spam detection, price forecasting"],
            ["DL", "Deep multi-layer neural networks", "CNNs for vision, speech recognition"],
            ["GenAI", "Large foundation models generating content", "LLMs, coding assistants, image synthesis"]
          ]
        ) +
        `<h2>How the Developer's Role Has Changed</h2>
        <p>Developers now spend less time typing repetitive boilerplate and more time designing clean architecture, writing precise requirements, reviewing generated code, and testing edge cases and security before deployment.</p>`
      )
    },

    "ocr-arabic-guide.html": {
      pageTitle: "Arabic & English Image to Text (OCR) Guide | NexusLab AI",
      html: makeGuide(
        "Image Processing Guide • 2027",
        "How to Extract Arabic and English Text From Images Accurately",
        "Practical steps to convert photos, screenshots, and scanned documents into editable text directly in your browser.",
        `<h2>How OCR Handles Arabic Text</h2>
        <p>Optical Character Recognition (OCR) is more challenging for Arabic than English because Arabic letters connect together, change shape depending on position, and rely on closely spaced dots and diacritics. Modern engines use deep neural networks with language context to reduce misreads.</p>
        <h2>Stages of Converting an Image to Text</h2>
        <ol>
          <li><strong>Preprocessing:</strong> Grayscale conversion, contrast enhancement, and noise removal.</li>
          <li><strong>Deskewing:</strong> Straightening slightly tilted photos or scans.</li>
          <li><strong>Layout Analysis:</strong> Detecting paragraphs, columns, tables, and RTL reading order.</li>
          <li><strong>Recognition & Context Check:</strong> Extracting characters and correcting ambiguous words.</li>
        </ol>
        <h2>Common Capture Issues & Fixes</h2>` +
        makeTable(
          ["Issue", "Effect", "Quick Fix"],
          [
            ["Dim lighting or shadow", "Missing words or swapped dots", "Shoot near even daylight without direct flash"],
            ["Tilted camera angle", "Merged or skipped lines", "Hold camera parallel to the page and crop edges"],
            ["Messy handwriting", "Lower accuracy than print", "Use clear print or proofread output carefully"]
          ]
        ) +
        `<h2>Privacy With Browser-Based OCR</h2>
        <p>NexusLab's OCR runs locally inside your browser using JavaScript and WebAssembly, so your study notes and private documents are processed on your device without being stored on external servers.</p>`
      )
    },

    "python-browser-guide.html": {
      pageTitle: "Run Python 3 in the Browser for Free | NexusLab AI",
      html: makeGuide(
        "Browser Programming Guide • 2027",
        "How to Learn and Run Python Directly in Your Browser",
        "Execute Python 3 and SQLite locally inside your browser with WebAssembly — no installation, no sign-up, full privacy.",
        `<h2>Why WebAssembly Makes Browser Python Possible</h2>
        <p>Tools like Pyodide compile Python 3 into <strong>WebAssembly (WASM)</strong> binary code that runs directly on your device. Instead of waiting for a remote server, your browser executes code locally — ideal for phones, tablets, and school computers where installing software is restricted.</p>
        <h2>Browser Python vs Local Installation</h2>` +
        makeTable(
          ["Criteria", "Browser Python (WASM)", "Local Install (VS Code)"],
          [
            ["Setup time", "Instant — zero setup", "Requires Python, pip & venv"],
            ["Phone & tablet support", "Full support", "Limited"],
            ["Large ML training", "Best for learning & exercises", "Best for large datasets & GPUs"],
            ["Privacy", "Code stays on your device", "Fully local"]
          ]
        ) +
        `<h2>Try This Example Right Now</h2>
        <pre><code>scores = [88, 92, 79, 95, 84]
avg = sum(scores) / len(scores)
highest = max(scores)
print("Average:", round(avg, 2))
print("Highest:", highest)
print("Status:", "Excellent" if avg >= 85 else "Good")</code></pre>
        <h2>Combine Python With SQLite</h2>
        <p>You can import the built-in <code>sqlite3</code> module inside the browser to create relational tables, run SQL queries, and generate quick reports while practicing real backend data skills.</p>`
      )
    },

    "prompt-engineering-ar.html": {
      pageTitle: "Prompt Engineering & Hallucination Detection | NexusLab AI",
      html: makeGuide(
        "Generative AI Guide • 2027",
        "How to Write Professional AI Prompts and Avoid Hallucinations",
        "A practical framework for clear instructions, structured outputs, and verifying AI-generated facts reliably.",
        `<h2>The Four Pillars of a Strong Prompt</h2>` +
        makeTable(
          ["Element", "What It Defines", "Quick Example"],
          [
            ["Role", "Expected expertise", "Act as a high-school CS tutor"],
            ["Context", "Level & goal", "I am preparing for a practical SQL quiz"],
            ["Format", "Output structure", "Use a 3-column table + 3 practice questions"],
            ["Constraints", "What to avoid", "Stay concise and never invent unverified numbers"]
          ]
        ) +
        `<h2>How to Catch AI Hallucinations</h2>
        <p>Hallucinations happen when a language model predicts plausible-sounding words, statistics, or links that are factually wrong. Always follow four checks:</p>
        <ul>
          <li>Verify dates, statistics, and URLs against the original source.</li>
          <li>Ask for step-by-step reasoning instead of only the final answer.</li>
          <li>Run and test generated code on edge cases (empty inputs, negative values).</li>
          <li>Give permission to say "I don't know" when information is uncertain.</li>
        </ul>
        <h2>Weak vs Strong Prompt</h2>
        <p><strong>Weak:</strong> "Tell me about Python."</p>
        <p><strong>Strong:</strong> "Explain the difference between List, Tuple, and Dictionary in Python for a beginner using a 3-column table, one short code snippet each, and one unsolved practice exercise."</p>`
      )
    },

    "webassembly-guide-ar.html": {
      pageTitle: "WebAssembly (WASM) in the Browser Explained | NexusLab AI",
      html: makeGuide(
        "Web Development Guide • 2027",
        "What Is WebAssembly and How Does It Run Python & SQLite in the Browser?",
        "Understand how compiled languages execute near native speed safely inside any modern web browser.",
        `<h2>What Is WebAssembly (WASM)?</h2>
        <p>WebAssembly is a low-level binary instruction format designed as a portable compilation target for languages like C, C++, Rust, and Python. It runs alongside JavaScript inside a secure browser sandbox at near-native speed.</p>
        <h2>JavaScript vs WebAssembly</h2>` +
        makeTable(
          ["Feature", "JavaScript", "WebAssembly (WASM)"],
          [
            ["Format", "Readable text source", "Compact binary module (.wasm)"],
            ["Best for", "UI, DOM, events, async flows", "Heavy math, OCR, compilers, databases"],
            ["Languages", "JavaScript / TypeScript", "C, C++, Rust, Go, Python (via Pyodide)"]
          ]
        ) +
        `<h2>Why It Matters for Students & Developers</h2>
        <p>WebAssembly turns the browser into a zero-install engineering lab — allowing students to run SQLite databases, Python scripts, OCR engines, and physics simulations safely on any device with zero server fees.</p>`
      )
    },

    "neural-networks-explained-ar.html": {
      pageTitle: "How Artificial Neural Networks Work | NexusLab AI",
      html: makeGuide(
        "Deep Learning Guide • 2027",
        "How Do Artificial Neural Networks Work? A Clear Practical Guide",
        "From a single neuron, weights, and activation functions to loss calculation and backpropagation.",
        `<h2>1. Anatomy of a Single Neuron (Perceptron)</h2>
        <p>A neuron takes numeric inputs, multiplies each by a learned <strong>weight</strong>, adds a <strong>bias</strong>, and passes the sum through an <strong>activation function</strong> such as ReLU or Sigmoid to produce an output.</p>
        <pre><code>// Weighted sum + ReLU activation
const z = x1 * w1 + x2 * w2 + bias;
const output = Math.max(0, z);</code></pre>
        <h2>2. Layers: Input, Hidden, Output</h2>
        <p>Stacking neurons into hidden layers lets networks learn simple patterns early (edges, syllables) and complex concepts deeper (faces, sentences, meaning).</p>
        <h2>3. How Networks Learn (Backpropagation)</h2>
        <ol>
          <li><strong>Forward Pass:</strong> Compute a prediction.</li>
          <li><strong>Loss:</strong> Measure how far the prediction is from the true label.</li>
          <li><strong>Backward Pass:</strong> Compute gradients showing how each weight contributed to the error.</li>
          <li><strong>Update:</strong> Slightly adjust weights using gradient descent to reduce future error.</li>
        </ol>`
      )
    },

    "sqlite-browser-guide-ar.html": {
      pageTitle: "SQLite & SQL Commands Beginner Guide | NexusLab AI",
      html: makeGuide(
        "Database Guide • 2027",
        "SQLite for Beginners: Essential SQL Commands in the Browser",
        "Learn how to create tables, insert records, filter queries, and join relational data step by step.",
        `<h2>Why SQLite Is Great for Learning</h2>
        <p>SQLite is the world's most widely deployed database engine. It stores an entire relational database inside a single lightweight file and can run directly inside your browser via WebAssembly.</p>
        <h2>Essential SQL Commands</h2>
        <pre><code>CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  score INTEGER
);

INSERT INTO students (name, score) VALUES ('Mohamed', 95), ('Ali', 88);

SELECT name, score FROM students WHERE score >= 90 ORDER BY score DESC;</code></pre>
        <h2>Key Concepts to Master</h2>
        <ul>
          <li><strong>Primary Key:</strong> Unique identifier for every row.</li>
          <li><strong>Foreign Key:</strong> Links records across related tables.</li>
          <li><strong>JOIN:</strong> Combines data from two or more tables in a single query.</li>
          <li><strong>GROUP BY:</strong> Summarizes records using <code>COUNT</code>, <code>AVG</code>, or <code>SUM</code>.</li>
        </ul>`
      )
    },

    "cybersecurity-students-ar.html": {
      pageTitle: "Digital Security & API Key Protection Guide | NexusLab AI",
      html: makeGuide(
        "Cybersecurity Guide • 2027",
        "Digital Security for Students & Developers: Protecting Accounts and API Keys",
        "Avoid the most common beginner mistakes on GitHub and learn how to keep secret tokens safe.",
        `<h2>Never Hardcode Secret API Keys on GitHub</h2>
        <p>One of the most common mistakes beginners make is placing private API keys directly inside frontend JavaScript files (<code>script.js</code>) or public repositories. Automated bots scan GitHub continuously and abuse exposed keys within minutes.</p>
        <h2>Safe Architecture for Web Projects</h2>
        <ul>
          <li><strong>Use a Backend Proxy:</strong> Keep API keys inside environment variables on a serverless worker (such as Cloudflare Workers).</li>
          <li><strong>Restrict Keys:</strong> Limit keys by allowed HTTP referrer domains and strict quotas.</li>
          <li><strong>Use <code>.gitignore</code>:</strong> Never commit <code>.env</code> files containing credentials.</li>
          <li><strong>Enable 2FA:</strong> Always protect GitHub, Google, and hosting accounts with two-factor authentication.</li>
        </ul>`
      )
    },

    "how-llms-work-ar.html": {
      pageTitle: "How Large Language Models (LLMs) Work | NexusLab AI",
      html: makeGuide(
        "AI Foundations Guide • 2027",
        "How Do Large Language Models (LLMs) Work? From Tokens to Transformers",
        "Follow the complete journey from typing a prompt to generating each word using embeddings and self-attention.",
        `<h2>Step 1: Tokenization</h2>
        <p>Models do not read words directly. Text is split into subword chunks called <strong>tokens</strong> and converted into integer IDs.</p>
        <h2>Step 2: Embeddings</h2>
        <p>Each token ID is mapped into a high-dimensional vector that captures semantic meaning and relationships between concepts.</p>
        <h2>Step 3: Self-Attention (Transformers)</h2>
        <p>Attention layers let the model weigh how strongly every token relates to every other token in the prompt, resolving pronouns, context, and intent.</p>
        <h2>Step 4: Next-Token Prediction</h2>
        <p>At each step the model outputs a probability distribution over the entire vocabulary and samples the next token — repeating until the answer is complete. That probabilistic nature explains both their fluency and why hallucinations can occur without verification.</p>`
      )
    },

    "study-skills-ai-ar.html": {
      pageTitle: "Using AI Effectively for Studying & Research | NexusLab AI",
      html: makeGuide(
        "Learning & Research Guide • 2027",
        "How to Use AI Smartly for Studying and Scientific Research",
        "Turn AI into a personal tutor that deepens real understanding instead of replacing your own thinking.",
        `<h2>Best Ways Students Can Use AI</h2>
        <ul>
          <li><strong>Explain Differently:</strong> Ask for an analogy, visual summary, or step-by-step breakdown of tough topics.</li>
          <li><strong>Active Recall Quizzes:</strong> Ask AI to generate 5–10 practice questions without showing answers until you respond.</li>
          <li><strong>Error Diagnosis:</strong> Paste your own attempt first and ask where your logic went wrong.</li>
          <li><strong>Study Planning:</strong> Break a syllabus into realistic daily blocks leading up to exams.</li>
        </ul>
        <h2>What to Avoid</h2>
        <p>Copying complete answers without understanding them hurts long-term retention and exam performance. Always verify formulas, definitions, and historical facts against your official textbook or trusted sources.</p>`
      )
    },

    "html-css-js-roadmap-ar.html": {
      pageTitle: "Beginner Web Development Roadmap (HTML, CSS, JS) | NexusLab AI",
      html: makeGuide(
        "Web Development Guide • 2027",
        "Beginner Web Development Roadmap: From HTML & CSS to Publishing Your First Site",
        "A clear step-by-step path to building responsive websites and hosting them for free on GitHub Pages.",
        `<h2>Phase 1: HTML (Structure)</h2>
        <p>Learn semantic tags (<code>header</code>, <code>main</code>, <code>article</code>, <code>nav</code>, <code>footer</code>), accessible forms, tables, and clean meta tags for SEO.</p>
        <h2>Phase 2: CSS (Layout & Design)</h2>
        <p>Master Flexbox, CSS Grid, responsive media queries, custom properties (variables), and dark/light themes.</p>
        <h2>Phase 3: JavaScript (Interactivity)</h2>
        <p>Practice DOM manipulation, event listeners, <code>fetch()</code> APIs, <code>localStorage</code>, and clean error handling.</p>
        <h2>Phase 4: Publish Free on GitHub Pages</h2>
        <p>Push your project to a public GitHub repository, enable GitHub Pages on the <code>main</code> branch, add a valid <code>sitemap.xml</code>, and submit it to Google Search Console.</p>`
      )
    },

    "computer-vision-cnn-ar.html": {
      pageTitle: "Computer Vision & CNNs Explained | NexusLab AI",
      html: makeGuide(
        "Deep Learning Guide • 2027",
        "Introduction to Computer Vision and Convolutional Neural Networks (CNNs)",
        "Learn how computers convert grids of pixel numbers into edges, textures, shapes, and recognized objects.",
        `<h2>How Computers See Images</h2>
        <p>To a computer, an image is simply a matrix of numbers representing pixel brightness (0–255) across Red, Green, and Blue color channels.</p>
        <h2>Core Building Blocks of a CNN</h2>
        <ol>
          <li><strong>Convolution Layer:</strong> Small filters slide across the image to detect edges, corners, and textures.</li>
          <li><strong>Activation (ReLU):</strong> Introduces non-linearity so the network can learn complex patterns.</li>
          <li><strong>Pooling Layer:</strong> Shrinks feature maps to keep key signals while lowering compute cost.</li>
          <li><strong>Fully Connected Layer:</strong> Combines extracted features to classify the object.</li>
        </ol>
        <h2>Real-World Applications</h2>
        <p>CNNs power medical scan analysis, optical character recognition (OCR), autonomous driving perception, satellite imagery classification, and quality inspection in manufacturing.</p>`
      )
    },

    "guides.html": {
      pageTitle: "NexusLab Guides & Tutorials Library (12 Guides) | NexusLab AI",
      html: makeGuide(
        "Knowledge Library • 2026–2027",
        "NexusLab Guides & Tutorials Library",
        "Browse all 12 practical guides covering AI, Deep Learning, WebAssembly, Python, SQLite, OCR, Cybersecurity, and Web Development.",
        `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:16px;">
          <a href="ai-guide-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">AI Hierarchy Explained</strong><span style="font-size:.85rem;color:#cbd5e1;">AI vs ML vs DL vs GenAI with code examples.</span></a>
          <a href="ocr-arabic-guide.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">Image to Text (OCR)</strong><span style="font-size:.85rem;color:#cbd5e1;">Extract Arabic & English text accurately in-browser.</span></a>
          <a href="python-browser-guide.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">Python in the Browser</strong><span style="font-size:.85rem;color:#cbd5e1;">Run Python 3 & SQLite locally via WebAssembly.</span></a>
          <a href="prompt-engineering-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">Prompt Engineering</strong><span style="font-size:.85rem;color:#cbd5e1;">Write clear prompts & catch AI hallucinations.</span></a>
          <a href="webassembly-guide-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">WebAssembly Guide</strong><span style="font-size:.85rem;color:#cbd5e1;">Near-native execution inside modern browsers.</span></a>
          <a href="neural-networks-explained-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">Neural Networks</strong><span style="font-size:.85rem;color:#cbd5e1;">Neurons, weights, activations & backpropagation.</span></a>
          <a href="sqlite-browser-guide-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">SQLite & SQL</strong><span style="font-size:.85rem;color:#cbd5e1;">Tables, queries, filters & joins in-browser.</span></a>
          <a href="cybersecurity-students-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">Digital Security</strong><span style="font-size:.85rem;color:#cbd5e1;">Protect API keys, GitHub & cloud accounts.</span></a>
          <a href="how-llms-work-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">How LLMs Work</strong><span style="font-size:.85rem;color:#cbd5e1;">Tokens, embeddings & self-attention explained.</span></a>
          <a href="study-skills-ai-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">AI for Studying</strong><span style="font-size:.85rem;color:#cbd5e1;">Active recall, quizzes & smart exam prep.</span></a>
          <a href="html-css-js-roadmap-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">Web Dev Roadmap</strong><span style="font-size:.85rem;color:#cbd5e1;">From HTML/CSS/JS to publishing free online.</span></a>
          <a href="computer-vision-cnn-ar.html" style="display:block;padding:14px;border-radius:12px;background:rgba(30,41,59,0.75);border:1px solid rgba(148,163,184,0.25);color:#f8fafc;text-decoration:none;"><strong style="color:#fbbf24;display:block;margin-bottom:4px;">Computer Vision & CNNs</strong><span style="font-size:.85rem;color:#cbd5e1;">How pixel arrays become recognized objects.</span></a>
        </div>`
      )
    }
  };

  function injectToggleAndApply() {
    const entry = EN_GUIDES[path];
    if (!entry) return;

    const article = document.querySelector("article");
    if (!article) return;

    if (!article.dataset.arHtml) {
      article.dataset.arHtml = article.innerHTML;
      article.dataset.arTitle = document.title;
    }

    const header = document.querySelector("header") || document.querySelector(".top-bar") || document.querySelector("nav");
    const footer = document.querySelector("footer");
    if (header && !header.dataset.arHtml) header.dataset.arHtml = header.innerHTML;
    if (footer && !footer.dataset.arHtml) footer.dataset.arHtml = footer.innerHTML;

    // Create floating sleek toggle button (never breaks header layout)
    let btn = document.getElementById("nx27GuideLangBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "nx27GuideLangBtn";
      btn.type = "button";
      btn.style.cssText =
        "position:fixed;top:14px;left:14px;z-index:9999;padding:8px 14px;border-radius:999px;" +
        "border:1px solid rgba(56,189,248,0.55);background:rgba(15,23,42,0.92);color:#38bdf8;" +
        "font-family:inherit;font-size:.82rem;font-weight:800;cursor:pointer;" +
        "box-shadow:0 8px 20px rgba(0,0,0,0.35);backdrop-filter:blur(8px);";
      btn.addEventListener("click", () => {
        const next = document.documentElement.lang === "en" ? "ar" : "en";
        try { localStorage.setItem(LS_KEY, next); } catch (_) {}
        applyLang(next);
      });
      document.body.appendChild(btn);
    }

    function applyLang(lang) {
      const en = lang === "en";
      document.documentElement.lang = en ? "en" : "ar";
      document.documentElement.dir = en ? "ltr" : "rtl";
      document.body.style.direction = en ? "ltr" : "rtl";
      document.body.style.textAlign = en ? "left" : "right";

      if (en) {
        document.title = entry.pageTitle;
        article.innerHTML = entry.html;
        article.style.direction = "ltr";
        article.style.textAlign = "left";
        if (header) {
          header.innerHTML =
            `<a href="index.html" style="color:#fbbf24;text-decoration:none;font-weight:800;">Home (83+ Tools) &larr;</a>` +
            `<span style="color:#38bdf8;font-weight:800;">NexusLab AI</span>`;
        }
        if (footer) {
          footer.innerHTML =
            `<p><a href="index.html">Home</a> | <a href="guides.html">Guides</a> | <a href="about.html">About</a> | <a href="privacy.html">Privacy</a> | <a href="terms.html">Terms</a> | <a href="contact.html">Contact</a></p>` +
            `<p>&copy; 2026 - 2027 NexusLab AI &mdash; Mohamed Emad Abbas</p>`;
        }
        btn.textContent = "العربية";
      } else {
        document.title = article.dataset.arTitle;
        article.innerHTML = article.dataset.arHtml;
        article.style.direction = "rtl";
        article.style.textAlign = "";
        if (header && header.dataset.arHtml) header.innerHTML = header.dataset.arHtml;
        if (footer && footer.dataset.arHtml) footer.innerHTML = footer.dataset.arHtml;
        btn.textContent = "EN";
      }
    }

    applyLang(readSavedLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectToggleAndApply);
  } else {
    injectToggleAndApply();
  }
})();
