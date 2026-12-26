import { infoType } from "../types/data.js";
import { StyledTemplate, tex } from "./StyledTemplate.js";

export class PetrolTemplate extends StyledTemplate {
    buildPreamble(): string {
        return String.raw`
\documentclass[10pt]{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\input{glyphtounicode}
\pdfgentounicode=1 % reliable text extraction for ATS
\usepackage[a4paper,margin=0.55in,top=0.45in,bottom=0.5in]{geometry}
\usepackage{charter}              % body: Charter (serif)
\usepackage[scaled=0.92]{helvet}  % headings: Helvetica
\usepackage{xcolor}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}

% Palette: dark tones that stay readable in black and white
\definecolor{accent}{HTML}{0B3C49}  % deep petrol
\definecolor{tint}{HTML}{E6EEF0}    % very light petrol
\definecolor{muted}{HTML}{3F4A4E}   % dark slate

\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\raggedright
\hyphenpenalty=10000
\setlist[itemize]{leftmargin=1.4em, nosep, topsep=3pt,
  label=\textcolor{accent}{\textbullet}}

\newcommand{\head}{\sffamily\bfseries\color{accent}}

% Section title: solid accent tab + tinted band
\newcommand{\sectionline}[1]{%
  \par\addvspace{12pt}%
  \noindent\colorbox{accent}{\rule[-3pt]{0pt}{12pt}\hspace{1pt}}%
  \colorbox{tint}{\makebox[\dimexpr\linewidth-4\fboxsep-1pt\relax][l]{%
    \rule[-3pt]{0pt}{12pt}\head\MakeUppercase{#1}}}%
  \par\nopagebreak\vspace{5pt}}

% Entry: role and dates, then organisation on its own line
\newcommand{\entry}[3]{%
  \par\addvspace{7pt}%
  {\head #1}\par\nopagebreak
  {\color{muted}\textit{#2} \textbar\ {\sffamily\small #3}}\par\nopagebreak}

\begin{document}
`;
    }

    buildInfoSnippet(info: infoType): string {
        return String.raw`
{\head\fontsize{24}{28}\selectfont ${tex(info.firstname)} ${tex(info.lastname)}}\par
\vspace{2pt}
{\sffamily\large\color{muted}${tex(info.jobTitle)}}\par
\vspace{5pt}
{\small ${this.addressLine(info)}\par
${this.contactLine(info)}\par}
\vspace{5pt}
{\color{accent}\hrule height 2.5pt}
\vspace{9pt}
`;
    }
}