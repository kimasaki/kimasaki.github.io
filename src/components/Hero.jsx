import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center pt-[100px] relative overflow-hidden bg-white">
            <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* Typography / Content - Spans 7 cols */}
                <div className="lg:col-span-7 z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="block text-sm font-bold tracking-[0.2em] mb-4 text-[#555]">
                            TEST ENGINEER & EDUCATOR
                        </span>

                        <h1 className="leading-[0.85] tracking-tighter mb-8">
                            BUILDING <br />
                            QUALITY <br />
                            <span className="text-[#999]">COMMUNITY.</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-[#333] max-w-lg mb-12 font-light leading-relaxed">
                            I'm <strong>Kenji Imasaki</strong>. Bridging the gap between code and people through Google, SIJP, and CS in English.
                        </p>

                        <div className="flex flex-wrap gap-6">
                            <a href="#experience" className="btn btn-primary">
                                Explore Work
                            </a>
                            <a href="#contact" className="btn btn-outline">
                                Get in Touch
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Image - Spans 5 cols */}
                <div className="lg:col-span-5 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10"
                    >
                        <div className="aspect-[3/4] overflow-hidden bg-[#f0f0f0]">
                            <img
                                src="/images/face.jpg"
                                alt="Kenji Imasaki"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-black z-[-1]"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
