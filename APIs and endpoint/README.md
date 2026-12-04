# Assignment 10 — AJAX, Fetch, XMLHttpRequest and Axios

Each question is a separate mini-project with its own `db.json` file and JSON Server port.

## Requirements
- Install Node.js (LTS).
- Open a terminal in this extracted `Assignment_10` folder.
- Install JSON Server 0.17.4 once:

```bash
npm install -g json-server@0.17.4
```

## Run a question
Run the matching command from the `Assignment_10` root folder. Keep that terminal open, then open that question's `index.html` in your browser (Live Server is recommended).

| Question | Folder | JSON Server command | Port |
|---|---|---|---|
| Q1 Live Search | `Q1_Live_Search` | `json-server --watch Q1_Live_Search/db.json --port 3001` | 3001 |
| Q2 Employee Status | `Q2_Employee_Status` | `json-server --watch Q2_Employee_Status/db.json --port 3002` | 3002 |
| Q3 Task Manager | `Q3_Task_Manager` | `json-server --watch Q3_Task_Manager/db.json --port 3003` | 3003 |
| Q4 Multi-API Dashboard | `Q4_Multi_API_Dashboard` | `json-server --watch Q4_Multi_API_Dashboard/db.json --port 3004` | 3004 |
| Q5 Timetable | `Q5_Timetable` | `json-server --watch Q5_Timetable/db.json --port 3005` | 3005 |
| Q6 Registration | `Q6_Registration` | `json-server --watch Q6_Registration/db.json --port 3006` | 3006 |

**Important:** Start only the JSON Server for the question you are testing. Each question uses only its own database file. Do not run all commands against the same database.

## Open the pages
Use VS Code's Live Server extension: right-click the relevant `index.html` and choose **Open with Live Server**. Internet access is required for the jQuery and Axios CDN scripts and remote placeholder product images.

## Included features
- Q1: jQuery AJAX live search, `?q=...`, loading message, empty-state message.
- Q2: XMLHttpRequest GET and PATCH, optimistic status update, rollback on failure.
- Q3: jQuery AJAX query filters and PATCH for completed checkbox.
- Q4: Fetch with `Promise.all`, loading skeletons, partial-failure warning.
- Q5: Fetch by selected weekday and dynamic timetable rendering.
- Q6: Axios GET duplicate-email check followed by POST registration.

For classroom/demo use only: Q6 stores sample passwords as plain text in the JSON file to demonstrate GET and POST. Do not use this approach for a real application.
