import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ExperienceItem = ({ year, title, role, description, link }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="border-t border-[#e5e5e5] py-8 group hover:bg-[#f9f9f9] transition-colors"
    >
        <a href={link} target="_blank" rel="noopener noreferrer" className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
            <div className="md:col-span-2 font-mono text-sm text-[#888]">{year}</div>
            <div className="md:col-span-4">
                <h3 className="text-2xl font-bold uppercase">{title}</h3>
                <span className="text-sm tracking-wider text-[#555]">{role}</span>
            </div>
            <div className="md:col-span-5 text-[#444] leading-relaxed">
                {description}
            </div>
            <div className="md:col-span-1 flex justify-end">
                <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
        </a>
    </motion.div>
);

const Experience = () => {
    const experiences = [
        {
            year: "PRESENT",
            title: "Google",
            role: "Test Engineer",
            description: "Driving Chrome testing strategies and assuring the highest quality of software delivery for one of the world's most used browsers.",
            link: "https://google.com"
        },
        {
            year: "FOUNDER",
            title: "SIJP",
            role: "Seattle IT Japanese Professionals",
            description: "Founded and lead a non-profit organization connecting IT professionals in Seattle. Empowering the community through mentorship and networking.",
            link: "http://sijp.org"
        },
        {
            year: "LEADER",
            title: "CS in English",
            role: "Educational Program",
            description: "Spearheading a bilingual computer science curriculum for children, bridging the gap between language learning and technical skills.",
            link: "https://kidscodeclub.jp/tag/cs-in-english"
        },
        {
            year: "GRADUATE",
            title: "Stanford LEAD",
            role: "Corporate Innovation",
            description: "Completed the extensive Corporate Innovation Certificate program, focusing on leadership, purposeful decision making, and strategy.",
            link: "https://docs.google.com/presentation/d/1gXCUOwxVtsRITDzByiQ0Mc5ARr6hchuREuXTNGx-618"
        }
    ];

    return (
        <section id="experience" className="section-padding">
            <div className="container">
                <h2 className="mb-16">Selected Works</h2>
                <div className="flex flex-col">
                    {experiences.map((exp, index) => (
                        <ExperienceItem key={index} {...exp} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
