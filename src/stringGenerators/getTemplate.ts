import { DefaultTemplate } from "./default/DefaultTemplate.js";

const templates= {
    default: new DefaultTemplate(),
};

type templateIdentifierType= keyof typeof templates;

export const getTemplate= (identifier: templateIdentifierType)=> {
    return templates[identifier];
};