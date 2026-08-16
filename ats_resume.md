# Ridhaant Ajoy Thackur
redantthakur@gmail.com | +91 7021610641 | Mumbai, India
[LinkedIn](https://linkedin.com/in/ridhaant) | [GitHub](https://github.com/Ridhaant)

## EDUCATION

**Bachelor of Technology (B.Tech) in Computer Science & Engineering**
The LNM Institute of Information Technology (LNMIIT), Jaipur | 2022 – 2026
- **Key Achievement**: JEE Mains 2022 – 97.55 Percentile (Top 2.4% Nationwide)

**Higher Secondary Certificate (12th Standard, HSC)**
Pace Junior Science College, Mumbai | 2020 – 2022

## TECHNICAL SKILLS

- **Programming Languages**: Python (Core), C++, C, Java, JavaScript, SQL, Bash
- **Systems & Backend**: FastAPI, Flask, ZeroMQ, WebSockets, Pydantic, Multiprocessing, IPC
- **High-Performance Computing**: CuPy / CUDA 12, Numba JIT, NumPy, SciPy, Vectorization
- **AI & NLP**: OpenAI API, Anthropic Claude API, scikit-learn, VADER Sentiment Analysis
- **FinTech & Quantitative**: Algorithmic Trading, Market Data Ingestion, Risk Engines, Backtesting
- **Data Engineering**: PostgreSQL, SQLite, Supabase, Pandas, JSONL Ledgers
- **Infrastructure & DevOps**: Docker, Docker Compose, Linux, Render, Cloudflare Tunnel, CI/CD

## ENGINEERING PROJECTS & EXPERIENCE

**AlgoStack — Institutional Trading Platform & Infrastructure**
*Independent Developer | Python, ZeroMQ, CuPy, Docker*
- Architected and deployed 37,228 lines of sole-authored Python code across 39 modules operating on 3 concurrent live markets (NSE Equity, MCX Commodity, Binance Crypto).
- Managed 24 concurrent OS processes via a custom self-healing process supervisor (`autohealer.py`) with market-calendar awareness and dependency-ordered startup.
- Engineered a high-performance ZeroMQ PUB/SUB IPC bus utilizing atomic JSON writes and High-Water Mark (HWM) backpressure, ensuring flawless, zero-drop inter-process communication.
- Implemented a GPU-accelerated parameter sweep engine evaluating variants across full intraday price series using an auto-detecting compute fallback (CuPy CUDA -> Numba JIT -> NumPy), achieving 1.2M+ evaluations per tick.
- Designed an enterprise-grade peak-retreat risk management system evaluating sector-mapped portfolio exposure and enforcing strict trailing stops.

**SentinelVault — Self-Hosted Authentication Platform**
*Independent Developer | Python, TOTP, bcrypt, RBAC*
- Developed a 1,481-line standalone authentication service fully compliant with RFC 6238 for TOTP Two-Factor Authentication.
- Implemented Role-Based Access Control (RBAC), CSRF protection, and tamper-evident append-only audit logging for all authorization actions.

**VectorSweep — GPU-Accelerated Parameter Sweep Library**
*Independent Developer | Python, CuPy/CUDA, Numba JIT, NumPy*
- Built a high-performance vectorized evaluation library that eliminates per-variant Python loops using NumPy broadcasting and boolean masking.
- Utilized Python Decimal internal precision to eliminate float64 step accumulation drift across wide parameter grid generation.

**SentiTrade — Real-Time Market News Sentiment NLP Pipeline**
*Independent Developer | Python, VADER NLP, ZeroMQ*
- Created a concurrent live RSS ingestion pipeline parsing Indian financial press feeds with SHA-256 URL deduplication.
- Enhanced VADER sentiment analysis with custom domain lexicons tailored to NSE/BSE terminology, broadcasting real-time trading signals via ZeroMQ.

**Nexus-Price-Bus — Market Data Distribution Bus**
*Independent Developer | Python, ZeroMQ, WebSockets*
- Abstracted an IPC subsystem into a standalone library to normalize heterogeneous market data from yfinance, TradingView, and Binance into a standardized topic stream.
