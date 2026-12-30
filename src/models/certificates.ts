import type { StaticImageData } from "next/image";
import TheMatrix from "@/assets/certificates/cert-1.jpg";
import CodeFest from "@/assets/certificates/cert-2.png";
import SupervisedLearning from "@/assets/certificates/cert-3.png";
import AdvancedAlgorithms from "@/assets/certificates/cert-4.png";
import UnsupervisedLearning from "@/assets/certificates/cert-5.png";
import MLSpecialization from "@/assets/certificates/cert-6.png";
import LinearAlgebra from "@/assets/certificates/cert-7.png";
import NLPVectorSpaces from "@/assets/certificates/cert-8.png";
import BestThesis from "@/assets/Best_Thesis_Certificate_scan.png";

/** A page at /certs/<field>, showing one or more scanned certificates. */
export interface CertificatePage {
    /** URL slug. */
    field: string,
    title: string,
    lead: string,
    scans: Array<{ src: StaticImageData, title: string, detail: string }>,
}

/**
 * Titles, issuers and dates are the ones printed on the scans. The Experience
 * section (src/components/home/experience.tsx) links to these pages.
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
        field: "others",
        title: "Awards",
        lead: "One for our thesis, and two from coding competitions.",
        scans: [
            { src: BestThesis, title: "Best Thesis, LaSearch AI", detail: "College of Computing Studies, University of St. La Salle, April 2026" },
            { src: CodeFest, title: "1st Runner-Up, Code Fest", detail: "STI Tagisan ng Talino 2020, local level, February 2020" },
            { src: TheMatrix, title: "3rd Prize, “The Matrix” Coding Game", detail: "Programming Philippines, April 2020" },
        ],
    },
];
