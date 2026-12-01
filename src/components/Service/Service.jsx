import { ServiceIcon } from "./ServiceIcon"

import MapIcon from "../../assets/map-icon.svg"
import MegaphoneIcon from "../../assets/megaphone-icon.svg"
import ShieldIcon from "../../assets/shield-icon.svg"
import RadarIcon from "../../assets/radar-icon.svg"

const servicios = [
    { icon: MegaphoneIcon, nombre: "Reportar", texto: "Eliges el tipo de incidente y envías." },
    { icon: MapIcon, nombre: "Mapa de riesgo", texto: "Los reportes aprobados muestran dónde hay riesgo." },
    { icon: ShieldIcon, nombre: "SOS", texto: "Avisa a tus contactos de confianza con tu ubicación." },
    { icon: RadarIcon, nombre: "Asistente", texto: "Pregunta por una zona y responde con los reportes." },
];

export const Service = () => {
    return (
        <section id="service" className="bg-secondary-light py-20">
            <div className="container-section flex flex-col gap-12 text-center">
                <h2 className="font-lora text-black text-3xl md:text-5xl">
                    Herramientas para un trayecto <span className="text-dark-blue font-semibold">más seguro</span>
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-poppins">
                    {servicios.map((s) => (
                        <div key={s.nombre} className="flex flex-col items-center gap-3">
                            <ServiceIcon icon={s.icon} />
                            <h3 className="font-semibold text-lg">{s.nombre}</h3>
                            <p className="text-slate-600 text-sm">{s.texto}</p>
                        </div>
                    ))}
                </div>
                <p className="font-poppins text-sm text-slate-600">
                    PocketGuardians no es un canal oficial de denuncia ni reemplaza a la policía. En una emergencia llama al 105.
                </p>
            </div>
        </section>
    )
}
