import path from "node:path";
import getWorkspaceDir from "../lib/getWorkspaceDir.js";
import fs, {readFileSync} from "fs";

export default async function getPdf(sessionId: string) {

    const filePath= path.join(getWorkspaceDir(), sessionId, "latex_output/resume.pdf");

    // console.log("PATH: ", filePath);

    if (!fs.existsSync(filePath))
        return null;

    return readFileSync(filePath);
};