import { infoType } from "../types/data.js";
import { StyledTemplate, tex } from "./StyledTemplate.js";

export class BannerTemplate extends StyledTemplate {
    buildPreamble(): string {
        return String.raw`
\documentclass[10pt]{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\input{glyphtounicode}
\pdfgentounicode=1 % reliable text extraction for ATS
\usepackage[a4paper,margin=0.6in]{geometry}
\usepackage[scaled=0.92]{helvet}
\usepackage{avant}
\renewcommand{\familydefault}{\sfdefault}
\usepackage{xcolor,enumitem,needspace}
\usepackage[hidelinks]{hyperref}
\definecolor{accent}{HTML}{2B2D42} % change the colour here
\definecolor{muted}{HTML}{444444}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\hyphenpenalty=10000
\emergencystretch=2em
\setlist[itemize]{leftmargin=1.4em,nosep,topsep=3pt,label=\textcolor{accent}{\textbullet}}

\newcommand{\hf}{\fontfamily{pag}\selectfont\bfseries}
\newcommand{\sectionline}[1]{\par\addvspace{12pt}\needspace{5\baselineskip}%
 \colorbox{accent}{\hf\color{white}\rule[-2pt]{0pt}{11pt}\ \MakeUppercase{#1}\ }\par\nopagebreak\nointerlineskip
 {\color{accent}\hrule height 1.2pt}\vspace{6pt}}
\newcommand{\entry}[3]{\par\addvspace{7pt}\needspace{3\baselineskip}%
 {\hf\color{accent}#1}\par\nopagebreak{\small\textbf{#3} \textbar\ #2}\par\nopagebreak}
\begin{document}
\raggedright
`;
    }

    buildInfoSnippet(info: infoType): string {
        return String.raw`
\vspace*{-0.6in}\noindent\hspace*{-0.6in}\makebox[0pt][l]{\colorbox{accent}{\hspace*{\dimexpr0.6in-\fboxsep\relax}\parbox{\dimexpr\paperwidth-0.6in-\fboxsep\relax}{\color{white}\vspace{22pt}{\hf\fontsize{24}{28}\selectfont ${tex(info.firstname)} ${tex(info.lastname)}}\par\vspace{3pt}{\large ${tex(info.jobTitle)}}\par\vspace{8pt}{\small ${this.addressLine(info)}\par ${this.contactLine(info)}}\vspace{18pt}}}}\par\vspace{12pt}
`;
    }
}
