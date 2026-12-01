import emailIcon from '../../assets/icon-email.svg';

const CORREO = 'pocketguardians@gmail.com';

export const Contact = () => {
    return (
        <section id="contact" className="bg-white py-20">
            <div className="container-section grid grid-cols-1 md:grid-cols-2 gap-10 font-poppins">
                <div className="flex flex-col gap-5">
                    <h2 className="font-lora text-4xl md:text-5xl text-black font-medium">Contáctanos</h2>
                    <p className="text-lg leading-relaxed">¿Probaste la demo? Cuéntanos qué te pareció y si la usarías cada semana.</p>
                    <a className="flex items-center gap-4 underline" href={`mailto:${CORREO}?subject=Comentario%20sobre%20PocketGuardians`}>
                        <img className="w-8 h-8" src={emailIcon} alt="" />{CORREO}
                    </a>
                </div>
                <div className="relative w-full aspect-video">
                    <iframe
                        className="rounded-md absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/oqUSiRLa8lI"
                        title="Presentación del producto"
                        style={{ border: '0' }}
                        allowFullScreen
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    )
}
