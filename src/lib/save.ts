import { templateIdentifierType } from "../stringGenerators/getTemplate.js";
import { valuesType } from "../types/data.js";
import { createMainLatexFile, saveEducation, saveExperiences, saveExtras, saveInfo, saveLang, savePortfolio, saveReferences, saveSkills, saveSummary } from "./saveTemplates.js";

export default async function save(data: valuesType, sessionId: string, templateId?: templateIdentifierType) {
    
    try {
        await createMainLatexFile(data, sessionId, templateId);
        await saveInfo(data, sessionId, templateId);
        await saveSummary(data.summary, sessionId, templateId);
        await saveSkills(data.skillsets, sessionId, templateId);
        await saveExperiences(data.experiences, sessionId, templateId);
        await saveEducation(data.education, sessionId, templateId);
        await saveLang(data.languages, sessionId, templateId);
        await savePortfolio(data.portfolio, sessionId, templateId);
        await saveReferences(data.references, sessionId, templateId);
        await saveExtras(data.extras, sessionId, templateId);

        return { success: true, message: "Info have been saved!" };
    } catch (error: any) {
        return { success: false, message: "Error while saving: " + (error.stdout || error.message || error) };
    }
};