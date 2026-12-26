import { infoType } from "../types/data.js";
import { StyledTemplate, tex } from "./StyledTemplate.js";

export class EditorialTemplate extends StyledTemplate {
    buildPreamble(): string {
        return String.raw`
\documentclass[10pt]{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\input{glyphtounicode}
\pdfgentounicode=1 % reliable text extraction for ATS
\usepackage[a4paper,margin=0.65in,top=0.5in]{geometry}
\usepackage{mathpazo} % Palatino
\usepackage{xcolor,enumitem,needspace}
\usepackage[hidelinks]{hyperref}
\definecolor{accent}{HTML}{5A1A2B} % change the colour here
\definecolor{muted}{HTML}{444444}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\hyphenpenalty=10000
\emergencystretch=2em
\setlist[itemize]{leftmargin=1.4em,nosep,topsep=3pt,label=\textcolor{accent}{\textbullet}}

\newcommand{\sectionline}[1]{\par\addvspace{11pt}\needspace{5\baselineskip}%
 {\color{accent}\hrule height .4pt}\vspace{4pt}%
 {\centering\bfseries\color{accent}\MakeUppercase{#1}\par}\nopagebreak\vspace{3pt}%
 {\color{accent}\hrule height .4pt}\nopagebreak\vspace{5pt}}
\newcommand{\entry}[3]{\par\addvspace{7pt}\needspace{3\baselineskip}%
 {\centering{\bfseries\color{accent}#1}\par\nopagebreak{\itshape #2}\par\nopagebreak{\small\color{muted}#3}\par}\nopagebreak}
\begin{document}
\raggedright
`;
    }

    buildInfoSnippet(info: infoType): string {
        return String.raw`
{\centering{\fontsize{26}{30}\selectfont\color{accent}${tex(info.firstname)} ${tex(info.lastname)}\par}\vspace{2pt}{\large\itshape ${tex(info.jobTitle)}\par}\vspace{5pt}{\small ${this.addressLine(info)}\par ${this.contactLine(info)}\par}}\vspace{9pt}
`;
    }
}
