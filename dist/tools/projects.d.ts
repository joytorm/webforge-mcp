import type { Project, CreateProjectRequest, UpdateProjectRequest } from '../types.js';
/**
 * Create a new project
 */
export declare function createProject(projectData: CreateProjectRequest): Promise<Project>;
/**
 * List projects with optional filtering
 */
export declare function listProjects(params?: {
    status?: 'draft' | 'published' | 'archived';
    business_type?: string;
    limit?: number;
    offset?: number;
}): Promise<{
    projects: Project[];
    total: number;
}>;
/**
 * Get a specific project by ID
 */
export declare function getProject(projectId: string): Promise<Project>;
/**
 * Update an existing project
 */
export declare function updateProject(projectId: string, updates: UpdateProjectRequest): Promise<Project>;
/**
 * Delete a project
 */
export declare function deleteProject(projectId: string): Promise<void>;
//# sourceMappingURL=projects.d.ts.map