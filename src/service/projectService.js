import Service from "./service";

class ProjectService extends Service {

    fetchAll() {
        return this.get("/projects");
    }

    findProjectById(projectId) {
        return this.get(`/projects/${projectId}`);
    }

    createProject(data) {
        return this.post("/projects", data);
    }

    editProject(projectId, data) {
        return this.put(`/projects/${projectId}`, data);
    }

    deleteProject(projectId) {
        return this.delete(`/projects/${projectId}`);
    }
}

export const projectService = new ProjectService();

export default projectService;