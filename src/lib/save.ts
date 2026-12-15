import { valuesType } from "../types/data.js";
import { createMainLatexFile, saveEducation, saveExperiences, saveExtras, saveInfo, saveLang, savePortfolio, saveReferences, saveSkills, saveSummary } from "./saveTemplates.js";

export default async function save(data: valuesType, sessionId: string) {
    
    try {
        await createMainLatexFile(data, sessionId);
        await saveInfo(data, sessionId);
        await saveSummary(data.summary, sessionId);
        await saveSkills(data.skillsets, sessionId);
        await saveExperiences(data.experiences, sessionId);
        await saveEducation(data.education, sessionId);
        await saveLang(data.languages, sessionId);
        await savePortfolio(data.portfolio, sessionId);
        await saveReferences(data.references, sessionId);
        await saveExtras(data.extras, sessionId);

        return { success: true, message: "Info have been saved!" };
    } catch (error: any) {
        return { success: false, message: "Error while saving: " + (error.stdout || error.message || error) };
    }
};