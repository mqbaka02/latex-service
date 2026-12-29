import fs from "node:fs/promises";
import path from "node:path";
import getWorkspaceDir from "../lib/getWorkspaceDir.js";
import { hashToken } from "../lib/hashToken.js";

export default async function cleanWorkspaces(activeSessionIds: string[]) {
    //Clean all the directories that don't correspond to activeSessionIds
    const workspaceDir= getWorkspaceDir();

    const entries= await fs.readdir(workspaceDir, {withFileTypes: true});

    console.log("CLEANING WORKSPACES...");
    console.log("ALL WORKSPACES: ", entries);
    console.log("RECEIVED ACTIVE SESSION IDs: ", activeSessionIds);

    const deletedIds= [];

    for (const entry of entries) {
        if (!entry.isDirectory()) continue; // Skip files if there are even files in this directory

        // Hash the entry.name and check if it is inside the array
        const hashedName= hashToken(entry.name);
        if (!activeSessionIds.some(el=> el=== hashedName)) {

            // Remove the directory if it isn't
            console.log("DELETE WORKSPACE: ", entry.name);
            deletedIds.push(entry.name);
            await fs.rm(path.join(workspaceDir, entry.name), {recursive: true, force: true});
        }
    }

    return deletedIds;
};