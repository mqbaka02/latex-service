import { infoType, singleSkillsetType, singleExperienceType, singleEducationType, langType, portfolioItemType, singleReferenceType, singleExtraType } from "../types/data.js";
import { ResumeTemplate } from "./ResumeTemplate.js";


const LATEX_SPECIALS: Record<string, string> = {
    '\\': '\\textbackslash{}', '{': '\\{', '}': '\\}', '$': '\\$', '&': '\\&',
    '#': '\\#', '%': '\\%', '_': '\\_', '^': '\\textasciicircum{}', '~': '\\textasciitilde{}',
};

export const tex = (value?: string): string =>
    (value ?? '').replace(/[\\{}$&#%_^~]/g, c => LATEX_SPECIALS[c]);

/** URL argument of \href: encode what would break LaTeX, escape % and # */
export const texUrl = (url: string): string =>
    url.replace(/[\\{} ]/g, c => encodeURIComponent(c)).replace(/[%#]/g, '\\$&');

/**
 * Shared content logic. Each design provides buildPreamble() (which defines
 * \sectionline and \entry) and buildInfoSnippet().
 */
export abstract class StyledTemplate extends ResumeTemplate {
    private section(title: string) {
        return `\n\\sectionline{${title}}\n`;
    }
    private list(title: string) {
        return { start: `${this.section(title)}\\begin{itemize}\n`, end: `\\end{itemize}\n` };
    }
    protected entry(title: string, organisation: string, dates: string): string {
        return `\\entry{${title}}{${organisation}}{${dates}}\n`;
    }
    protected contactLine(info: infoType): string {
        const phones = [info.number1, info.number2]
            .filter(Boolean)
            .map(n => this.formatPhoneNumberForLatex(n!));
        const email = info.email ? `\\href{mailto:${texUrl(info.email)}}{${tex(info.email)}}` : '';
        return [...phones, email].filter(Boolean).join(' | ');
    }
    protected addressLine(info: infoType): string {
        return tex(`${info.county} ${info.city}, ${info.country} ${info.zipcode}`);
    }

    override buildSummarySnippet(summary: string): string {
        return `\n${tex(summary)}\n`;
    }

    skillsetWrapper() { return this.list('Skills'); }
    singleSkillSetSnippet(s: singleSkillsetType): string {
        return `\\item \\textbf{\\color{accent}${tex(s.skillsetName)}:} ${s.skills.map(tex).join(', ')}\n`;
    }

    experienceWrapper() { return { start: this.section('Experience'), end: '' }; }
    singleExperienceSnippet(exp: singleExperienceType): string {
        const start = this.formatIsoDateToSrting(exp.startDate);
        const end = !exp.isCurrent && exp.endDate ? this.formatIsoDateToSrting(exp.endDate) : 'Current';
        const organisation = [exp.companyName, exp.location.city, exp.location.country].map(tex).join(', ');
        const missions = exp.descriptions.map(d => `  \\item ${tex(d.mission)}\n`).join('');
        return this.entry(tex(exp.positionName), organisation, `${start} -- ${end}`)
            + (missions ? `\\begin{itemize}\n${missions}\\end{itemize}\n` : '');
    }

    educationWrapper() { return { start: this.section('Education'), end: '' }; }
    singleEducationSnippet(e: singleEducationType): string {
        return this.entry(tex(e.degree), `${tex(e.school)}, ${tex(e.location)}`, this.formatIsoDateToSrting(e.date));
    }

    langWrapper() { return this.list('Languages'); }
    singleLangSnippet(l: langType): string {
        return `\\item ${tex(l.lang)} -- ${tex(l.level.charAt(0).toUpperCase() + l.level.slice(1))}\n`;
    }

    portfolioWrapper() { return this.list('Portfolio'); }
    singlePortfolioSnippet(p: portfolioItemType): string {
        const label = p.portfolioType ? `\\textbf{\\color{accent}${tex(p.portfolioType)}:} ` : '';
        return `\\item ${label}\\href{${texUrl(p.portfolioLink)}}{${tex(p.portfolioLink)}}\n`;
    }

    referencesWrapper() { return this.list('References'); }
    singleReferenceSnippet(r: singleReferenceType): string {
        const title = r.referenceTitle ? `, ${tex(r.referenceTitle)}` : '';
        const contact = [
            r.phoneNumber ? this.formatPhoneNumberForLatex(r.phoneNumber) : '',
            r.email ? `\\href{mailto:${texUrl(r.email)}}{${tex(r.email)}}` : '',
        ].filter(Boolean).join(', ');
        return `\\item ${tex(r.companyName)} (${tex(r.referenceName)}${title}) -- ${contact}\n`;
    }

    extraWrapper() { return this.list('Accomplishments'); }
    singleExtraSnippet(x: singleExtraType): string {
        const title = x.title ? `${tex(x.title)} -- ` : '';
        return `\\item ${title}${tex(x.description)}\n`;
    }

    // An empty section would produce an empty itemize, which fails to compile
    override buildSkillsSnippet(l: singleSkillsetType[]) { return l.length ? super.buildSkillsSnippet(l) : ''; }
    override buildExperienceSnippet(l: singleExperienceType[]) { return l.length ? super.buildExperienceSnippet(l) : ''; }
    override buildEducationSnippet(l: singleEducationType[]) { return l.length ? super.buildEducationSnippet(l) : ''; }
    override buildLangSnippet(l: langType[]) { return l.length ? super.buildLangSnippet(l) : ''; }
    override buildPortfolioSnippet(l: portfolioItemType[]) { return l.length ? super.buildPortfolioSnippet(l) : ''; }
    override buildReferencesSnippet(l: singleReferenceType[]) { return l.length ? super.buildReferencesSnippet(l) : ''; }
    override buildExtraSnippets(l: singleExtraType[]) { return l.length ? super.buildExtraSnippets(l) : ''; }
}
