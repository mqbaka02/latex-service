import { execFile } from "node:child_process";
import { promisify } from "node:util";
import getWorkspaceDir from "../lib/getWorkspaceDir.js";
import path from "node:path";

const execFileAsync= promisify(execFile);

export default async function compressWorkDir(sessionId: string) {

    if (!sessionId) return {success: false, message: "No session ID!"};
    try{


        const workDir = path.join(getWorkspaceDir(), sessionId);
        const outputPath = path.join(workDir, 'project.tar.gz');

        const {stdout, stderr}= await execFileAsync(
            "tar",
            [
                "-czf",
                outputPath,
                '-C',
                workDir,
                `./resume.tex`,
                `./parts`,
            ],
        );
        console.log("Compression succesful!");
        return {path: outputPath, success: true};
    } catch (error: any) {
        // pdflatex writes compilation errors to stdout, not just stderr
        console.error('Compression failed:\n', error.stdout || error.message || error);
        return {success: false, message: "Everything NOT Cool: " + (error.stdout || error.message || error)};
  }
};