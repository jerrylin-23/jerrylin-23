<div align="center">

<a href="https://jerrylin23.vercel.app/">
  <img src="banner.svg" width="100%" alt="Jerry Lin, Software Engineer" />
</a>

<br />

<p align="center">
  <a href="https://jerrylin23.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-jerrylin23.vercel.app-e07449?style=flat-square&labelColor=111110" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/jerrylin04"><img src="https://img.shields.io/badge/LinkedIn-jerrylin04-181816?style=flat-square&labelColor=111110" alt="LinkedIn" /></a>
  <a href="mailto:jy3lin@uwaterloo.ca"><img src="https://img.shields.io/badge/Email-jy3lin%40uwaterloo.ca-181816?style=flat-square&labelColor=111110" alt="Email" /></a>
</p>

<sub>
  <a href="#about">About</a> &nbsp;&middot;&nbsp;
  <a href="#experience">Experience</a> &nbsp;&middot;&nbsp;
  <a href="#selected-projects">Projects</a> &nbsp;&middot;&nbsp;
  <a href="#technical-stack">Stack</a>
</sub>

</div>

<br />

<img src="divider.svg" width="100%" alt="" />

## About

Double-degree student in Computer Science at the **University of Waterloo** and Business Administration at **Wilfrid Laurier University** (expected Dec 2027). Incoming Software Engineer Intern at **Amazon** (Winter 2027, Devices and Data Privacy), following completed internships at **Royal Bank of Canada** (Fall 2026), **AutoTrader.ca** (two terms), and **HeadsUp Group & iVirtual**.

My work focuses on distributed systems, AI infrastructure, and forward-deployed software: low-latency C++20/Kafka systems, production MCP servers and multi-agent developer tooling, LLM fine-tuning and evaluation, and cloud-native backend services. Targeting **SWE, FDE, and AI Infrastructure** roles.

