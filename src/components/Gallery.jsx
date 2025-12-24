import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
    // Using the images found in the user's directory
    const images = [
        { src: '/images/kumamoto.jpg', caption: 'ROOTS: KUMAMOTO' },
        { src: '/images/google.jpg', caption: 'WORK: GOOGLE HQ' },
        { src: '/images/sijp-computer-class-06-1.jpg', caption: 'COMMUNITY: SIJP CLASS' },
        { src: '/images/face.jpg', caption: 'PORTRAIT' },
    ];

    return (
        <section className="section-padding bg-[#f8f8f8]">
            <div className="container">
                <div className="flex justify-between items-end mb-16 border-b-2 border-black pb-4">
                    <h2 className="!mb-0 !border-none">Visual <br />Journal</h2>
                    <span className="font-mono text-sm tracking-widest">EST. 2024</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative group overflow-hidden ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                        >
                            <img
                                src={img.src}
                                alt={img.caption}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                                style={{ maxHeight: index === 0 ? '600px' : '300px' }}
                            />
                            <div className="absolute bottom-0 left-0 bg-white text-black px-4 py-2 text-xs font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {img.caption}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
