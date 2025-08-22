// app.get("/schema", (req, res) => {
//   res.json({
//     actions: [
//       // return our schemas
//       {
//         name: "createIssue",
//         description: "Create a new issue in a GitHub repository",
//         input_schema: {
//           type: "object",
//           properties: {
//             owner: { type: "string" },
//             repo: { type: "string" },
//             title: { type: "string" },
//             body: { type: "string" },
//           },
//           required: ["owner", "repo", "title"],
//         },
//         output_schema: {
//           type: "object",
//           properties: {
//             id: { type: "integer" },
//             url: { type: "string" },
//             state: { type: "string" },
//           },
//         },
//       },
//       {
//         name: "listIssues",
//         description: "List issues for a given repo",
//         input_schema: {
//           type: "object",
//           properties: {
//             owner: { type: "string" },
//             repo: { type: "string" },
//             state: { type: "string", enum: ["open", "closed", "all"] },
//           },
//           required: ["owner", "repo"],
//         },
//         output_schema: {
//           type: "array",
//           items: {
//             type: "object",
//             properties: {
//               id: { type: "integer" },
//               title: { type: "string" },
//               url: { type: "string" },
//               state: { type: "string" },
//             },
//           },
//         },
//       },
//     ],
//   });
// });

// app.get("/resources/repos", async (req, res) => {
//   const { data } = await gh.get("/user/repos");
//   res.json(
//     data.map((r) => ({
//       id: r.id,
//       name: r.name,
//       owner: r.owner.login,
//       url: r.html_url,
//     }))
//   );
// });

// // ---- Action Execution Endpoints ----
// app.post("/action/createIssue", async (req, res) => {
//   const { owner, repo, title, body } = req.body;
//   const { data } = await gh.post(`/repos/${owner}/${repo}/issues`, {
//     title,
//     body,
//   });
//   res.json({
//     id: data.id,
//     title: data.title,
//     url: data.html_url,
//     state: data.state,
//   });
// });

// app.post("/action/listIssues", async (req, res) => {
//   const { owner, repo, state = "open" } = req.body;
//   const { data } = await gh.get(`/repos/${owner}/${repo}/issues`, {
//     params: { state },
//   });
//   res.json(
//     data.map((i) => ({
//       id: i.id,
//       title: i.title,
//       url: i.html_url,
//       state: i.state,
//     }))
//   );
// });

// // List repos for a user/org
// app.get("/repos/:user", async (req, res) => {
//   try {
//     const { user } = req.params;
//     const { data } = await gh.get(`/users/${user}/repos`);
//     res.json({
//       resources: data.map((r) => ({ name: r.name, url: r.html_url })),
//     });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Get issues for a repo
// app.get("/repos/:owner/:repo/issues", async (req, res) => {
//   try {
//     const { owner, repo } = req.params;
//     const { data } = await gh.get(`/repos/${owner}/${repo}/issues`);
//     res.json({
//       resources: data.map((i) => ({
//         id: i.id,
//         title: i.title,
//         state: i.state,
//         url: i.html_url,
//       })),
//     });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// --- MCP Actions ---

// Create a new issue
// app.post("/repos/:owner/:repo/issues", async (req, res) => {
//   try {
//     const { owner, repo } = req.params;
//     const { title, body } = req.body;
//     const { data } = await gh.post(`/repos/${owner}/${repo}/issues`, {
//       title,
//       body,
//     });
//     res.json({ id: data.id, url: data.html_url });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Health check
// app.get("/", (req, res) => {
//   res.json({ status: "GitHub MCP server running" });
// });

import app from "./app/index.js";

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ MCP GitHub server on ${PORT}`));