Outside of work terms, I build and maintain community software, including a [Granblue Fantasy Relink mod](https://www.nexusmods.com/granbluefantasyrelink/mods/54) with **29,000+ downloads** on Nexus Mods.

<br />

<img src="divider.svg" width="100%" alt="" />

## Experience

### Amazon · Incoming Software Engineer Intern
<sub>Toronto, ON &middot; Jan 2027 - Apr 2027</sub>
* Devices and Data Privacy

### Royal Bank of Canada · Software Engineer Intern
<sub>Toronto, ON &middot; Sept 2026 - Dec 2026</sub>
* Served **30,000+ daily requests** to wealth apps and enterprise AI agents via a Node.js/TypeScript CRM microservice on AWS and OpenShift with REST, Apollo GraphQL, and Redis-cached auth tokens.
* Saved **$50,000+/year** by replacing Salesforce MCP with an in-house MCP server for CRM agents.
* Reduced p95 latency by **70%** during peak load for wealth services on AWS and OpenShift (Kubernetes) via Horizontal Pod Autoscaling (HPA), load balancing, and Redis-backed rate limiting.
* Cut Snowflake response time by **600 ms** and added error logging by migrating Axios to the official SDK.

### AutoTrader.ca · Software Engineer Intern
<sub>Toronto, ON &middot; Jan 2025 - Apr 2025, Sept 2025 - Dec 2025</sub>
* Cut processing time from **4 hours** to under **15 minutes** across **500K+** listings on AWS using parallel Python workers and Redis caching for third-party API responses.
* Decreased failed-request investigation time by **26%** with structured, correlated JSON logging, and hardened third-party API calls across production microservices via exponential-backoff retries and circuit breakers.
* Replaced manual weekly search reports for **20+** product stakeholders with automated Python ETL into PostgreSQL for Tableau.
* Ranked **20K+** articles for editors using a scikit-learn regression and cohort scoring engine.

### HeadsUp Group & iVirtual · Software Engineer Intern
<sub>Toronto, ON &middot; Jan 2024 - Apr 2024</sub>
* Saved **300+ engineering hours/year** by consolidating **4** databases into a unified AWS data warehouse and automating sync jobs across Dockerized Python and Node.js services.
* Increased active users by **40%** in a Seattle Kraken NHL pilot (**200+** users) via segmented SendGrid alerts.

<br />

<img src="divider.svg" width="100%" alt="" />

## Selected Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/pm-data-platform"><b>Prediction Markets Order Flow</b></a> <sup>↗</sup><br />
      <sub><code>C++20</code> <code>Python</code> <code>Kafka</code> <code>WebSockets</code> <code>SQLite</code> <code>Parquet</code></sub><br /><br />
      <ul>
        <li>Achieved <b>27 ms p99</b> capture-to-processing latency across 16 live Polymarket order books (<b>127 book states/s</b>) via WebSocket feeds, durable SQLite storage, transactional Kafka workers, and gap recovery.</li>
        <li>Benchmarked a C++20 order book at <b>234K updates/s</b> (1,000 levels/side), <b>12x</b> Python reference throughput.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/gh-pr-reviewer"><b>Agentic GitHub PR Reviewer</b></a> <sup>↗</sup><br />
      <sub><code>Python</code> <code>FastMCP</code> <code>Electron</code> <code>React</code> <code>TypeScript</code></sub><br /><br />
      <ul>
        <li>Cut PR review wall-time <b>2.2x</b> with a multi-agent macOS app running <b>3 parallel AI agents</b> and a moderator that verifies findings against git diffs, drops false positives, and merges a consensus report.</li>
        <li>Exposed a <b>FastMCP</b> stdio server, added failure fallbacks, isolated local-API auth, and gated GitHub posts on explicit approval.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/DeepSeek-LeetCode-Oriented-Training"><b>DeepSeek-Coder Fine-Tuning</b></a> <sup>↗</sup><br />
      <sub><code>Python</code> <code>PyTorch</code> <code>Hugging Face Transformers</code> <code>QLoRA</code> <code>Ollama</code></sub><br /><br />
      <ul>
        <li>Raised LLM pass@1 accuracy from <b>24% to 34%</b> (<b>3.1x</b> to <b>28.6%</b> on hard) on a 100-problem benchmark by fine-tuning DeepSeek-Coder <b>6.7B</b> on 2,400 LeetCode problems with 4-bit QLoRA.</li>
        <li>Built a sandboxed eval harness for generated code; exported merged LoRA weights to GGUF for Ollama.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/jerrylin-23/tokenmaxxing"><b>MCP Handoff Portal</b></a> <sup>↗</sup><br />
      <sub><code>Python</code> <code>FastMCP</code> <code>PyWebview</code> <code>Tailscale Funnel</code> <code>PyInstaller</code></sub><br /><br />
      <ul>
        <li>Built a desktop tool converting ChatGPT Web research and planning into structured Markdown handoff files for Codex CLI execution.</li>
        <li>Exposed Git state and files over Tailscale Funnel through <b>5 FastMCP tools</b> scoped to one granted workspace with per-call permission checks, path-traversal blocking, and single-hostname lock (<b>418</b> automated tests).</li>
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

## Technical Stack

| Area | Tools |
| :--- | :--- |
| **Languages** | `Python` `C++` `C` `TypeScript` `JavaScript` `SQL` `Java` `Kotlin` `Bash` |
| **Frameworks & APIs** | `Node.js` `React` `FastAPI` `Apollo GraphQL` `REST` `FastMCP` `WebSockets` `Electron` `Express.js` |
| **Cloud & Tools** | `AWS` `OpenShift` `Docker` `Redis` `Kafka` `PostgreSQL` `SQLite` `Snowflake` `Linux` `Git` `CI/CD` |
| **Libraries & ML** | `PyTorch` `Hugging Face Transformers` `LoRA/QLoRA` `Ollama` `scikit-learn` `pandas` `NumPy` `Parquet` |

<br />

<a href="mailto:jy3lin@uwaterloo.ca">
  <img src="footer.svg" width="100%" alt="Open to SWE, FDE, and AI Infrastructure Internships" />
</a>
