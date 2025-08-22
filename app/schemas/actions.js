// actions.js
export const actions = {
  createIssue: {
    description: "Create a new issue in a repository",
    input_schema: {
      type: "object",
      properties: {
        owner: { type: "string" },
        repo: { type: "string" },
        title: { type: "string" },
        body: { type: "string" },
      },
      required: ["owner", "repo", "title"],
    },
    execute: async (gh, params) => {
      const { owner, repo, title, body } = params;
      const { data } = await gh.post(`/repos/${owner}/${repo}/issues`, {
        title,
        body,
      });
      return { id: data.id, url: data.html_url, state: data.state };
    },
  },
};
