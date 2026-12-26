import { infoType, singleSkillsetType, singleExperienceType, singleEducationType, langType, portfolioItemType, singleReferenceType, singleExtraType } from "../types/data.js";
import { formatIsoDateToSrting_, formatPhoneNumberForLatex_, ResumeTemplate } from "./ResumeTemplate.js";

export class PetrolTemplate extends ResumeTemplate {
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

\\item \\textbf{\\color{accent}${skillSet.skillsetName} :} ${skillSet.skills.join(", ")}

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
\\entry{${exp.positionName}}{${exp.companyName}, ${exp.location.city}, ${exp.location.country}}{${startDateString} -- ${endDateString}}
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
\\sectionline{Education}

`,
            end: ``
        };
    }
    singleEducationSnippet(educ: singleEducationType): string {
        return `
\\entry{${educ.degree}}{${educ.school}, ${educ.location}}{${formatIsoDateToSrting_(educ.date)}}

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
\\item \\textbf{\\color{accent}${item.portfolioType&& item.portfolioType + ":"}} \\href{${item.portfolioLink}}{${item.portfolioLink}}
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
\\documentclass[10pt]{article}
\\usepackage[T1]{fontenc}
\\usepackage[utf8]{inputenc}
\\input{glyphtounicode}
\\pdfgentounicode=1 % reliable text extraction for ATS
\\usepackage[a4paper,margin=0.55in,top=0.45in,bottom=0.5in]{geometry}
\\usepackage{charter}              % body: Charter (serif)
\\usepackage[scaled=0.92]{helvet}  % headings: Helvetica
\\usepackage{xcolor}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}

% Palette: dark tones that stay readable in black and white
\\definecolor{accent}{HTML}{0B3C49}  % deep petrol
\\definecolor{tint}{HTML}{E6EEF0}    % very light petrol
\\definecolor{muted}{HTML}{3F4A4E}   % dark slate

\\pagestyle{empty}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{0pt}
\\raggedright
\\hyphenpenalty=10000
\\setlist[itemize]{leftmargin=1.4em, nosep, topsep=3pt,
  label=\\textcolor{accent}{\\textbullet}}

\\newcommand{\\head}{\\sffamily\\bfseries\\color{accent}}

% Section title: solid accent tab + tinted band
\\newcommand{\\sectionline}[1]{%
  \\par\\addvspace{12pt}%
  \\noindent\\colorbox{accent}{\\rule[-3pt]{0pt}{12pt}\\hspace{1pt}}%
  \\colorbox{tint}{\\makebox[\\dimexpr\\linewidth-4\\fboxsep-1pt\\relax][l]{%
    \\rule[-3pt]{0pt}{12pt}\\head\\MakeUppercase{#1}}}%
  \\par\\nopagebreak\\vspace{5pt}}

% Entry: role and dates, then organisation on its own line
\\newcommand{\\entry}[3]{%
  \\par\\addvspace{7pt}%
  {\\head #1}\\par\\nopagebreak
  {\\color{muted}\\textit{#2} \\textbar\\ {\\sffamily\\small #3}}\\par\\nopagebreak}

\\begin{document}

`;
};


const buildInfoSnipet= (info: infoType)=> {
    return `

%----------------------%
% Title & Contact Info
%----------------------%

{\\head\\fontsize{24}{28}\\selectfont ${info.firstname} ${info.lastname}}\\par
\\vspace{2pt}
{\\sffamily\\large\\color{muted}${info.jobTitle}}\\par
\\vspace{5pt}
{\\small ${info.county} ${info.city}, ${info.country} ${info.zipcode} \\par
${formatPhoneNumberForLatex_(info.number1) || ''}  ${formatPhoneNumberForLatex_(info.number2)? '| ' + formatPhoneNumberForLatex_(info.number2) : ''} | \\href{mailto:${info.email}}{${info.email}}\\par}
\\vspace{5pt}
{\\color{accent}\\hrule height 2.5pt}
\\vspace{9pt}

    `;
};
