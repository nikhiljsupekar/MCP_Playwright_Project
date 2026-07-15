**📌 Objective**

The goal of this project is to demonstrate how Agentic AI can transform the software testing lifecycle by combining Planner, Generator, and Healer AI agents with Playwright, TypeScript, and Model Context Protocol (MCP) to build an intelligent, scalable, and maintainable automation framework.

**🤖 AI-Powered Playwright MCP Project**

This project demonstrates an AI-driven Software Testing Workflow built using Playwright, TypeScript, Model Context Protocol (MCP), and GitHub Copilot. Instead of using AI only for code generation, this framework introduces specialized AI agents that collaborate to plan, generate, execute, and heal automated test cases.

**🚀 What this project implements**

-Playwright automation framework with TypeScript and @playwright/test.
-Model Context Protocol (MCP) integration for AI-assisted development.
-Planner Agent to analyze requirements and create structured test plans.
-Generator Agent to generate Playwright test scripts based on the planner's output.
-Healer Agent to analyze failed executions and suggest or apply locator/test fixes.
-Page Object Model (POM) for reusable and maintainable UI interactions.
-Test data management using external JSON files.
-Fixture-based architecture for scalable test execution.
-GitHub Copilot integration to accelerate development and improve productivity.

**📂 Project Structure**

Playwright_MCP_Project
│
├── planner.agent.md            # Planner Agent instructions
├── generator.agent.md          # Generator Agent instructions
├── healer.agent.md             # Healer Agent instructions
│
├── src
│   ├── pages                   # Page Object Model classes
│   ├── fixtures                # Shared Playwright fixtures
│   ├── utils                   # Helper utilities
│   └── components              # Reusable UI components (optional)
│
├── tests
│   ├── specs                   # End-to-end Playwright tests
│   └── data                    # JSON test data
│
├── specs                       # Requirements and planning documents
│
├── playwright.config.ts
├── package.json
└── README.md

**🧠 AI Agent Workflow**

The framework follows a multi-agent workflow where each agent has a dedicated responsibility.

Requirement / User Story
          │
          ▼
   Planner Agent
          │
          ▼
 Generates Test Plan
          │
          ▼
  Generator Agent
          │
          ▼
Creates Playwright Tests
          │
          ▼
 Execute Test Suite
          │
          ▼
   Test Passed?
     │        │
    Yes      No
     │        │
     ▼        ▼
   Report   Healer Agent
                │
                ▼
Analyzes Failures
                │
                ▼
Suggests / Applies Fixes
                │
                ▼
 Re-run Test Suite

**⚙️ How the implementation works**

**1. Planner Agent**

The Planner Agent receives a requirement or user story and:
-Understands business requirements
-Identifies test scenarios
-Creates positive and negative test cases
-Suggests edge cases
-Produces a structured implementation plan

**2. Generator Agent**

The Generator Agent consumes the planner's output and:
-Generates Playwright test scripts
-Creates Page Object classes
-Uses reusable locators
-Generates assertions
Follows framework coding standards
Playwright Execution
Playwright executes the generated tests by:
Launching the browser
Performing user actions
Validating expected application behavior
Producing execution reports

**3. Healer Agent**

When a test fails, the Healer Agent:
-Reviews execution logs
-Analyzes Playwright error messages
-Detects broken or unstable locators
-Suggests improved selectors
-Recommends test fixes or self-healing updates

**🛒 Example Test Flow**

Current implementation demonstrates the SauceDemo login scenario.
-Open SauceDemo application
-Enter valid credentials
-Click Login
-Verify Inventory page is displayed
-If execution fails, the Healer Agent analyzes the failure and recommends corrective actions

**📦 Tech Stack**

-Playwright
-TypeScript
-Node.js
-@playwright/test
-Model Context Protocol (MCP)
-GitHub Copilot
-AI Agents (Planner, Generator, Healer)

📈 Key Features
AI-assisted test planning
Automated Playwright test generation
Self-healing recommendations for failed tests
Page Object Model architecture
Externalized test data (JSON)
Reusable fixtures
Scalable project structure
Clean and maintainable codebase

**▶️ Running Tests**

1.Run the complete test suite:

-npx playwright test

2.Run on Chromium only:

-npx playwright test --project=chromium

3.Run a specific test file:

-npx playwright test tests/specs/login.spec.ts

4.Run in headed mode:

-npx playwright test --headed

5.Generate and view the HTML report:

-npx playwright show-report
