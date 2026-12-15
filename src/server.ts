import "dotenv/config";
import express from "express";
import { valuesType } from "./types/data.js";
import save from "./lib/save.js";
import compileLatex from "./routes/compile.js";
import cors from "cors";
import { authenticate } from "./middleware/authenticate.js";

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

    try{
        await save(resumeData, sessionId);
        await compileLatex(sessionId);

        res.json({status: "ok", message: "Compilation successful!"});
    }catch(error){
        console.log("COMPILATION OR SAVE ERROR: ", error);
        res.json({status: "not ok", error: error});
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