import { certificatePages } from "./certificates";
import { projects } from "./projects";

/** What a line's color stands for. */
export type TimelineKind = "school" | "work" | "project" | "award";

export interface TimelineEntry {
    title: string,
    /**
     * "July 2023", "January to May 2024", "December 2023 to June 2024",
     * "December 2025 to present", or years alone: "2019", "2017 to 2020".
     * Anything else stops the build. See src/lib/timeline.ts.
     */
    when: string,
    kind: TimelineKind,
    /** What it is in a word, since color alone isn't enough to tell. */
    label: string,
    /** Where its label leads: its own page, or its place on the home page. */
    href: string,
}

/** A project with a page: its name and dates come from projects.ts. */
const project = (
    id: string,
    kind: TimelineKind = "project",
    label = "Project",
): TimelineEntry => {
    const found = projects.find((one) => one.id === id);
    if (!found) throw new Error(`The timeline has no project "${id}" to show.`);
    return { title: found.name, when: found.when, kind, label, href: `/works/${id}` };
};

/** The page at /certs/<field>, or the home page's section for one without. */
const scan = (field?: string) => {
    if (!field) return "#certificates";
    if (!certificatePages.some((page) => page.field === field))
        throw new Error(`The timeline has no certificate page "${field}" to link to.`);
    return `/certs/${field}`;
};

const certificate = (title: string, when: string, field?: string): TimelineEntry =>
    ({ title, when, kind: "award", label: "Certificate", href: scan(field) });

const award = (title: string, when: string, field: string): TimelineEntry =>
    ({ title, when, kind: "award", label: "Award", href: scan(field) });

/**
 * Everything on the home page's timeline. It's sorted by date, so the order here
 * doesn't matter. Certificates and awards have the dates printed on them, and
 * donut counting is left out because its date isn't known.
 */
export const timeline: TimelineEntry[] = [
    { title: "STI College Lipa", when: "2017 to 2020", kind: "school", label: "School", href: "#experience" },
    { title: "University of St. La Salle", when: "2021 to present", kind: "school", label: "School", href: "#experience" },

    // The hyphens in these two don't break.
    { title: "Freelance Full‑Stack Developer", when: "July 2023 to August 2025", kind: "work", label: "Work", href: "#experience" },
    { title: "Full‑Stack Developer, WrkPod Inc.", when: "December 2025 to present", kind: "work", label: "Work", href: "#experience" },
    project("legality", "work", "Startup"),
    project("pahapos", "work", "Startup"),

    { title: "VR Campus Explorer", when: "2019", kind: "project", label: "School project", href: "#vr-campus-explorer" },
    project("covid-tracker"),
    project("calculator"),
    project("bs-visualizer"),
    project("kabsahi-cart"),
    project("ptd"),
    project("go-explore"),
    project("sent"),
    project("cliemb"),
    project("lr-visualizer"),
    project("ml-from-scratch"),
    project("digits-classification"),
    project("asl-recognition"),
    project("sentiment-analysis"),
    project("autoencoders"),
    project("scandish"),
    project("stock-forecasting"),
    project("lasearch", "project", "Thesis"),
    project("wolab"),
    project("kleener"),

    award("1st Runner-Up, Code Fest", "February 2020", "code-fest"),
    award("3rd Prize, “The Matrix” Coding Game", "April 2020", "the-matrix"),
    award("Best Thesis, LaSearch AI", "April 2026", "best-thesis"),

    certificate("Machine Learning Specialization", "March to June 2024", "ml"),
    certificate("Linear Algebra for Machine Learning and Data Science", "August 2024", "math-ml-ds"),
    certificate("NLP with Classification and Vector Spaces", "September 2024", "nlp"),
    certificate("Generative AI Fundamentals", "2025"),
    certificate("Neo4j Fundamentals", "September 2025", "neo4j-fundamentals"),
    certificate("Introduction to Neo4j Graph Data Science", "September 2025", "neo4j-graph-data-science"),
];
