import { includedSectionsType, infoType, langType, portfolioItemType, singleEducationType, singleExperienceType, singleExtraType, singleReferenceType, singleSkillsetType } from "../types/data.js";
import getWorkspaceDir from "../lib/getWorkspaceDir.js";
import { getTemplate, templateIdentifierType } from "../stringGenerators/getTemplate.js";

// very important:
// Escape those:
// %, &, $, #, _, { and }


const buildMainSnippet= (sections: includedSectionsType, sessionId: string, templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);
    let snippet= templateGenerator.buildPreamble();
    // console.log("SECTIONS :", sections);
    // const sectionsMap= Object.entries(sections.includedSections) as unknown as [keyof includedSectionsType["includedSections"], boolean][]; //Forcing that conversion because I need the types
    // console.log(sections);

    // console.log("SECTIONS_MAP: ", sectionsMap);
    const SECTION_KEYS: (keyof includedSectionsType["includedSections"])[]= [
        "info",
        "skills",
        "experience",
        "education",
        "lang",
        "portfolio",
        "references",
        "extra",
    ];

    SECTION_KEYS.forEach(k=> {
        if(sections.includedSections[k]){
            snippet+= `
\\input{${getWorkspaceDir()}/${sessionId}/${templateMappings[k].slice(1)}}
`;
            // console.log("INCLUDING: ", k);
            if (k=== "info"){
                //Input summary after the info section
                snippet+= `
\\input{${getWorkspaceDir()}/${sessionId}/${templateMappings["summary"].slice(1)}}
`;
            }
        }
    });

    snippet+= `
\\end{document}
`;
    return snippet;
};

const buildInfoSnipet= (info: infoType, templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);
    return templateGenerator.buildInfoSnippet(info);
};

const buildSummarySnippet= (summary: string, templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);
    return templateGenerator.buildSummarySnippet(summary);
};

const buildSkillsSnippet= (skillsets: singleSkillsetType[], templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);

    return templateGenerator.buildSkillsSnippet(skillsets);
};

const buildExperienceSnippet= (experience: singleExperienceType[], templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);

    return templateGenerator.buildExperienceSnippet(experience);
};

const buildEducationSnippet= (education: singleEducationType[], templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);

    return templateGenerator.buildEducationSnippet(education);
};

const buildLangSnippet= (languages: langType[], templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);

    return templateGenerator.buildLangSnippet(languages);
};

const buildPortfolioSnippet= (portfolio: portfolioItemType[], templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);

    return templateGenerator.buildPortfolioSnippet(portfolio);
};

const buildReferencesSnippet= (references: singleReferenceType[], templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);

    return templateGenerator.buildReferencesSnippet(references);
};

const buildExtraSnippets= (extras: singleExtraType[], templateIdentifier?: templateIdentifierType)=> {
    const templateId= templateIdentifier?? "default";
    const templateGenerator= getTemplate(templateId);

    return templateGenerator.buildExtraSnippets(extras);
};

//This maps the templates to the files in which they should be written
const templateMappings= {
    info: "/parts/info.tex",
    summary: "/parts/summary.tex",
    experience: "/parts/experience.tex",
    education: "/parts/education.tex",
    lang: "/parts/lang.tex",
    portfolio: "/parts/portfolio.tex",
    references: "/parts/ref.tex",
    skills: "/parts/skills.tex",
    extra: "/parts/extra.tex",
};

export {
    buildMainSnippet,
    buildInfoSnipet,
    buildSummarySnippet,
    buildSkillsSnippet,
    buildExperienceSnippet,
    buildEducationSnippet,
    buildLangSnippet,
    buildPortfolioSnippet,
    buildReferencesSnippet,
    buildExtraSnippets,
    templateMappings,
};