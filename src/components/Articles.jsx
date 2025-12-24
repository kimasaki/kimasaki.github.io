import React from 'react';
import { motion } from 'framer-motion';

const ArticleItem = ({ date, title, tags, link }) => (
    <a href={link} className="block group border-b border-black py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <span className="font-mono text-xs text-[#888] mb-1 block">{date}</span>
                <h3 className="text-xl md:text-3xl font-bold group-hover:text-[#555] transition-colors">
                    {title}
                </h3>
            </div>
            <div className="flex gap-2">
                {tags.map(tag => (
                    <span key={tag} className="text-xs uppercase px-2 py-1 border border-[#eee] bg-white">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    </a>
);

const Articles = () => {
    return (
        <section id="articles" className="section-padding">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-4">
                        <h2>Writing</h2>
                        <p className="text-[#555] mt-4">
                            Thoughts on engineering, community building, and personal growth.
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <ArticleItem
                            date="DEC 2025"
                            title="Refactoring My Digital Presence"
                            tags={["Design", "React"]}
                            link="#"
                        />
                        <ArticleItem
                            date="NOV 2025"
                            title="Leadership Lessons from Stanford"
                            tags={["Growth", "Management"]}
                            link="https://docs.google.com/presentation/d/1gXCUOwxVtsRITDzByiQ0Mc5ARr6hchuREuXTNGx-618"
                        />
                        <ArticleItem
                            date="MAR 2014"
                            title="Hello World (The Beginning)"
                            tags={["Legacy", "Jekyll"]}
                            link="#"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Articles;
