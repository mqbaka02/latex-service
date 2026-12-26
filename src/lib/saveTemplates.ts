import { includedSectionsType, infoType, langType, portfolioItemType, singleEducationType, singleExperienceType, singleExtraType, singleReferenceType, singleSkillsetType } from "../types/data.js";
import { buildEducationSnippet, buildExperienceSnippet, buildExtraSnippets, buildInfoSnipet, buildLangSnippet, buildMainSnippet, buildPortfolioSnippet, buildReferencesSnippet, buildSkillsSnippet, buildSummarySnippet, templateMappings } from "../services/templates.js";
import getWorkspaceDir from "./getWorkspaceDir.js";
import { writeIntoFile } from "./writeFile.js";
import { templateIdentifierType } from "../stringGenerators/getTemplate.js";

const WORKSPACE_DIR= getWorkspaceDir();

const createMainLatexFile= async (sections: includedSectionsType, sessionId: string, templateId?: templateIdentifierType)=> {

    if (!sessionId) throw new Error("SESSION ID IS MISSING!");
    
    // Read the content to write from the one in the main folder
    const latex_snippet= buildMainSnippet(sections, sessionId, templateId);

    // Write it inside the workspace
    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}/resume.tex`);
};

const saveInfo= async (info: infoType, sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildInfoSnipet(info, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.info}`);
};

const saveSummary= async (summary: string, sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildSummarySnippet(summary, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.summary}`);
};

const saveSkills= async (skillsets: singleSkillsetType[], sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildSkillsSnippet(skillsets, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.skills}`);
};

const saveExperiences= async (experiences: singleExperienceType[], sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildExperienceSnippet(experiences, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.experience}`);
};

const saveEducation= async (education: singleEducationType[], sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildEducationSnippet(education, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.education}`);
};

const saveLang= async (languages: langType[], sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildLangSnippet(languages, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.lang}`);
};

const savePortfolio= async (portfolio: portfolioItemType[], sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildPortfolioSnippet(portfolio, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.portfolio}`);
};

const saveReferences= async (references: singleReferenceType[], sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildReferencesSnippet(references, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.references}`);
};

const saveExtras= async (extras: singleExtraType[], sessionId: string, templateId?: templateIdentifierType)=> {
    const latex_snippet= buildExtraSnippets(extras, templateId);

    return await writeIntoFile(latex_snippet, `${WORKSPACE_DIR}/${sessionId}${templateMappings.extra}`);
};

export {
    createMainLatexFile, saveEducation, saveExperiences, saveExtras, saveInfo, saveLang,
    savePortfolio,
    saveReferences, saveSkills, saveSummary
};
