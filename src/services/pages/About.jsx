import React from 'react';

const About = () => {
    return (
        <div className="bg-cream-50 min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-luxury-black">
                    <div className="absolute inset-0 bg-[url('/pattern-luxury.svg')] opacity-5"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-transparent to-luxury-black opacity-80"></div>
                </div>

                <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto space-y-6 animate-fade-in">
                    <span className="text-gold-500 uppercase tracking-[0.2em] text-sm font-semibold">Notre Histoire</span>
                    <h1 className="font-serif text-5xl md:text-7xl font-bold">L'Excellence Artisanale</h1>
                    <p className="text-xl text-gray-300 font-light leading-relaxed">
                        Depuis 1985, nous façonnons des bijoux d'exception qui allient tradition tunisienne et design contemporain.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6 animate-slide-up">
                        <h2 className="text-4xl font-serif font-bold text-luxury-black">Une Passion Héritée</h2>
                        <div className="w-20 h-1 bg-gold-600"></div>
                        <p className="text-gray-600 leading-loose">
                            Au cœur de notre atelier, chaque pièce raconte une histoire. Nos artisans joailliers perpétuent un savoir-faire ancestral, travaillant les métaux précieux et les gemmes les plus rares avec une précision chirurgicale.
                        </p>
                        <p className="text-gray-600 leading-loose">
                            Nous ne créons pas seulement des bijoux, nous créons des héritages. Chaque bague, collier ou bracelet est conçu pour traverser le temps et devenir le témoin de vos moments les plus précieux.
                        </p>
                    </div>
                    <div className="relative h-[500px] bg-gray-200 rounded-xl overflow-hidden shadow-2xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="absolute inset-0 bg-gray-300 flex items-center justify-center text-gray-500">
                            <img
                                src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2069&auto=format&fit=crop"
                                alt="Atelier de joaillerie"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center space-y-4 p-8 hover:transform hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto text-gold-600 mb-6">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold font-serif text-luxury-black">Qualité Exceptionnelle</h3>
                            <p className="text-gray-500">Or 18 carats et pierres certifiées pour une brillance éternelle.</p>
                        </div>
                        <div className="text-center space-y-4 p-8 hover:transform hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto text-gold-600 mb-6">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold font-serif text-luxury-black">Savoir-faire Unique</h3>
                            <p className="text-gray-500">Des centaines d'heures de travail manuel pour chaque collection.</p>
                        </div>
                        <div className="text-center space-y-4 p-8 hover:transform hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto text-gold-600 mb-6">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold font-serif text-luxury-black">Éthique & Durable</h3>
                            <p className="text-gray-500">Un approvisionnement responsable et respectueux de l'environnement.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
