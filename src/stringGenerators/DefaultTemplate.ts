import { infoType, singleSkillsetType, singleExperienceType, singleEducationType, langType, portfolioItemType, singleReferenceType, singleExtraType } from "../types/data.js";
import { formatIsoDateToSrting_, formatPhoneNumberForLatex_, ResumeTemplate } from "./ResumeTemplate.js";

export class DefaultTemplate extends ResumeTemplate {
    buildPreamble(): string {
        return preamble();
    }
    buildInfoSnippet(info: infoType): string {
        return buildInfoSnipet(info);
    }
    skillsetWrapper(): { start: string; end: string; } {
        return {
            start: `

%----------------------%
\\sectionline{Skills}
\\begin{itemize}
`,
            end: `
    \\end{itemize}

`
        };
    }
    singleSkillSetSnippet(skillSet: singleSkillsetType): string {
        return `

\\item \\textbf{${skillSet.skillsetName} :} ${skillSet.skills.join(", ")}

`;
    }
    experienceWrapper(): { start: string; end: string; } {
        return {
            start: `

%----------------------%
\\sectionline{Experience}
`,
            end: ``
        };
    }
    singleExperienceSnippet(exp: singleExperienceType): string {
        let snippetString= "";

        const startDateString= formatIsoDateToSrting_(exp.startDate);
        const endDateString= exp.endDate
            ?exp.isCurrent
                ?'Current'
                :formatIsoDateToSrting_(exp.endDate)
            :'Current';
        snippetString+= `
\\subsection*{\\textbf{${exp.positionName}} -- \\textit{${exp.companyName}, ${exp.location.city}, ${exp.location.country}} \\hfill ${startDateString} -- ${endDateString}}
\\begin{itemize}

`;
        exp.descriptions.forEach(desc=> {
            snippetString+= `
    \\item ${desc.mission}
`;
        });
        snippetString+= `
\\end{itemize}

`;
        return snippetString;
    }
    educationWrapper(): { start: string; end: string; } {
        return {
            start: `

%----------------------%
\\begin{samepage}
    \\sectionline{Education}\\nopagebreak

`,
            end: `
\\end{samepage}
`
        };
    }
    singleEducationSnippet(educ: singleEducationType): string {
        return `
\\subsection*{\\textbf{${educ.degree}}  -- \\textit{${educ.school}, ${educ.location}} \\hfill ${formatIsoDateToSrting_(educ.date)}}

`;
    }
    langWrapper(): { start: string; end: string; } {
        return {
            start: `

%----------------------%
\\sectionline{Languages}
\\begin{itemize}
`,
            end: `

\\end{itemize}
`
        };
    }
    singleLangSnippet(lang: langType): string {
        return `
\\item ${lang.lang} -- ${lang.level.charAt(0).toUpperCase() + lang.level.slice(1)}
`;
    }
    portfolioWrapper(): { start: string; end: string; } {
        return {
            start:  `

%----------------------%
\\sectionline{Portfolio}
\\begin{itemize}
`,
            end: `
\\end{itemize}

`
        };
    }
    singlePortfolioSnippet(item: portfolioItemType): string {
        return `
\\item \\textbf{${item.portfolioType&& item.portfolioType + ":"}} \\href{${item.portfolioLink}}{${item.portfolioLink}}
`;
    }
    referencesWrapper(): { start: string; end: string; } {
        return {
            start:  `

%----------------------%
\\sectionline{References}
\\begin{itemize}

`,
            end:  `
    \\end{itemize}

`
        }
    }
    singleReferenceSnippet(ref: singleReferenceType): string {
        return `
\\item ${ref.companyName} (${ref.referenceName}${ref.referenceTitle&& ', ' + ref.referenceTitle}) -- ${formatPhoneNumberForLatex_(ref.phoneNumber)}, \\href{mailto:${ref.email}}{${ref.email}}

`;
    }
    extraWrapper(): { start: string; end: string; } {
        return {
            start: `

%----------------------%
\\sectionline{Accomplishments}
\\begin{itemize}

    `,
            end: `
\\end{itemize}

`
        }
    }
    singleExtraSnippet(ext: singleExtraType): string {
        return `
\\item ${ext.title&& ext.title + ' -- '}${ext.description}

`;
    }
};

function preamble(){
    return `

\\documentclass{article}
\\usepackage[margin=0.4in,top=0.3in]{geometry} % reduced margins
\\usepackage{enumitem}
\\usepackage{hyperref}
\\usepackage{titlesec}
\\usepackage[scaled]{helvet} % Helvetica font
\\renewcommand{\\familydefault}{\\sfdefault}
\\usepackage{xcolor}
\\pagestyle{empty}
\\hypersetup{pdfstartview={}}

% Compact lists with 2em indent
\\setlist[itemize]{leftmargin=2em, nosep}

\\def\\Vhrulefill{\\leavevmode\\leaders\\hrule height 1ex depth \\dimexpr0.4pt-0.7ex\\hfill\\kern0pt}

\\titlespacing*{\\subsection}{0pt}{1em}{0.5em}

% Custom section title with horizontal line
\\newcommand{\\sectionline}[1]{%
  \\vspace{3ex} % more space above section
  \\noindent
  \\raisebox{0.4ex}{\\textbf{\\large #1}}%
  \\hspace{0.5em}%
  \\color{gray}\\Vhrulefill
  \\color{black}%
  \\vspace{0ex}
  
}

\\begin{document}

`;
};


