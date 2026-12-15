import path from "node:path";

export default function getWorkspaceDir() {
    return path.join(process.cwd(), "workspaces");
};