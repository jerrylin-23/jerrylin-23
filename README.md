<div align="center">

<a href="https://jerrylin23.vercel.app/">
  <img src="banner.svg" width="100%" alt="Jerry Lin, Software Engineer" />
</a>

<br />

<p align="center">
  <a href="https://jerrylin23.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-jerrylin23.vercel.app-e07449?style=flat-square&labelColor=111110" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/jerrylin04"><img src="https://img.shields.io/badge/LinkedIn-jerrylin04-181816?style=flat-square&labelColor=111110" alt="LinkedIn" /></a>
  <a href="mailto:jy3lin@uwaterloo.ca"><img src="https://img.shields.io/badge/Email-jy3lin%40uwaterloo.ca-181816?style=flat-square&labelColor=111110" alt="Email" /></a>
  <a href="https://leetcode.com/u/Jerry_lin23/"><img src="https://img.shields.io/badge/LeetCode-Jerry__lin23-181816?style=flat-square&labelColor=111110" alt="LeetCode" /></a>
  <img src="https://komarev.com/ghpvc/?username=jerrylin-23&color=181816&style=flat-square&label=Views&labelColor=111110" alt="Profile Views" />
</p>

<sub>
  <a href="#about">About</a> &nbsp;&middot;&nbsp;
  <a href="#experience">Experience</a> &nbsp;&middot;&nbsp;
  <a href="#selected-projects">Projects</a> &nbsp;&middot;&nbsp;
  <a href="#metrics">Metrics</a> &nbsp;&middot;&nbsp;
  <a href="#technical-stack">Stack</a>
</sub>

</div>

<br />

<img src="divider.svg" width="100%" alt="" />

## About

Double-degree student in Computer Science at the **University of Waterloo** and Business Administration at **Wilfrid Laurier University** (expected Dec 2027). Currently finishing a Software Engineer internship at **Royal Bank of Canada** building cloud wealth services and enterprise AI agent tooling, and joining **Amazon** (Devices and Data Privacy) for Winter 2027. Previously completed two terms at **AutoTrader.ca** and a term at **HeadsUp Group & iVirtual**.

My work focuses on systems that stay fast and legible under real load: MCP workflows for coding agents, distributed backends and data pipelines, fine-tuned models, and full-stack tools. Looking for **Summer 2027** Software, ML, or Data Engineering internships.

