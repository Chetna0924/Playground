# Database Schema (MongoDB)

## Collection: profiles

### Fields:
- name: String (indexed)
- email: String
- education: String
- skills: [String] (indexed)
- projects: Array of:
  - title: String
  - description: String
  - links: String
- links:
  - github: String
  - linkedin: String
  - portfolio: String

### Indexes:
- Index on: skills
- Index on: name
