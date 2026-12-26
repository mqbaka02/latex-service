import { infoType } from "../types/data.js";
import { StyledTemplate, tex } from "./StyledTemplate.js";

export class MonoTemplate extends StyledTemplate {
    buildPreamble(): string {
        return String.raw`
\documentclass[10pt]{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\input{glyphtounicode}
\pdfgentounicode=1 % reliable text extraction for ATS
\usepackage[a4paper,margin=0.6in,top=0.5in]{geometry}
\usepackage{lmodern}
\usepackage{courier}
\renewcommand{\familydefault}{\sfdefault}
\usepackage{xcolor,enumitem,needspace}
\usepackage[hidelinks]{hyperref}
\definecolor{accent}{HTML}{3B1F5C} % change the colour here
\definecolor{muted}{HTML}{444444}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\hyphenpenalty=10000
\emergencystretch=2em
\setlist[itemize]{leftmargin=1.4em,nosep,topsep=3pt,label=\textcolor{accent}{\textbullet}}

\newcommand{\mono}{\fontfamily{pcr}\selectfont\bfseries}
\newcommand{\dashes}{\leaders\hbox to 7pt{\hss\rule[2pt]{4pt}{.8pt}\hss}\hfill\kern0pt}
\newcommand{\sectionline}[1]{\par\addvspace{13pt}\needspace{5\baselineskip}%
 \noindent{\mono\large\color{accent}\MakeUppercase{#1}}\enspace{\color{accent}\dashes}\par\nopagebreak\vspace{5pt}}
\newcommand{\entry}[3]{\par\addvspace{7pt}\needspace{3\baselineskip}%
 {\mono\color{accent}#1}\par\nopagebreak{\small #2}\par\nopagebreak{\mono\mdseries\footnotesize #3}\par\nopagebreak}
\begin{document}
\raggedright
`;
    }

    buildInfoSnippet(info: infoType): string {
        return String.raw`
{\setlength{\fboxrule}{1.2pt}\setlength{\fboxsep}{10pt}\noindent\fcolorbox{accent}{white}{\parbox{\dimexpr\linewidth-2\fboxsep-2\fboxrule}{{\mono\fontsize{21}{25}\selectfont\color{accent}${tex(info.firstname)} ${tex(info.lastname)}}\par{\mono ${tex(info.jobTitle)}}\par\vspace{5pt}{\small ${this.addressLine(info)}\par ${this.contactLine(info)}}}}}\par\vspace{9pt}
`;
    }
}
