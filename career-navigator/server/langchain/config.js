module.exports = {
  aiModel: "gpt-4o-mini",
  vectorStore: "HNSWLib",
  dataFiles: {
    jobDescriptions: "../data/job_descriptions.csv",
    courses: "../data/course_catalog.csv",
    skills: "../data/skills_database.json",
    salary: "../data/salary_data.csv",
    stories: "../data/transition_stories.txt"
  }
  // ✏️ Add more configs as needed
};