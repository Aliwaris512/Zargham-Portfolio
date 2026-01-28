"use client";

import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";

const activities = [
    {
        title: "Vice-President of University's Club",
        role: "Leadership",
        period: "2022 - 2024",
        description: "Led the university club operations, organized events, and managed a team of students to foster a vibrant campus community.",
        icon: <Award className="w-8 h-8 text-accent" />
    },
    {
        title: "Marketing & Fundraising",
        role: "Shaukat Khanum Cancer Memorial Hospital",
        period: "2024",
        description: "Participated in fundraising campaigns for the trust hospital, engaging with donors and organizing awareness drives.",
        icon: <Award className="w-8 h-8 text-accent" />
    },
    {
        title: "Search Engine Optimization (SEO)",
        role: "Course",
        period: "Completed",
        description: "Understanding and implementing on-page SEO techniques including keyword research, meta tags, and content optimization.",
        icon: <BookOpen className="w-8 h-8 text-accent" />
    }
];

export default function Activities() {
    return (
        <section id="activities" className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Activities & Courses</h2>
                    <div className="h-1 w-20 bg-accent rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {activities.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-foreground/5 p-8 rounded-2xl border border-foreground/10 hover:border-accent/50 transition-all hover:shadow-lg hover:-translate-y-1"
                        >
                            <div className="mb-6 bg-background rounded-full p-4 w-fit border border-accent/20">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <p className="text-accent text-sm font-medium mb-4">{item.role} • {item.period}</p>
                            <p className="text-foreground/70 leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
