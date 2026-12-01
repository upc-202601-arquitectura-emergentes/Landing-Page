import './Hero.css';

export const Hero = () => {
    return (
        <section id="hero" className="w-full bg-slate-300">
            <div className="py-28 sm:py-[190px] container-section font-poppins">
                <div className="relative z-30 flex flex-col items-center justify-center text-center gap-8">
                    <h1 className="text-white sm:text-6xl text-4xl font-poppins font-semibold tracking-wide drop-shadow">
                        PocketGuardians
                    </h1>
                    <p className="text-slate-100 font-light tracking-wide sm:text-3xl text-xl leading-relaxed drop-shadow max-w-3xl">
                        Reporta lo que pasa, mira dónde hay riesgo y avisa a los tuyos cuando lo necesites.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-5 mt-4 text-xl">
                        <a href="#demo" className="rounded-full bg-white text-dark-blue font-semibold py-4 px-8 uppercase tracking-wide">Probar el MVP</a>
                        <a href="#service" className="rounded-full border border-white text-white font-medium py-4 px-8 uppercase tracking-wide">Qué hace</a>
                    </div>
                </div>
            </div>
        </section>
    )
}
