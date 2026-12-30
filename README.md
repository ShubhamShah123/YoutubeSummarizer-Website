# YTBot – YouTube Summarizer (Frontend)

A modern, responsive frontend for **YTBot**, an AI-powered YouTube video summarization and transcript-grounded question-answering application.

Built with React, TypeScript, and Vite, the application provides an interactive interface for generating video summaries, asking questions about video content, navigating video timestamps, and managing conversations.

## Features

- **YouTube Video Processing:** Enter a YouTube URL to retrieve video information and generate a summary.
- **AI-Powered Summarization:** Display concise summaries generated from video transcripts.
- **Transcript-Grounded Q&A:** Ask questions about the content of a processed video.
- **Timestamp Navigation:** Click timestamp references in AI responses to seek directly to the corresponding position in the YouTube video.
- **Persistent Chat History:** Access previous conversations associated with individual videos.
- **Video Library:** Browse and select previously processed videos from the sidebar.
- **Video Overview:** View video information and processing statistics in the details panel.
- **Markdown Rendering:** Display structured AI responses with Markdown formatting.
- **Responsive Interface:** Adapt the application layout for different screen sizes.
- **Loading and Error States:** Provide feedback during video processing and AI response generation.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| TypeScript | Type safety |
| Vite | Development server and build tooling |
| React Markdown | Rendering Markdown responses |
| Lucide React | UI icons |
| CSS | Styling and responsive layouts |
| YouTube IFrame Player | Embedded video playback and timestamp navigation |
| Fetch API | Communication with the FastAPI backend |

## Application Architecture

The frontend communicates with a separate FastAPI backend responsible for video processing, transcript extraction, summarization, vector-store creation, and question answering.

```text
                 React Frontend
                       |
          +------------+------------+
          |            |            |
        Sidebar       Chat        Details
          |            |            |
          +------------+------------+
                       |
                  API Layer
                    api.ts
                       |
                 FastAPI Backend
                       |
          +------------+------------+
          |            |            |
       Videos       Messages      Services
       Routes        Routes
          |            |
          +------------+
                       |
             AI / RAG Processing
```

### Main Frontend Structure

```text
src/
├── components/
│   ├── Chat.tsx
│   ├── Details.tsx
│   ├── Sidebar.tsx
│   └── TopBar.tsx
├── App.tsx
├── App.css
├── api.ts
├── types.ts
└── main.tsx

public/
index.html
package.json
tsconfig.json
vite.config.ts
```

*The directory structure is illustrative. Adjust it to match the actual project files.*

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- Running YTBot FastAPI backend

### 1. Clone the Repository

```bash
git clone <FRONTEND_REPOSITORY_URL>
cd youtubesummarize-website
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Backend Connection

The frontend currently communicates with the FastAPI backend at:

```text
http://localhost:8000
```

Ensure the backend is running before using the application.

If the backend URL is configurable through environment variables, create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Do not put API keys or other secrets in frontend environment variables. Vite exposes `VITE_` variables to the browser.

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed by Vite, typically:

```text
http://localhost:5173
```

### 5. Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Backend Integration

The frontend relies on the FastAPI backend for application functionality.

The backend is responsible for:

- Fetching YouTube video metadata.
- Extracting video transcripts.
- Generating video summaries using Gemini.
- Creating and retrieving FAISS vector stores.
- Performing transcript-grounded question answering.
- Managing video history and chat messages.
- Persisting application data.

The frontend is responsible for presenting these capabilities through an interactive interface.

## User Workflow

1. Open YTBot.
2. Enter a YouTube video URL.
3. Generate the video summary and initialize the retrieval system.
4. Explore the video overview and summary.
5. Ask questions about the video.
6. Click timestamp references to navigate directly to relevant video sections.
7. Return to previously processed videos and their conversations through the sidebar.

## Current Limitations

- Multilingual and cross-language retrieval, particularly Hindi, requires further improvement.
- Questions requiring comprehensive extraction of information distributed throughout a video need better retrieval and answer-generation strategies.
- Detailed and adaptive answer generation is still being improved.
- AI functionality depends on the availability and usage limits of the configured Gemini API.
- The application currently relies on the availability of its backend service.

## Roadmap

- Improve comprehensive information extraction from video transcripts.
- Improve detailed and context-aware question answering.
- Introduce reliable multilingual retrieval.
- Improve retrieval and answer-generation evaluation.
- Implement authentication and controlled public demo access.
- Add API usage limits and quota protection.
- Deploy the frontend and backend for public access.

## Related Repository

**Backend:** [YouTubeSummarizer](https://github.com/ShubhamShah123/YoutubeSummarizer)

## Project Status

YTBot's core frontend and backend functionality has been implemented and tested locally. Current development focuses on improving RAG quality, comprehensive information extraction, multilingual support, and preparing the application for public deployment.

---

**YTBot – Turning YouTube videos into searchable knowledge.**