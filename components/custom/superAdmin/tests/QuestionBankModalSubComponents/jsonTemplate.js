export const jsonTemplate = [
        // MCQ Questions (6)
        {
            "questionText": "What is the primary purpose of Value at Risk (VaR) in risk management?",
            "questionHtml": "",
            "type": "MCQ",
            "difficulty": "Medium",
            "subject": "Risk Management",
            "topic": "Market Risk",
            "marks": 4,
            "tags": ["frm", "var", "risk"],
            "explanation": "VaR quantifies the potential loss in value of a portfolio over a defined period for a given confidence interval",
            "explanationHtml": "",
            "options": [
                { "text": "To maximize portfolio returns", "isCorrect": false },
                { "text": "To measure potential losses at a specific confidence level", "isCorrect": true },
                { "text": "To calculate expected returns", "isCorrect": false },
                { "text": "To determine asset allocation", "isCorrect": false }
            ]
        },
        {
            "questionText": "Which of the following best describes the Black-Scholes model assumption about stock price movements?",
            "questionHtml": "",
            "type": "MCQ",
            "difficulty": "Hard",
            "subject": "Quantitative Analysis",
            "topic": "Option Pricing",
            "marks": 4,
            "tags": ["frm", "options", "black-scholes"],
            "explanation": "The Black-Scholes model assumes stock prices follow a geometric Brownian motion with constant volatility",
            "explanationHtml": "",
            "options": [
                { "text": "Stock prices follow a normal distribution", "isCorrect": false },
                { "text": "Stock prices follow a geometric Brownian motion", "isCorrect": true },
                { "text": "Stock prices are mean-reverting", "isCorrect": false },
                { "text": "Stock prices follow a jump diffusion process", "isCorrect": false }
            ]
        },
        {
            "questionText": "What is the primary difference between expected shortfall (ES) and Value at Risk (VaR)?",
            "questionHtml": "",
            "type": "MCQ",
            "difficulty": "Medium",
            "subject": "Risk Management",
            "topic": "Risk Measures",
            "marks": 4,
            "tags": ["frm", "var", "expected-shortfall"],
            "explanation": "ES measures the average loss beyond the VaR threshold, providing information about tail risk",
            "explanationHtml": "",
            "options": [
                { "text": "ES is always smaller than VaR", "isCorrect": false },
                { "text": "ES measures losses beyond the VaR threshold", "isCorrect": true },
                { "text": "ES uses a different confidence level", "isCorrect": false },
                { "text": "ES only applies to credit risk", "isCorrect": false }
            ]
        },
        {
            "questionText": "In the context of bond duration, what does modified duration measure?",
            "questionHtml": "",
            "type": "MCQ",
            "difficulty": "Easy",
            "subject": "Fixed Income",
            "topic": "Duration",
            "marks": 4,
            "tags": ["frm", "bonds", "duration"],
            "explanation": "Modified duration measures the percentage change in bond price for a 1% change in yield",
            "explanationHtml": "",
            "options": [
                { "text": "Time to maturity", "isCorrect": false },
                { "text": "Price sensitivity to yield changes", "isCorrect": true },
                { "text": "Coupon payment frequency", "isCorrect": false },
                { "text": "Credit risk exposure", "isCorrect": false }
            ]
        },
        {
            "questionText": "Which Greeks measure represents the rate of change of delta with respect to the underlying asset price?",
            "questionHtml": "",
            "type": "MCQ",
            "difficulty": "Medium",
            "subject": "Derivatives",
            "topic": "Option Greeks",
            "marks": 4,
            "tags": ["frm", "options", "greeks"],
            "explanation": "Gamma measures how fast delta changes as the underlying price moves",
            "explanationHtml": "",
            "options": [
                { "text": "Theta", "isCorrect": false },
                { "text": "Vega", "isCorrect": false },
                { "text": "Gamma", "isCorrect": true },
                { "text": "Rho", "isCorrect": false }
            ]
        },
        {
            "questionText": "What is the key characteristic of a stress test compared to VaR analysis?",
            "questionHtml": "",
            "type": "MCQ",
            "difficulty": "Medium",
            "subject": "Risk Management",
            "topic": "Stress Testing",
            "marks": 4,
            "tags": ["frm", "stress-test", "risk"],
            "explanation": "Stress tests examine specific scenarios including extreme events, while VaR is probabilistic",
            "explanationHtml": "",
            "options": [
                { "text": "Stress tests use historical data only", "isCorrect": false },
                { "text": "Stress tests examine specific extreme scenarios", "isCorrect": true },
                { "text": "Stress tests are always more conservative", "isCorrect": false },
                { "text": "Stress tests ignore correlation", "isCorrect": false }
            ]
        },
        
        // Multiple Select Questions (6)
        {
            "questionText": "Which of the following are assumptions of the Capital Asset Pricing Model (CAPM)? (Select all that apply)",
            "questionHtml": "",
            "type": "Multiple Select",
            "difficulty": "Medium",
            "subject": "Portfolio Theory",
            "topic": "CAPM",
            "marks": 4,
            "tags": ["frm", "capm", "portfolio"],
            "explanation": "CAPM assumes perfect markets, no taxes, rational investors, and that all investors have the same expectations",
            "explanationHtml": "",
            "options": [
                { "text": "Investors are rational and risk-averse", "isCorrect": true },
                { "text": "Markets are perfectly efficient", "isCorrect": true },
                { "text": "Transaction costs exist", "isCorrect": false },
                { "text": "All investors have homogeneous expectations", "isCorrect": true }
            ]
        },
        {
            "questionText": "Which of the following are components of credit risk? (Select all that apply)",
            "questionHtml": "",
            "type": "Multiple Select",
            "difficulty": "Easy",
            "subject": "Risk Management",
            "topic": "Credit Risk",
            "marks": 4,
            "tags": ["frm", "credit-risk"],
            "explanation": "Credit risk includes PD, LGD, and EAD as key components",
            "explanationHtml": "",
            "options": [
                { "text": "Probability of Default (PD)", "isCorrect": true },
                { "text": "Loss Given Default (LGD)", "isCorrect": true },
                { "text": "Value at Risk (VaR)", "isCorrect": false },
                { "text": "Exposure at Default (EAD)", "isCorrect": true }
            ]
        },
        {
            "questionText": "Which of the following are properties of coherent risk measures? (Select all that apply)",
            "questionHtml": "",
            "type": "Multiple Select",
            "difficulty": "Hard",
            "subject": "Risk Management",
            "topic": "Risk Measures",
            "marks": 4,
            "tags": ["frm", "coherent-risk-measures"],
            "explanation": "Coherent risk measures must satisfy monotonicity, sub-additivity, positive homogeneity, and translation invariance",
            "explanationHtml": "",
            "options": [
                { "text": "Monotonicity", "isCorrect": true },
                { "text": "Sub-additivity", "isCorrect": true },
                { "text": "Convexity", "isCorrect": false },
                { "text": "Translation invariance", "isCorrect": true }
            ]
        },
        {
            "questionText": "Which factors affect the value of an American option compared to a European option? (Select all that apply)",
            "questionHtml": "",
            "type": "Multiple Select",
            "difficulty": "Medium",
            "subject": "Derivatives",
            "topic": "Options",
            "marks": 4,
            "tags": ["frm", "options", "american-european"],
            "explanation": "American options can be exercised early, making dividends and interest rates important factors",
            "explanationHtml": "",
            "options": [
                { "text": "Dividends on the underlying", "isCorrect": true },
                { "text": "Time to expiration", "isCorrect": true },
                { "text": "Strike price", "isCorrect": false },
                { "text": "Early exercise feature", "isCorrect": true }
            ]
        },
        {
            "questionText": "Which of the following are types of market risk? (Select all that apply)",
            "questionHtml": "",
            "type": "Multiple Select",
            "difficulty": "Easy",
            "subject": "Risk Management",
            "topic": "Market Risk",
            "marks": 4,
            "tags": ["frm", "market-risk", "types"],
            "explanation": "Market risk includes equity risk, interest rate risk, currency risk, and commodity risk",
            "explanationHtml": "",
            "options": [
                { "text": "Equity risk", "isCorrect": true },
                { "text": "Interest rate risk", "isCorrect": true },
                { "text": "Operational risk", "isCorrect": false },
                { "text": "Currency risk", "isCorrect": true }
            ]
        },
        {
            "questionText": "Which of the following are methods for calculating VaR? (Select all that apply)",
            "questionHtml": "",
            "type": "Multiple Select",
            "difficulty": "Medium",
            "subject": "Risk Management",
            "topic": "VaR Methods",
            "marks": 4,
            "tags": ["frm", "var", "calculation"],
            "explanation": "VaR can be calculated using historical simulation, Monte Carlo simulation, and parametric methods",
            "explanationHtml": "",
            "options": [
                { "text": "Historical simulation", "isCorrect": true },
                { "text": "Monte Carlo simulation", "isCorrect": true },
                { "text": "Stress testing", "isCorrect": false },
                { "text": "Parametric (variance-covariance) method", "isCorrect": true }
            ]
        },
        
        // True/False Questions (6)
        {
            "questionText": "The Sharpe ratio measures excess return per unit of total risk",
            "questionHtml": "",
            "type": "True/False",
            "difficulty": "Easy",
            "subject": "Portfolio Theory",
            "topic": "Performance Measures",
            "marks": 2,
            "tags": ["frm", "sharpe-ratio", "performance"],
            "explanation": "The Sharpe ratio is calculated as (Return - Risk-free rate) / Standard deviation",
            "explanationHtml": "",
            "correctAnswer": true
        },
        {
            "questionText": "Duration is an exact measure of bond price sensitivity for large yield changes",
            "questionHtml": "",
            "type": "True/False",
            "difficulty": "Medium",
            "subject": "Fixed Income",
            "topic": "Duration",
            "marks": 2,
            "tags": ["frm", "bonds", "duration", "convexity"],
            "explanation": "Duration is a linear approximation and becomes less accurate for large yield changes; convexity adjustment is needed",
            "explanationHtml": "",
            "correctAnswer": false
        },
        {
            "questionText": "Basel III introduced a leverage ratio requirement to complement risk-weighted capital ratios",
            "questionHtml": "",
            "type": "True/False",
            "difficulty": "Easy",
            "subject": "Risk Management",
            "topic": "Basel III",
            "marks": 2,
            "tags": ["frm", "basel3", "regulation"],
            "explanation": "Basel III introduced a non-risk-weighted leverage ratio as a backstop measure",
            "explanationHtml": "",
            "correctAnswer": true
        },
        {
            "questionText": "The delta of a European call option can exceed 1.0",
            "questionHtml": "",
            "type": "True/False",
            "difficulty": "Medium",
            "subject": "Derivatives",
            "topic": "Option Greeks",
            "marks": 2,
            "tags": ["frm", "options", "delta"],
            "explanation": "Delta of a European call option ranges from 0 to 1, it cannot exceed 1",
            "explanationHtml": "",
            "correctAnswer": false
        },
        {
            "questionText": "Correlation and covariance always have the same sign",
            "questionHtml": "",
            "type": "True/False",
            "difficulty": "Easy",
            "subject": "Quantitative Analysis",
            "topic": "Statistics",
            "marks": 2,
            "tags": ["frm", "statistics", "correlation"],
            "explanation": "Correlation is standardized covariance, so they always have the same sign",
            "explanationHtml": "",
            "correctAnswer": true
        },
        {
            "questionText": "A risk-free arbitrage opportunity can exist in efficient markets",
            "questionHtml": "",
            "type": "True/False",
            "difficulty": "Easy",
            "subject": "Market Theory",
            "topic": "Market Efficiency",
            "marks": 2,
            "tags": ["frm", "arbitrage", "efficiency"],
            "explanation": "In efficient markets, arbitrage opportunities are quickly eliminated",
            "explanationHtml": "",
            "correctAnswer": false
        },
        
        // Numerical Questions (6)
        {
            "questionText": "A bond with a face value of $1000, 5% annual coupon, and 3 years to maturity is priced at $950. What is its yield to maturity (YTM) in percentage? (Round to 2 decimal places)",
            "questionHtml": "",
            "type": "Numerical",
            "difficulty": "Medium",
            "subject": "Fixed Income",
            "topic": "Bond Valuation",
            "marks": 4,
            "tags": ["frm", "bonds", "ytm"],
            "explanation": "Using bond pricing formula or financial calculator: YTM ≈ 6.77%",
            "explanationHtml": "",
            "correctAnswer": 6.77,
            "answerRange": { "min": 6.72, "max": 6.82 }
        },
        {
            "questionText": "Calculate the 1-day 95% VaR for a portfolio worth $10 million with daily returns that follow a normal distribution with mean 0.05% and standard deviation 2%. Express in dollars.",
            "questionHtml": "",
            "type": "Numerical",
            "difficulty": "Medium",
            "subject": "Risk Management",
            "topic": "VaR Calculation",
            "marks": 4,
            "tags": ["frm", "var", "calculation"],
            "explanation": "VaR = Portfolio Value × (μ - σ × z-score) = 10,000,000 × (0.0005 - 0.02 × 1.645) = -324,000",
            "explanationHtml": "",
            "correctAnswer": 324000,
            "answerRange": { "min": 323000, "max": 325000 }
        },
        {
            "questionText": "A stock is trading at $100. Using the Black-Scholes model with r=5%, σ=30%, T=0.25 years, and K=$105, what is the value of a European call option? (Round to 2 decimal places)",
            "questionHtml": "",
            "type": "Numerical",
            "difficulty": "Hard",
            "subject": "Derivatives",
            "topic": "Black-Scholes",
            "marks": 4,
            "tags": ["frm", "options", "black-scholes"],
            "explanation": "Using Black-Scholes formula: C ≈ $3.67",
            "explanationHtml": "",
            "correctAnswer": 3.67,
            "answerRange": { "min": 3.62, "max": 3.72 }
        },
        {
            "questionText": "Calculate the modified duration of a 5-year bond with 6% annual coupon and 7% yield to maturity. (Round to 2 decimal places)",
            "questionHtml": "",
            "type": "Numerical",
            "difficulty": "Medium",
            "subject": "Fixed Income",
            "topic": "Duration",
            "marks": 4,
            "tags": ["frm", "bonds", "duration"],
            "explanation": "Modified Duration = Macaulay Duration / (1 + y) ≈ 4.21",
            "explanationHtml": "",
            "correctAnswer": 4.21,
            "answerRange": { "min": 4.16, "max": 4.26 }
        },
        {
            "questionText": "If a portfolio has a beta of 1.2, risk-free rate is 3%, and market return is 10%, what is the expected return using CAPM? (Express as percentage)",
            "questionHtml": "",
            "type": "Numerical",
            "difficulty": "Easy",
            "subject": "Portfolio Theory",
            "topic": "CAPM",
            "marks": 4,
            "tags": ["frm", "capm", "expected-return"],
            "explanation": "E(R) = Rf + β(Rm - Rf) = 3% + 1.2(10% - 3%) = 11.4%",
            "explanationHtml": "",
            "correctAnswer": 11.4,
            "answerRange": { "min": 11.3, "max": 11.5 }
        },
        {
            "questionText": "A bank has Tier 1 capital of $500 million and risk-weighted assets of $4 billion. What is the Tier 1 capital ratio in percentage?",
            "questionHtml": "",
            "type": "Numerical",
            "difficulty": "Easy",
            "subject": "Risk Management",
            "topic": "Basel Capital",
            "marks": 4,
            "tags": ["frm", "basel", "capital-ratio"],
            "explanation": "Tier 1 Capital Ratio = Tier 1 Capital / RWA = 500/4000 = 12.5%",
            "explanationHtml": "",
            "correctAnswer": 12.5,
            "answerRange": { "min": 12.4, "max": 12.6 }
        },
        
        // Fill in the Blank Questions (6)
        {
            "questionText": "The _____ is the risk that a counterparty will not settle an obligation for full value, either when due or at any time thereafter",
            "questionHtml": "",
            "type": "Fill in the Blank",
            "difficulty": "Easy",
            "subject": "Risk Management",
            "topic": "Credit Risk",
            "marks": 2,
            "tags": ["frm", "credit-risk", "definition"],
            "explanation": "Credit risk is one of the major risk types in financial risk management",
            "explanationHtml": "",
            "correctAnswer": "credit risk"
        },
        {
            "questionText": "The Greek letter _____ measures the sensitivity of an option's price to changes in implied volatility",
            "questionHtml": "",
            "type": "Fill in the Blank",
            "difficulty": "Easy",
            "subject": "Derivatives",
            "topic": "Option Greeks",
            "marks": 2,
            "tags": ["frm", "options", "greeks", "vega"],
            "explanation": "Vega measures volatility sensitivity",
            "explanationHtml": "",
            "correctAnswer": "vega"
        },
        {
            "questionText": "The _____ ratio measures the excess return per unit of downside risk",
            "questionHtml": "",
            "type": "Fill in the Blank",
            "difficulty": "Medium",
            "subject": "Portfolio Theory",
            "topic": "Performance Measures",
            "marks": 2,
            "tags": ["frm", "sortino-ratio", "performance"],
            "explanation": "The Sortino ratio uses downside deviation instead of total standard deviation",
            "explanationHtml": "",
            "correctAnswer": "Sortino"
        },
        {
            "questionText": "In Basel III, the _____ coverage ratio ensures banks have sufficient high-quality liquid assets to survive a 30-day stress period",
            "questionHtml": "",
            "type": "Fill in the Blank",
            "difficulty": "Medium",
            "subject": "Risk Management",
            "topic": "Basel III",
            "marks": 2,
            "tags": ["frm", "basel3", "lcr"],
            "explanation": "LCR is a key liquidity requirement under Basel III",
            "explanationHtml": "",
            "correctAnswer": "liquidity"
        },
        {
            "questionText": "The _____ effect refers to the phenomenon where correlations between asset returns increase during market stress",
            "questionHtml": "",
            "type": "Fill in the Blank",
            "difficulty": "Medium",
            "subject": "Risk Management",
            "topic": "Correlation",
            "marks": 2,
            "tags": ["frm", "correlation", "contagion"],
            "explanation": "Contagion effect is important for risk management during crises",
            "explanationHtml": "",
            "correctAnswer": "contagion"
        },
        {
            "questionText": "_____ risk is the risk of loss resulting from inadequate or failed internal processes, people, and systems",
            "questionHtml": "",
            "type": "Fill in the Blank",
            "difficulty": "Easy",
            "subject": "Risk Management",
            "topic": "Risk Types",
            "marks": 2,
            "tags": ["frm", "operational-risk"],
            "explanation": "Operational risk is one of the three pillar risks under Basel",
            "explanationHtml": "",
            "correctAnswer": "operational"
        },
        
        // Subjective Questions (6)
        {
            "questionText": "Explain the concept of convexity in bond pricing and why it is important for managing interest rate risk in a bond portfolio",
            "questionHtml": "",
            "type": "Subjective",
            "difficulty": "Hard",
            "subject": "Fixed Income",
            "topic": "Convexity",
            "marks": 10,
            "tags": ["frm", "bonds", "convexity", "duration"],
            "explanation": "Answer should cover: convexity as second derivative of price-yield relationship, positive convexity benefits, duration limitations for large yield changes, and portfolio immunization strategies",
            "explanationHtml": "",
            "correctAnswer": "Student should explain convexity as the rate of change of duration, discuss how it affects price sensitivity for large yield moves, mention positive vs negative convexity, and explain its role in portfolio management",
            "maxWords": 200
        },
        {
            "questionText": "Discuss the differences between historical simulation and Monte Carlo simulation for calculating VaR. What are the advantages and disadvantages of each method?",
            "questionHtml": "",
            "type": "Subjective",
            "difficulty": "Hard",
            "subject": "Risk Management",
            "topic": "VaR Methods",
            "marks": 10,
            "tags": ["frm", "var", "simulation", "monte-carlo"],
            "explanation": "Answer should compare both methods, discuss data requirements, computational complexity, and ability to capture tail risk",
            "explanationHtml": "",
            "correctAnswer": "Student should explain both methodologies, compare advantages (historical: simple, no distribution assumptions; Monte Carlo: flexible, can model complex portfolios) and disadvantages (historical: limited by past data; Monte Carlo: model risk, computationally intensive)",
            "maxWords": 250
        },
        {
            "questionText": "Analyze the impact of the 2008 financial crisis on risk management practices and regulations. How did it lead to Basel III?",
            "questionHtml": "",
            "type": "Subjective",
            "difficulty": "Hard",
            "subject": "Risk Management",
            "topic": "Financial Crisis",
            "marks": 10,
            "tags": ["frm", "financial-crisis", "basel3", "regulation"],
            "explanation": "Answer should cover crisis causes, risk management failures, and resulting regulatory changes",
            "explanationHtml": "",
            "correctAnswer": "Student should discuss key failures (liquidity risk, systemic risk, procyclicality), explain Basel III improvements (capital buffers, leverage ratio, liquidity requirements), and analyze ongoing challenges",
            "maxWords": 300
        },
        {
            "questionText": "Explain the concept of wrong-way risk in credit derivatives and provide examples of how it can manifest in practice",
            "questionHtml": "",
            "type": "Subjective",
            "difficulty": "Medium",
            "subject": "Credit Risk",
            "topic": "Wrong-Way Risk",
            "marks": 10,
            "tags": ["frm", "credit-risk", "wrong-way-risk", "derivatives"],
            "explanation": "Answer should define wrong-way risk and provide practical examples from credit derivatives",
            "explanationHtml": "",
            "correctAnswer": "Student should define wrong-way risk as adverse correlation between exposure and counterparty credit quality, provide examples (e.g., buying CDS protection from a bank on its own debt), and discuss mitigation strategies",
            "maxWords": 200
        },
        {
            "questionText": "Compare and contrast the binomial option pricing model with the Black-Scholes model. When would you prefer one over the other?",
            "questionHtml": "",
            "type": "Subjective",
            "difficulty": "Hard",
            "subject": "Derivatives",
            "topic": "Option Pricing",
            "marks": 10,
            "tags": ["frm", "options", "binomial", "black-scholes"],
            "explanation": "Answer should explain both models and their appropriate use cases",
            "explanationHtml": "",
            "correctAnswer": "Student should explain the mechanics of both models, discuss assumptions, compare advantages (binomial: intuitive, handles early exercise; Black-Scholes: closed-form solution, faster), and specify when each is preferred",
            "maxWords": 250
        },
        {
            "questionText": "Discuss the role of stress testing in risk management. How does it complement VaR analysis and what are best practices for designing effective stress tests?",
            "questionHtml": "",
            "type": "Subjective",
            "difficulty": "Medium",
            "subject": "Risk Management",
            "topic": "Stress Testing",
            "marks": 10,
            "tags": ["frm", "stress-testing", "var", "risk-management"],
            "explanation": "Answer should explain stress testing methodology and its relationship to VaR",
            "explanationHtml": "",
            "correctAnswer": "Student should explain stress testing purposes, contrast with VaR (scenarios vs probability), discuss types (historical, hypothetical, reverse), and outline best practices (plausible scenarios, regular updates, actionable results)",
            "maxWords": 250
        }
    ];