const buildInfoSnipet= (info: infoType)=> {
    return `

%----------------------%
% Title & Contact Info
%----------------------%
\\begin{center}
    {\\LARGE \\textbf{${info.firstname} ${info.lastname}}} \\\\[6pt]
    {\\Large{${info.jobTitle}}}\\\\
    ${info.county} ${info.city}, ${info.country} ${info.zipcode} \\\\
    ${formatPhoneNumberForLatex_(info.number1) || ''}  ${formatPhoneNumberForLatex_(info.number2)? '| ' + formatPhoneNumberForLatex_(info.number2) : ''} \\\\
    \\href{mailto:${info.email}}{${info.email}} \\\\[6pt]
    \\rule{\\textwidth}{0.4pt} % horizontal separation line
\\end{center}

    `;
};

const buildSummarySnippet= (summary: string)=> {
    return `

%----------------------%
% Personal Summary (no section title)
%----------------------%
${summary}

    `;
};

const buildSkillsSnippet= (skillsets: singleSkillsetType[])=> {

    let snippetString= `

%----------------------%
\\sectionline{Skills}
\\begin{itemize}
`;
    skillsets.forEach(skillSet=> {
        snippetString+= `

\\item \\textbf{${skillSet.skillsetName} :} ${skillSet.skills.join(", ")}

`
    });

    snippetString+= "\\end{itemize}";

    return snippetString;
};

const buildExperienceSnippet= (experience: singleExperienceType[])=> {
    let snippetString= `

%----------------------%
\\sectionline{Experience}
`;
    experience.forEach(exp=> {
        const startDateString= formatIsoDateToSrting_(exp.startDate);
        const endDateString= exp.endDate
            ?exp.isCurrent
                ?'Current'
                :formatIsoDateToSrting_(exp.endDate)
            :'Current';
        snippetString+= `
\\subsection*{\\textbf{${exp.positionName}} -- \\textit{${exp.companyName}, ${exp.location.city}, ${exp.location.country}} \\hfill ${startDateString} -- ${endDateString}}
\\begin{itemize}

`;
        exp.descriptions.forEach(desc=> {
            snippetString+= `
    \\item ${desc.mission}
`;
        });
        snippetString+= `
\\end{itemize}

`;
    });

    return snippetString;
};

const buildEducationSnippet= (education: singleEducationType[])=> {
    let snippetString= `

%----------------------%
\\begin{samepage}
    \\sectionline{Education}\\nopagebreak

    `;

    education.forEach(educ=> {
        snippetString+= `
    \\subsection*{\\textbf{${educ.degree}}  -- \\textit{${educ.school}, ${educ.location}} \\hfill ${formatIsoDateToSrting_(educ.date)}}

        `;
    });

    snippetString+= `
\\end{samepage}
`;

    return snippetString;
};

const buildLangSnippet= (languages: langType[])=> {
    let snippetString= `

%----------------------%
\\sectionline{Languages}
\\begin{itemize}
`;
    languages.forEach(lang=> {
        snippetString+= `
        \\item ${lang.lang} -- ${lang.level.charAt(0).toUpperCase() + lang.level.slice(1)}
`;
    });
    snippetString+= `

\\end{itemize}
`;
    return snippetString;
};

const buildPortfolioSnippet= (portfolio: portfolioItemType[])=> {
    let snippetString= `

%----------------------%
\\sectionline{Portfolio}
\\begin{itemize}
`;
    portfolio.forEach(item=> {
        snippetString+= `
        \\item \\textbf{${item.portfolioType&& item.portfolioType + ":"}} \\href{${item.portfolioLink}}{${item.portfolioLink}}
`;
    });

    snippetString+= `
\\end{itemize}

`;

    return snippetString;
};

const buildReferencesSnippet= (references: singleReferenceType[])=> {
    let snippetString= `

%----------------------%
\\sectionline{References}
\\begin{itemize}

`;
    references.forEach(ref=> {
        snippetString+= `
\\item ${ref.companyName} (${ref.referenceName}${ref.referenceTitle&& ', ' + ref.referenceTitle}) -- ${formatPhoneNumberForLatex_(ref.phoneNumber)}, \\href{mailto:${ref.email}}{${ref.email}}

`;
    });
    snippetString+= `
    \\end{itemize}

`;
    return snippetString;
};

const buildExtraSnippets= (extras: singleExtraType[])=> {
    let snippetString= `

%----------------------%
\\sectionline{Others}
\\begin{itemize}

    `;
    
    extras.forEach(ext=> {
        snippetString+= `
\\item ${ext.title&& ext.title + ' -- '}${ext.description}

`;
    });

    snippetString+= `
\\end{itemize}

`;
    return snippetString;
};