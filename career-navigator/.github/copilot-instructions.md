# Copilot Instructions for Career Navigator

- The project is split into `client/` (React, Tailwind) and `server/` (Node.js, LangChain, data files)
- Frontend components are in `client/src/components/`
- Backend LangChain logic is in `server/langchain/`
- Data sources are in `server/data/`
- Customize integration points in `client/src/config.js` and `server/langchain/config.js`
- See `CUSTOMIZATION_GUIDE.md` for project-specific setup
- Use Tailwind for UI styling in the client
- Data flows: user interacts with `ChatInterface.jsx` → API (server) → LangChain chains → data files
- Example: Skill gap analysis uses `SkillGapChart.jsx` (client) and `skills_database.json` (server)
- Follow the structure and naming conventions in the provided skeleton
- For new features, mirror the pattern of existing components and backend modules
- Use the provided data files as the source of truth for skills, jobs, courses, and salaries
- See `README.md` for high-level project overview
