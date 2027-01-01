import type { StaticImageData } from "next/image";

export interface Picture {
    src: StaticImageData,
    /** What the picture shows, for people who can't see it. */
    alt: string,
    /**
     * For a picture too small to fill the page: the color of the panel it sits
     * on, and the widest it can be shown, in pixels.
     */
    panel?: { color: string, width: number },
}

/** Python code from a project, shown as text. */
export interface Code {
    title: string,
    /** Where the whole file is. */
    href: string,
    source: string,
}

/** A project and its page at /works/<id>. */
export interface Project {
    /** URL slug. Changing it breaks links people have already shared. */
    id: string,
    name: string,
    /** Its name and what it is, for the browser tab and search results. Up to about 45 letters. */
    title: string,
    /** Background and text color of the top of its page. */
    ground: string,
    ink: string,
    /** The sentence under its name; also the page's description for search engines. */
    lead: string,
    when: string,
    kind: string,
    stack: string,
    /** The large opening sentence, then the story in smaller text. */
    first: string,
    story: string,
    /** Where to see it, as a button. Leave it out when it's no longer online. */
    live?: { href: string, label?: string },
    /** Other places to get it, linked beside the button. */
    links?: Array<{ label: string, href: string }>,
    /** A client's words, exactly as written. */
    quote?: { text: string, by: string },
    /** The large picture at the top, or the demo that takes its place. */
    top: Picture | "binary-search",
    /** Phone screens, shown in phone frames. */
    phones?: Picture[],
    /** More screenshots, two to a row. */
    more?: Picture[],
    /** Code worth reading. The first one starts open. */
    code?: Code[],
}
