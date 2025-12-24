import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-32 border-t border-black">
            <div className="container text-center">
                <h2 className="!border-none !mb-4">Kenji Imasaki</h2>
                <a href="mailto:kenji@imasaki.net" className="text-3xl md:text-5xl font-bold hover:underline decoration-2 underline-offset-8">
                    kenji@imasaki.net
                </a>

                <div className="flex justify-center gap-8 mt-12 mb-24">
                    <a href="https://www.linkedin.com/in/kenjii/" className="uppercase font-bold tracking-widest text-sm hover:line-through decoration-2">LinkedIn</a>
                    <a href="https://github.com/kimasaki" className="uppercase font-bold tracking-widest text-sm hover:line-through decoration-2">GitHub</a>
                </div>

                <div className="text-xs font-mono text-[#888] flex justify-between uppercase border-t border-[#eee] pt-4">
                    <span>Seattle, WA</span>
                    <span>© 2025</span>
                </div>
            </div>
        </section>
    );
};

export default Contact;
