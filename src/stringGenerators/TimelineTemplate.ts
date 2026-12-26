import { infoType, singleExperienceType, singleEducationType } from "../types/data.js";
import { StyledTemplate, tex } from "./StyledTemplate.js";

export class TimelineTemplate extends StyledTemplate {
    buildPreamble(): string {
        return String.raw`
\documentclass[10pt]{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\input{glyphtounicode}
\pdfgentounicode=1 % reliable text extraction for ATS
\usepackage[a4paper,margin=0.5in,top=0.4in,bottom=0.4in]{geometry}
\usepackage{bookman}
\usepackage[framemethod=default]{mdframed}
\usepackage{xcolor,enumitem,needspace}
\usepackage[hidelinks]{hyperref}
\definecolor{accent}{HTML}{1F3D2B} % change the colour here
\definecolor{muted}{HTML}{444444}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\hyphenpenalty=10000
\emergencystretch=2em
\setlist[itemize]{leftmargin=1.4em,nosep,topsep=3pt,label=\textcolor{accent}{\textbullet}}

\newmdenv[topline=false,bottomline=false,rightline=false,linewidth=2.5pt,linecolor=accent,
 innerleftmargin=10pt,innerrightmargin=0pt,innertopmargin=0pt,innerbottommargin=1pt,
 skipabove=6pt,skipbelow=0pt]{timeline}
\newcommand{\sectionline}[1]{\par\addvspace{9pt}\needspace{6\baselineskip}%
 {\large\bfseries\color{accent}#1}\par\nopagebreak\vspace{2pt}%
 {\color{accent}\rule{42pt}{3pt}}\par\nopagebreak\vspace{3pt}}
\newcommand{\entry}[3]{\raggedright{\bfseries #1}\par\nopagebreak{\small{\color{accent}#3} \textbar\ \itshape #2}\par\nopagebreak}
\begin{document}
\raggedright
`;
    }

    buildInfoSnippet(info: infoType): string {
        return String.raw`
{\fontsize{23}{27}\selectfont\bfseries ${tex(info.firstname)} ${tex(info.lastname)}}\par{\large\color{accent}${tex(info.jobTitle)}}\par\vspace{6pt}{\small ${this.addressLine(info)}\par ${this.contactLine(info)}}\par\vspace{8pt}
`;
    }

    // Each job and degree is wrapped in the vertical-bar environment
    override singleExperienceSnippet(exp: singleExperienceType): string {
        return this.inTimeline(super.singleExperienceSnippet(exp));
    }
    override singleEducationSnippet(educ: singleEducationType): string {
        return this.inTimeline(super.singleEducationSnippet(educ));
    }
    private inTimeline(content: string): string {
        return `\\needspace{5\\baselineskip}\n\\begin{timeline}\n${content}\\end{timeline}\n`;
    }
}
