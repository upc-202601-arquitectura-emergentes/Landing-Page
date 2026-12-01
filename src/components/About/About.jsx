import { images } from '../../data/about-images';
import { AboutCard } from './AboutCard';

export const About = () => {
    return (
        <section id="about_us" className="py-20">
            <div className="container-section flex flex-col gap-10 font-poppins">
                <div className="text-center flex flex-col gap-4">
                    <h2 className="text-slate-900 sm:text-5xl text-3xl font-bold font-lora">La app Android</h2>
                    <p className="sm:text-xl text-base leading-8 max-w-3xl mx-auto">
                        PocketGuardians es un proyecto de SecureNest para quienes se mueven a diario por Lima.
                        Estas son capturas reales de la aplicación con datos de ejemplo.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image) => <AboutCard key={image.titulo} {...image} />)}
                </div>
            </div>
        </section>
    )
}
