// resources.js
export const resources = {
  repos: {
    description: "GitHub repositories",
    schema: {
      type: "object",
      properties: {
        id: { type: "integer" },
        name: { type: "string" },
        owner: { type: "string" },
        url: { type: "string" },
      },
      required: ["id", "name", "owner", "url"],
    },
    fetch: async (gh, params) => {
      const { data } = await gh.get("/user/repos");
      return data.map((r) => ({
        id: r.id,
        name: r.name,
        owner: r.owner.login,
        url: r.html_url,
      }));
    },
  },
  issues: {
    description: "GitHub issues",
    schema: {
      type: "object",
      properties: {
        id: { type: "integer" },
        title: { type: "string" },
        url: { type: "string" },
        state: { type: "string", enum: ["open", "closed"] },
      },
      required: ["id", "title", "url", "state"],
    },
    fetch: async (gh, params) => {
      const { owner, repo, state = "open" } = params;
      const { data } = await gh.get(`/repos/${owner}/${repo}/issues`, {
        params: { state },
      });
      return data.map((i) => ({
        id: i.id,
        title: i.title,
        url: i.html_url,
        state: i.state,
      }));
    },
  },
};
