import { BannerTemplate } from "./BannerTemplate.js";
import { DefaultTemplate } from "./DefaultTemplate.js";
import { EditorialTemplate } from "./EditorialTemplate.js";
import { MarginTemplate } from "./MarginTemplate.js";
import { MonoTemplate } from "./MonoTemplate.js";
import { PetrolTemplate } from "./Petroltemplate.js";
import { TimelineTemplate } from "./TimelineTemplate.js";

const templates= {
    default: new DefaultTemplate(),
    petrol: new PetrolTemplate(),
    banner: new BannerTemplate(),
    editorial: new EditorialTemplate(),
    margin: new MarginTemplate(),
    mono: new MonoTemplate(),
    timeline: new TimelineTemplate(),
};

export type templateIdentifierType= keyof typeof templates;

export const getTemplate= (identifier: templateIdentifierType)=> {
    return templates[identifier];
};