import { infoType } from "../types/data.js";
import { StyledTemplate, tex } from "./StyledTemplate.js";

export class MarginTemplate extends StyledTemplate {
    buildPreamble(): string {
        return String.raw`
\documentclass[10pt]{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\input{glyphtounicode}
\pdfgentounicode=1 % reliable text extraction for ATS
\usepackage[a4paper,left=1.65in,right=0.45in,top=0.35in,bottom=0.4in]{geometry}
\usepackage{times}
\renewcommand{\familydefault}{\rmdefault}
\usepackage{xcolor,enumitem,needspace}
\usepackage[hidelinks]{hyperref}
\definecolor{accent}{HTML}{14284B} % change the colour here
\definecolor{muted}{HTML}{444444}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\hyphenpenalty=10000
\emergencystretch=2em
\setlist[itemize]{leftmargin=1.4em,nosep,topsep=3pt,label=\textcolor{accent}{\textbullet}}

\newcommand{\sectionline}[1]{\par\addvspace{10pt}\needspace{5\baselineskip}%
 \noindent\hspace*{-1.2in}{\color{accent}\rule{\dimexpr\linewidth+1.2in}{.8pt}}\par\nopagebreak\vspace{5pt}%
 \noindent\smash{\llap{\makebox[1.2in][l]{\sffamily\bfseries\footnotesize\color{accent}\MakeUppercase{#1}}}}\ignorespaces}
\newcommand{\entry}[3]{\par\addvspace{6pt}\needspace{3\baselineskip}%
 {\bfseries #1}\par\nopagebreak{\color{accent}#2} \textbar\ {\itshape\small #3}\par\nopagebreak}
\begin{document}
\raggedright
`;
    }

    buildInfoSnippet(info: infoType): string {
        return String.raw`
\hspace*{-1.2in}\parbox{\dimexpr\linewidth+1.2in}{\raggedleft{\fontsize{27}{30}\selectfont\bfseries\color{accent}${tex(info.firstname)} ${tex(info.lastname)}}\par{\Large ${tex(info.jobTitle)}}\par\vspace{4pt}{\small ${this.addressLine(info)}\par ${this.contactLine(info)}}}\par\vspace{8pt}
`;
    }
}
