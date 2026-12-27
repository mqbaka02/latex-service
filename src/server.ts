import "dotenv/config";
import express from "express";
import { valuesType } from "./types/data.js";
import save from "./lib/save.js";
import compileLatex from "./routes/compile.js";
import cors from "cors";
import { authenticate } from "./middleware/authenticate.js";
import getPdf from "./routes/getPdf.js";
import cleanWorkspaces from "./routes/cleanWorkspaces.js";
import { templateIdentifierType } from "./stringGenerators/getTemplate.js";
import compressWorkDir from "./routes/compress.js";

const app= express();
const PORT= process.env.PORT|| 3001;

app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["POST"],
    allowedHeaders: ["Content-Type"],
}));

app.get("/health", (_req, res)=> {
    res.json({status: "ok"});
});

app.post("/compile", authenticate, async (req, res)=> {
    const body= req.body;
    const sessionId: string= body.sessionId;
    const resumeData: valuesType= body.data;
    const templateId: templateIdentifierType= body.templateId?? "default";

    try{
        await save(resumeData, sessionId, templateId);
        await compileLatex(sessionId);

        res.json({status: "ok", message: "Compilation successful!"});
    }catch(error){
        console.log("COMPILATION OR SAVE ERROR: ", error);
        res.json({status: "not ok", error: error});
    }
});

app.post("/download-latex", authenticate, async (req, res)=> {
    const body= req.body;
    const sessionId: string= body.sessionId;

    try {
        //compress the files and send them as download response
        const result= await compressWorkDir(sessionId);
        if (result.path)
            res.download(result.path);
        else
            throw new Error("Can't compress the file");
    } catch (error) {
        console.log("DOWNLOAD LATEX ERROR: ", error);
        res.json({status: "not ok", error: error});
    }
});

app.get("/resume/:sessionId", authenticate, async (req, res)=> {
    const {sessionId}= req.params;

    const buffer= await getPdf(sessionId);
    if(!buffer){
        res.status(404).json({});
        return;
    }

    res.status(200)
    .set({
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="resume.pdf"',
        "Cache-Control": "no-store", //Supports updates
        "Content-Length": buffer.length,
    }).send(buffer);
});

app.post("/clean-up", authenticate, async (req, res)=> {
    const body= req.body;
    const activeSessions: string[]= body.activeSessions;
    if (!activeSessions) {
        res.status(400).json({error: "activeSessions is not a valid array."});
        return;
    }
    if (activeSessions.length=== 0){
        res.status(200).json({message: "Empty array provided. Nothing to be done."});
    }
    try{
        const deletedIds= await cleanWorkspaces(activeSessions);
        res.status(200).json({message: "Session workspaces have been deleted", deletedIds});
    } catch(error) {
        console.log("ERROR WHEN CLEANING WORKSPACE: ", error);
        res.status(500).json({error});
    }
});

app.listen(PORT, ()=> {
    console.log(`
=========================================
SERVICE STARTED
Listening on PORT ${PORT}
=========================================
`);
});