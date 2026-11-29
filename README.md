# MoonPilot: AI Assistant for Automatic Web Application Generation

Final-year engineering project (PFE) carried out at Moonside Consulting & Services, in partial fulfilment of the National Diploma in Telecommunications Engineering at the National Engineering School of Tunis (ENIT), University of Tunis El Manar. Academic year 2025-2026.

Author: Chaima Labbouz

---

## 1. Overview

MoonPilot is a VS Code extension that generates a complete web application, backend and frontend, from a Figma design and a textual description of the functional requirements. Several specialized LLM agents handle planning, code generation, testing and correction, and the generated project is automatically pushed to the developer's own GitHub repository. On the test projects, a full multi-page website is generated in about 13 minutes on average, compared with several hours or days of manual development.

---

## 2. Features

- The platform reads a Figma design and generates a React and TypeScript frontend that stays faithful to the original layout, colors, fonts, reusable components and navigation.
- It turns the textual description into an OpenAPI specification, then generates a Python and FastAPI backend that exposes the CRUD operations of every entity.
- It connects the generated frontend pages to the generated backend by producing a typed API client and binding each page to the right API functions.
- It tests the generated code with pytest after each entity and each page, and it automatically corrects the errors it detects through a generate, test and fix loop.
- It authenticates users with their GitHub account and publishes the generated project in a new repository of that account.
- It provides an admin back-office where the administrator manages users, follows performance indicators such as generation time and success rate, and edits the LLM models and prompts without touching the source code.
- It sends automatic e-mails to the user in case of success, failure or first use, and it alerts the administrator when a prompt injection attempt is detected.

---

## 3. Architecture

MoonPilot is built as a set of microservices that combines the Orchestrator-Worker pattern with asynchronous messaging (Celery and Redis), which suits LLM-based generation where each step can take a long time. The VS Code extension sends the request to an orchestrator, which dispatches the work to four microservices: Planner, Backend, Design and Frontend.

<!-- Place the global architecture diagram here. The path below assumes the image is saved as docs/images/architecture.png -->
<img src="docs/images/architecture.png" alt="Global architecture of MoonPilot" width="400">

### 3.1 Orchestrator

The orchestrator is a FastAPI application that receives the generation request, builds the whole workflow as a Celery chord and submits it asynchronously. It does not generate any code itself: it only coordinates the microservices and keeps track of the generation status.

### 3.2 Planner microservice

The Planner turns the textual description into a structured backend plan using the Mistral Medium model. The OpenAPI Agent first checks the description for malicious instructions, then produces an OpenAPI specification. The Planner Agent then derives from it a dependency graph between entities, a file plan and an ordered task queue, and the service creates the initial backend project structure.

### 3.3 Backend microservice

The Backend microservice generates the server code entity by entity, with three agents working in a loop orchestrated by LangGraph. The Backend Agent (Codestral) generates the model, schema, service and route files. The Tester Agent (Devstral) writes and runs pytest tests that cover the CRUD operations. When a test fails, the Fixer Agent (Devstral) reads the errors and modifies only the necessary files, using a catalogue of skills that describes known error types and their fixes. The number of attempts per entity is limited to avoid infinite loops, and the generated project runs in an isolated container.

<!-- Place the agents diagram here. The path below assumes the image is saved as docs/images/backend-agents.png -->
<img src="docs/images/backend-agents.png" alt="Backend agents" width="300">

### 3.4 Design microservice

The Design microservice turns the Figma design into a static React frontend and runs in parallel with the Planner and Backend chain. It cleans the large Figma JSON, converts it into an intermediate HTML-like representation where layout, spacing, colors and typography are translated deterministically into CSS, and downloads the images and icons. The Design Agent (Devstral) then simplifies the structure by removing useless nested containers and by using semantic elements such as `input` or `button`.

### 3.5 Frontend microservice

The Frontend microservice starts when the Planner and Backend chain and the Design branch are both finished. It generates seed data and a typed TypeScript API client from the OpenAPI specification. The Binding Agent (Devstral) then reads each static page and injects the right API calls, for example to fill a list of cards, load a detail page or submit a form. The Tester Agent verifies each page after the binding and triggers a correction when needed.

---

## 4. Technology Stack

Backend and API: Python, FastAPI, Pydantic, Celery.

Frontend: React, TypeScript, Tailwind CSS.

AI and agents: LangChain, LangGraph, Mistral AI models (Mistral Medium, Codestral, Devstral).

Data and messaging: MySQL for the platform data, Redis for task management, SQLite for the generated projects.

DevOps: Docker, Docker Compose, Kubernetes (local environment), GitHub Actions for continuous integration, GitHub Container Registry for Docker images.

Automation: n8n and Brevo for workflows and transactional e-mails.

Quality and evaluation: pytest, Ruff, SonarQube, SSIM and LPIPS.

Other tools: VS Code extension API, Figma REST API, GitHub OAuth, Git and GitHub Issues, Agile Scrum methodology.

---

## 5. Evaluation Results

The solution was evaluated on the quality of the generated code and on the visual fidelity of the generated interfaces.

- The average generation time is about 13 minutes for a complete website.
- On 11 generated websites with about 5 pages each, the average SSIM between the Figma design and the generated interface is about 0.85, and the average LPIPS is about 0.3.
- SonarQube reports that the Quality Gate is passed for both frontend and backend, with a security rating of A and a maintainability rating of A on both sides.
- The reliability rating is C for the frontend and D for the backend, and the code duplication rate is 27.6 % for the frontend and 5.4 % for the backend.

---

## 6. Repository Structure

```
.
├── admin-ui/            Admin back-office (React and TypeScript)
├── config/              Configuration and settings
├── shared/              Code and settings shared across services
├── data/                Figma extracts, plans and intermediate data
├── docker-compose.yml   Multi-service orchestration
└── README.md
```

Update this tree so that it matches the final layout of the project.

---

## 7. Getting Started

### 7.1 Prerequisites

- Docker and Docker Compose
- A Mistral AI API key
- A Figma access token
- A GitHub OAuth application, used to publish the generated repositories

### 7.2 Installation

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

cp .env.example .env
# fill in the API keys (Mistral, Figma, GitHub, Brevo)

docker compose up --build
```

### 7.3 Usage

1. Open the MoonPilot extension in VS Code and log in with GitHub.
2. Enter the Figma file ID and the project description.
3. Click Generate Project and follow the progress in the extension.
4. Receive the notification e-mail and find the generated project in your GitHub account.

---

## 8. Skills Demonstrated

This project demonstrates skills in LLM-based multi-agent systems, microservices architecture, asynchronous task orchestration with Celery and Redis, API-first design with OpenAPI, full-stack development with FastAPI and React, containerization with Docker and Kubernetes, continuous integration with GitHub Actions, workflow automation with n8n, code quality evaluation with SonarQube, and agile project management with Scrum.

---

## 9. Author

Chaima Labbouz, Telecommunications Engineering student at ENIT.
E-mail: chaima.labbouz@etudiant-enit.utm.tn



