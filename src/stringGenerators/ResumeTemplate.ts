import { includedSectionsType, infoType, langType, portfolioItemType, singleEducationType, singleExperienceType, singleExtraType, singleReferenceType, singleSkillsetType } from "../types/data.js";

export abstract class ResumeTemplate {
    protected formatPhoneNumberForLatex(phoneNumber: string){
        return formatPhoneNumberForLatex_(phoneNumber);
    };
    protected formatIsoDateToSrting(dateString: string){
        return formatIsoDateToSrting_(dateString);
    };

    abstract buildPreamble(): string;

    abstract buildInfoSnippet(info: infoType): string;

    buildSummarySnippet(summary: string): string {

        return `

%----------------------%
% Personal Summary (no section title)
%----------------------%
${summary}

`;
    };

    abstract singleSkillSetSnippet(skillSet: singleSkillsetType): string;
    abstract skillsetWrapper(): {start: string, end: string};

    buildSkillsSnippet(skillsets: singleSkillsetType[]): string {
        let snippet= this.skillsetWrapper().start;
        skillsets.forEach(skillset=> {
            snippet+= this.singleSkillSetSnippet(skillset);
        });
        snippet+= this.skillsetWrapper().end;
        return snippet;
    };

    abstract experienceWrapper(): {start: string, end: string};
    abstract singleExperienceSnippet(singleExperience: singleExperienceType): string;

    buildExperienceSnippet(experience: singleExperienceType[]): string {
        let snippet= this.experienceWrapper().start;
        experience.forEach(exp=> {
            snippet+= this.singleExperienceSnippet(exp);
        });
        snippet+= this.experienceWrapper().end;
        return snippet;
    };

    abstract educationWrapper(): {start: string, end: string};
    abstract singleEducationSnippet(singleEducation: singleEducationType): string;

    buildEducationSnippet(educationList: singleEducationType[]): string {
        let snippet= this.educationWrapper().start;
        educationList.forEach(edu=> {
            snippet+= this.singleEducationSnippet(edu);
        });
        snippet+= this.educationWrapper().end;
        return snippet;
    };

    abstract langWrapper(): {start: string, end: string};
    abstract singleLangSnippet(singleLang: langType): string;

    buildLangSnippet(languages: langType[]): string {
        let snippet= this.langWrapper().start;
        languages.forEach(lng=> {
            snippet+= this.singleLangSnippet(lng);
        });
        snippet+= this.langWrapper().end;
        return snippet;
    };

    abstract portfolioWrapper(): {start: string, end: string};
    abstract singlePortfolioSnippet(singlePortfolioItem: portfolioItemType): string;

    buildPortfolioSnippet(portfolio: portfolioItemType[]): string {
        let snippet= this.portfolioWrapper().start;
        portfolio.forEach(itm=> {
            snippet+= this.singlePortfolioSnippet(itm);
        });
        snippet+= this.portfolioWrapper().end;
        return snippet;
    };

    abstract referencesWrapper(): {start: string, end: string};
    abstract singleReferenceSnippet(singleReference: singleReferenceType): string;

    buildReferencesSnippet(references: singleReferenceType[]): string {
        let snippet= this.referencesWrapper().start;
        references.forEach(rf=> {
            snippet+= this.singleReferenceSnippet(rf);
        });
        snippet+= this.referencesWrapper().end;
        return snippet;
    };

    abstract extraWrapper(): {start: string, end: string};
    abstract singleExtraSnippet(singleExtra: singleExtraType): string;

    buildExtraSnippets(extras: singleExtraType[]): string {
        let snippet= this.extraWrapper().start;
        extras.forEach(ext=> {
            snippet+= this.singleExtraSnippet(ext);
        });
        snippet+= this.extraWrapper().end;
        return snippet;
    };
};


//There would be a risk of seg fault for invalid pĥone numbers
//Need to be improved because this only works for 3 digit country codes
export const formatPhoneNumberForLatex_= (phoneNumber?: string)=> {
    if (!phoneNumber) return undefined;
    //We want to format the number like this +261 00 00 000 00 or 000 00 000 00
    //Which is 3, 2, 2, 3, 2 or 3, 2, 3, 2
    if (phoneNumber.length=== 13)
        return `${phoneNumber.slice(0, 4)} ${phoneNumber.slice(4, 6)} ${phoneNumber.slice(6, 8)} ${phoneNumber.slice(8, 11)} ${phoneNumber.slice(11)}`;
    else if (phoneNumber.length=== 10)
        return `${phoneNumber.slice(0, 3)} ${phoneNumber.slice(3, 5)} ${phoneNumber.slice(5, 8)} ${phoneNumber.slice(8)}`;
    else
        return `${phoneNumber.slice(0, -7)} ${phoneNumber.slice(-7, -5)} ${phoneNumber.slice(-5, -2)} ${phoneNumber.slice(-2)}`;
};

export const formatIsoDateToSrting_= (dateString: string)=> {
    const t= new Date(dateString);
    return t.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
};