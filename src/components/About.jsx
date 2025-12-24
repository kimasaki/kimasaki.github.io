import React from 'react';

const About = () => {
    return (
        <section id="about" className="section-padding bg-[#111] text-white">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-white border-white mb-8">The Narrative</h2>
                        <div className="text-xl font-light leading-relaxed opacity-90 space-y-8">
                            <p>
                                I am a Test Engineer at Google and a passionate community builder. My journey began in Kumamoto, Japan, drifting across the Pacific to Seattle, where I now build bridges between technology and people.
                            </p>
                            <p>
                                My work is defined by a dual commitment: technical excellence in software quality, and the democratization of education. I believe in code that works perfectly, and in communities that support everyone.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 content-center">
                        <div className="border border-[#333] p-8">
                            <h3 className="text-white mb-2">Roots</h3>
                            <p className="text-[#888]">Kumamoto → Seattle</p>
                        </div>
                        <div className="border border-[#333] p-8">
                            <h3 className="text-white mb-2">Focus</h3>
                            <p className="text-[#888]">Quality & Education</p>
                        </div>
                        <div className="border border-[#333] p-8 sm:col-span-2">
                            <h3 className="text-white mb-2">Expertise</h3>
                            <p className="text-[#888]">Test Engineering • Community Leadership • Curriculum Design</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
