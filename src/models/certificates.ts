import type { StaticImageData } from "next/image";
import TheMatrix from "@/assets/certificates/cert-1.jpg";
import CodeFest from "@/assets/certificates/cert-2.png";
import SupervisedLearning from "@/assets/certificates/cert-3.png";
import AdvancedAlgorithms from "@/assets/certificates/cert-4.png";
import UnsupervisedLearning from "@/assets/certificates/cert-5.png";
import MLSpecialization from "@/assets/certificates/cert-6.png";
import LinearAlgebra from "@/assets/certificates/cert-7.png";
import NLPVectorSpaces from "@/assets/certificates/cert-8.png";
import Neo4jFundamentals from "@/assets/certificates/neo4j-fundamentals.webp";
import Neo4jGraphDataScience from "@/assets/certificates/neo4j-graph-data-science.webp";
import BestThesis from "@/assets/Best_Thesis_Certificate_scan.png";

/** A certificate's page at /certs/<field>. A specialization also shows its courses. */
export interface CertificatePage {
    /** URL slug. */
    field: string,
    title: string,
    lead: string,
    scans: Array<{ src: StaticImageData, title: string, detail: string }>,
    /** The issuer's own page for it, where anyone can check it. */
    verify?: string,
}

/**
 * Titles, issuers and dates are the ones printed on the scans. The home page's
 * list (src/components/home/certificates.tsx) links to these pages, and "Next
 * certificate" follows this order.
 */
export const certificatePages: CertificatePage[] = [
    {
        field: "ml",
        title: "Machine Learning Specialization",
        lead: "All three courses, from linear regression to neural networks and reinforcement learning. By Stanford Online and DeepLearning.AI, on Coursera.",
        scans: [
            { src: MLSpecialization, title: "Machine Learning Specialization", detail: "June 2024" },
            { src: SupervisedLearning, title: "Supervised Machine Learning: Regression and Classification", detail: "Course 1, March 2024" },
            { src: AdvancedAlgorithms, title: "Advanced Learning Algorithms", detail: "Course 2, April 2024" },
            { src: UnsupervisedLearning, title: "Unsupervised Learning, Recommenders, Reinforcement Learning", detail: "Course 3, June 2024" },
        ],
    },
    {
        field: "math-ml-ds",
        title: "Linear Algebra for Machine Learning and Data Science",
        lead: "A course by DeepLearning.AI, on Coursera.",
        scans: [
            { src: LinearAlgebra, title: "Linear Algebra for Machine Learning and Data Science", detail: "August 2024" },
        ],
    },
    {
        field: "nlp",
        title: "Natural Language Processing with Classification and Vector Spaces",
        lead: "A course by DeepLearning.AI, on Coursera.",
        scans: [
            { src: NLPVectorSpaces, title: "Natural Language Processing with Classification and Vector Spaces", detail: "September 2024" },
        ],
    },
    {
        field: "best-thesis",
        title: "Best Thesis, LaSearch AI",
        lead: "For our thesis, “Intelligent Information Assistance Using Large Language Models with Retrieval-Augmented Generation to Enhance Academic Research.”",
        scans: [
            { src: BestThesis, title: "Best Thesis, LaSearch AI", detail: "College of Computing Studies, University of St. La Salle, April 2026" },
        ],
    },
    {
        field: "code-fest",
        title: "1st Runner-Up, Code Fest",
        lead: "At STI Tagisan ng Talino 2020, local level.",
        scans: [
            { src: CodeFest, title: "1st Runner-Up, Code Fest", detail: "STI Academic Center Lipa, February 2020" },
        ],
    },
    {
        field: "the-matrix",
        title: "3rd Prize, “The Matrix” Coding Game",
        lead: "A coding game by Programming Philippines.",
        scans: [
            { src: TheMatrix, title: "3rd Prize, “The Matrix” Coding Game", detail: "April 2020" },
        ],
    },
    {
        field: "neo4j-fundamentals",
        title: "Neo4j Fundamentals",
        lead: "A course by Neo4j GraphAcademy.",
        scans: [
            { src: Neo4jFundamentals, title: "Neo4j Fundamentals", detail: "September 2025" },
        ],
        verify: "https://graphacademy.neo4j.com/c/1f4e7d24-155c-401f-b057-035e3241125b",
    },
    {
        field: "neo4j-graph-data-science",
        title: "Introduction to Neo4j Graph Data Science",
        lead: "A course by Neo4j GraphAcademy.",
        scans: [
            { src: Neo4jGraphDataScience, title: "Introduction to Neo4j Graph Data Science", detail: "September 2025" },
        ],
        verify: "https://graphacademy.neo4j.com/c/b25bc32f-3449-4d11-9b9c-f5d7444b5091",
    },
];
