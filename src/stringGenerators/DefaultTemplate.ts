import { infoType } from "../types/data.js";
import { StyledTemplate, tex, texUrl } from "./StyledTemplate.js";

export class DefaultTemplate extends StyledTemplate {
    buildPreamble(): string {
        return String.raw`
\documentclass{article}
\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\input{glyphtounicode}
\pdfgentounicode=1 % reliable text extraction for ATS
\usepackage[margin=0.4in,top=0.3in]{geometry} % reduced margins
\usepackage{enumitem}
\usepackage{hyperref}
\usepackage{titlesec}
\usepackage[scaled]{helvet} % Helvetica font
\renewcommand{\familydefault}{\sfdefault}
\usepackage{xcolor}
\definecolor{accent}{HTML}{000000} % used by the shared skill and portfolio labels
\pagestyle{empty}
\hypersetup{pdfstartview={}}

% Compact lists with 2em indent
\setlist[itemize]{leftmargin=2em, nosep}

\def\Vhrulefill{\leavevmode\leaders\hrule height 1ex depth \dimexpr0.4pt-0.7ex\hfill\kern0pt}

\titlespacing*{\subsection}{0pt}{1em}{0.5em}

% Custom section title with horizontal line
\newcommand{\sectionline}[1]{%
  \vspace{3ex} % more space above section
  \noindent
  \raisebox{0.4ex}{\textbf{\large #1}}%
  \hspace{0.5em}%
  \color{gray}\Vhrulefill
  \color{black}%
  \vspace{0ex}

}

\begin{document}
`;
    }

    buildInfoSnippet(info: infoType): string {
        const phones = [info.number1, info.number2]
            .filter(Boolean)
            .map(n => this.formatPhoneNumberForLatex(n!))
            .join(' | ');
        const email = info.email ? String.raw`\href{mailto:${texUrl(info.email)}}{${tex(info.email)}}` : '';
        const lines = [this.addressLine(info), phones, email].filter(Boolean).join(' \\\\\n    ');
        return String.raw`
\begin{center}
    {\LARGE \textbf{${tex(info.firstname)} ${tex(info.lastname)}}} \\[6pt]
    {\Large{${tex(info.jobTitle)}}}\\
    ${lines} \\[6pt]
    \rule{\textwidth}{0.4pt} % horizontal separation line
\end{center}
`;
    }

    // This design uses \subsection* for entries instead of \entry
    protected override entry(title: string, organisation: string, dates: string): string {
        return `\\subsection*{\\textbf{${title}} -- \\textit{${organisation}} \\hfill ${dates}}\n`;
    }

    // Keeps the education block on one page
    override educationWrapper() {
        return {
            start: '\n\\begin{samepage}\n\\sectionline{Education}\\nopagebreak\n',
            end: '\\end{samepage}\n',
        };
    }
}