Outside of work terms, I work through LeetCode and build game mods, including a [Granblue Fantasy Relink mod](https://www.nexusmods.com/granbluefantasyrelink/mods/54) with **29,000+ downloads** on Nexus Mods.

<br />

<img src="divider.svg" width="100%" alt="" />

## Experience

### Amazon · Incoming Software Engineer Intern
<sub>Toronto, ON &middot; Jan 2027 - Apr 2027</sub>
* Devices and Data Privacy

### Royal Bank of Canada · Software Engineer Intern
<sub>Toronto, ON &middot; Sept 2026 - Dec 2026</sub>
* Built a Node.js/TypeScript CRM microservice on AWS and OpenShift serving **30,000+ requests/day** via REST and Apollo GraphQL APIs with Redis-cached auth tokens, feeding client data to wealth apps and enterprise AI agents.
* Saved **$50,000+/year** by implementing an in-house MCP server to replace Salesforce MCP for CRM agents.
* Reduced p95 latency by **70%** during peak load on AWS and Kubernetes (OpenShift) via Horizontal Pod Autoscaling (HPA), load balancing, and cluster-wide Redis rate limiting.
* Cut Snowflake API response time by **600 ms** and added comprehensive error logging by migrating custom Axios REST integrations to the official Snowflake SDK.

### AutoTrader.ca · Software Engineer Intern
<sub>Toronto, ON &middot; Jan 2025 - Apr 2025, Sept 2025 - Dec 2025</sub>
* Cut Python listings pipeline runtime from **4 hours** to under **15 minutes** across **500K+** listings on AWS using parallel workers and Redis caching for third-party API responses.
* Cut failed-request investigation time by **26%** with structured, correlated JSON logging, exponential-backoff retries, and circuit breakers across production microservices.
* Replaced manual weekly search reports for **20+** product stakeholders with Python ETL into PostgreSQL and Tableau.
* Ranked **20K+** articles for editorial prioritization with a scikit-learn regression and cohort scoring engine.

### HeadsUp Group & iVirtual · Software Engineer Intern
<sub>Toronto, ON &middot; Jan 2024 - Apr 2024</sub>
* Saved **300+ engineering hours/year** by consolidating **4** databases into a unified AWS data warehouse and automating sync pipelines across Dockerized Python and Node.js services.
* Increased active users by **40%** in a Seattle Kraken NHL rewards pilot (**200+** users) via segmented SendGrid alerts.

<br />

<img src="divider.svg" width="100%" alt="" />

## Selected Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/pm-data-platform"><b>Prediction Markets Order Flow</b></a> <sup>↗</sup><br />
      <sub><code>C++20</code> <code>Python</code> <code>Kafka</code> <code>SQLite</code> <code>FastAPI</code> <code>Parquet</code></sub><br /><br />
      <ul>
        <li>Processed <b>127 book states/s</b> across 8 live Polymarket markets (16 books) with durable SQLite storage, transactional Kafka workers, Kalshi WebSocket support, and sequence-gap recovery at <b>27 ms p99</b> latency.</li>
        <li>Benchmarked a C++20 order book at <b>234K updates/s</b> (1,000 levels/side), <b>12x</b> Python reference throughput.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/gh-pr-reviewer"><b>Agentic GitHub PR Reviewer</b></a> <sup>↗</sup><br />
      <sub><code>Python</code> <code>Electron</code> <code>React</code> <code>TypeScript</code> <code>GitHub CLI</code></sub><br /><br />
      <ul>
        <li>Shipped a packaged macOS Electron app with <b>3 parallel AI agents</b> and a moderator verifying findings against the diff into one consensus report, achieving a <b>2.2x</b> wall-time speedup.</li>
        <li>Added agent-failure fallbacks, isolated credentials in a token-guarded local API, and gated <code>gh</code> comment posts on approval.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/DeepSeek-LeetCode-Oriented-Training"><b>DeepSeek-Coder Fine-Tuning</b></a> <sup>↗</sup><br />
      <sub><code>Python</code> <code>PyTorch</code> <code>Hugging Face</code> <code>QLoRA</code> <code>Ollama</code></sub><br /><br />
      <ul>
        <li>Fine-tuned DeepSeek-Coder <b>6.7B</b> on <b>2,400</b> LeetCode problems with 4-bit QLoRA, raising pass@1 from <b>24% to 34%</b> (<b>28.6%</b> on hard problems) on a 100-problem benchmark.</li>
        <li>Built a sandboxed test harness to score generated code, merged LoRA adapters, and exported weights to GGUF for Ollama.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/tokenmaxxing"><b>MCP Handoff Portal</b></a> <sup>↗</sup><br />
      <sub><code>Python</code> <code>FastMCP</code> <code>PyWebview</code> <code>Tailscale Funnel</code> <code>PyInstaller</code></sub><br /><br />
      <ul>
        <li>Built a desktop tool converting ChatGPT Web plans into structured Markdown specs for Codex CLI execution, splitting planning from implementation.</li>
        <li>Exposed Git state and files over Tailscale Funnel through <b>5 FastMCP tools</b> scoped to one granted workspace with per-call permission checks, path-traversal blocking, and single-hostname lock.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/IntelliCal"><b>IntelliCal</b></a> <sup>↗</sup> &nbsp;<sub>(<a href="https://www.youtube.com/shorts/UCFAg8bHJJc">Demo</a>)</sub><br />
      <sub><code>Kotlin</code> <code>Jetpack Compose</code> <code>Material 3</code> <code>Gemini AI</code> <code>Supabase</code></sub><br /><br />
      <ul>
        <li>Led sprint planning for a 4-person team across 4 sprints delivering a Kotlin Android app with Gemini meal analysis and Supabase authentication.</li>
        <li>Cut nutrition estimate variability by <b>40%</b> with tuned JSON-mode retries and saved <b>20 seconds</b> per entry versus manual logging.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <a href="https://alpha-radar-b725ddaf6ce0.herokuapp.com/"><b>Alpha Radar</b></a> <sup>↗</sup> &nbsp;<sub>(<a href="https://github.com/jerrylin-23/Alpha_Radar">Repo</a>)</sub><br />
      <sub><code>Python</code> <code>Flask</code> <code>React</code> <code>TypeScript</code> <code>pandas</code> <code>TradingView</code></sub><br /><br />
      <ul>
        <li>Vectorized pandas and NumPy scanner over <b>500+</b> S&amp;P 500 and Nasdaq 100 tickers detecting institutional price levels, fair value gaps, and equal highs and lows.</li>
        <li>Event-driven backtesting engine recording a <b>74% win rate</b> across <b>700+</b> historical trades on NVDA, GOOGL, and AAPL with live TradingView charts.</li>
      </ul>
    </td>
  </tr>
</table>

<br />

<img src="divider.svg" width="100%" alt="" />

## Metrics

<p align="center">
  <a href="https://github.com/jerrylin-23">
    <img src="github_stats.svg" width="49%" alt="GitHub Stats" />
  </a>
  <a href="https://github.com/jerrylin-23">
    <img src="https://github-readme-streak-stats.herokuapp.com/?user=jerrylin-23&background=111110&border=262624&border_radius=10&ring=e07449&fire=e07449&currStreakLabel=e07449&sideNums=f2f0e8&currStreakNum=f2f0e8&sideLabels=9e9b90&dates=848178&stroke=262624" width="49%" alt="GitHub Streak" />
  </a>
</p>
<p align="center">
  <a href="https://github.com/jerrylin-23?tab=repositories">
    <img src="top_languages.svg" width="49%" alt="Top Languages" />
  </a>
  <a href="https://leetcode.com/u/Jerry_lin23/">
    <img src="leetcode_stats.svg" width="49%" alt="LeetCode Stats" />
  </a>
</p>

<br />

<img src="divider.svg" width="100%" alt="" />

## Technical Stack

| Area | Tools |
| :--- | :--- |
| **Languages** | `C/C++` `Python` `TypeScript` `JavaScript` `SQL` `Java` `Kotlin` `Bash` |
| **Frameworks & APIs** | `React` `Apollo GraphQL` `REST` `Node.js` `Electron` `FastAPI` `Express.js` `Next.js` `Flask` `FastMCP` |
| **Cloud & Tools** | `AWS (Lambda, S3, EC2)` `Kubernetes` `OpenShift` `Docker` `Redis` `Kafka` `PostgreSQL` `SQLite` `Snowflake` `Linux` `Git` `CI/CD` `MongoDB` |
| **Libraries & ML** | `PyTorch` `Hugging Face` `LoRA/QLoRA` `scikit-learn` `pandas` `NumPy` `Parquet` |

<br />

<a href="mailto:jy3lin@uwaterloo.ca">
  <img src="footer.svg" width="100%" alt="Open to Summer 2027 Software, ML, and Data Engineering Internships" />
</a>

<!-- Keywords: Software Engineer Intern · Machine Learning Engineer · Data Engineer · Agent Tooling · MCP · Distributed Backends · C++20 · Python · TypeScript · React · Node.js · Apollo GraphQL · AWS · Kubernetes · OpenShift · Redis · Kafka · PyTorch · QLoRA · Snowflake · Summer 2027 -->
