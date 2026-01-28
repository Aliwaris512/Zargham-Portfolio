"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        role: "Relationship Executive",
        company: "United Bank Limited",
        location: "Lahore",
        period: "Present",
        description: [
            "Developed and maintained long-term relationships with key clients, enhancing customer loyalty and retention.",
            "Identified and analyzed client financial profiles to recommend personalized banking solutions and services.",
            "Facilitated cross-selling of bank products by understanding client portfolios and suggesting complementary services.",
            "Coordinated with internal departments to ensure timely and accurate delivery of banking products to clients."
        ]
    },
    {
        role: "Sales Manager Executive",
        company: "Xfinity Call Center",
        location: "Lahore",
        period: "2023 - 2024",
        description: [
            "Developed and implemented strategic sales plans to achieve company targets and increase revenue.",
            "Built and maintained strong relationships with clients to ensure repeat business and customer satisfaction.",
            "Coordinated with the marketing department to create promotional materials and campaigns to boost sales."
        ]
    },
    {
        role: "Amazon Account Handler",
        company: "Amazon Wholesaler",
        location: "Lahore",
        period: "2022 - 2023",
        description: [
            "Managed and optimized multiple Amazon seller accounts to maximize sales and profitability.",
            "Handled product listings by creating compelling descriptions, titles, and English keywords to improve search rankings.",
            "Monitored account health metrics and implemented corrective actions to prevent policy violations and suspensions."
        ]
    },
    {
        role: "Business Developer",
        company: "Byte Sailors Internship",
        location: "Lahore",
        period: "Nov 2022 - Jul 2023",
        description: [
            "Identified and pursued new business opportunities to expand the client base and drive revenue growth.",
            "Built and maintained strong client relationships to ensure customer satisfaction and repeat business."
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-20 bg-background/50">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Employment History</h2>
                    <div className="h-1 w-20 bg-accent rounded-full mx-auto"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative pl-8 border-l-2 border-accent/20 hover:border-accent transition-colors duration-300"
                        >
                            <span className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-accent" />

                            <div className="mb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                <h3 className="text-2xl font-bold">{exp.role}</h3>
                                <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full w-fit mt-2 sm:mt-0">
                                    {exp.period}
                                </span>
                            </div>

                            <div className="mb-4 text-foreground/70 font-medium">
                                {exp.company}, {exp.location}
                            </div>

                            <ul className="list-disc list-outside ml-4 space-y-2 text-foreground/80">
                                {exp.description.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
