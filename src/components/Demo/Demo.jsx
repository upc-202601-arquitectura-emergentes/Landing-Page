// Demo web del MVP: reportar eligiendo el tipo, mapa de riesgo y SOS.
// No usa servidor: los datos son de ejemplo y se guardan solo en el navegador del visitante.
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Demo.css';

const TIPOS = [
    { id: 'ROBBERY', nombre: 'Robo', icono: '👜' },
    { id: 'HARASSMENT', nombre: 'Acoso', icono: '✋' },
    { id: 'ACCIDENT', nombre: 'Accidente', icono: '🚗' },
    { id: 'DARK_AREA', nombre: 'Falta de iluminación', icono: '💡' },
    { id: 'OTHER', nombre: 'Otro', icono: '📄' },
];

const CENTRO = [-12.0470, -77.0435];

const zona = (lugar, lat, lng, ...tipos) => tipos.map((tipo) => ({ tipo, lugar, lat, lng, ejemplo: true }));
const SEMILLA = [
    ...zona('Plaza Dos de Mayo', -12.0495, -77.0445, 'ROBBERY', 'ROBBERY', 'ROBBERY', 'ROBBERY'),
    ...zona('Av. Abancay', -12.0450, -77.0412, 'HARASSMENT', 'HARASSMENT', 'HARASSMENT'),
    ...zona('Jr. Cusco', -12.0478, -77.0405, 'DARK_AREA', 'DARK_AREA'),
    ...zona('Av. Garcilaso de la Vega', -12.0430, -77.0440, 'ACCIDENT'),
    ...zona('Av. Colonial', -12.0492, -77.0462, 'ROBBERY'),
    ...zona('Av. Argentina', -12.0462, -77.0472, 'DARK_AREA'),
];

const CLAVE_REPORTES = 'pg-demo-reportes';
const CLAVE_CONTACTO = 'pg-demo-contacto';

const leer = (clave, porDefecto) => {
    try {
        const v = localStorage.getItem(clave);
        return v ? JSON.parse(v) : porDefecto;
    } catch {
        return porDefecto;
    }
};
const guardar = (clave, valor) => {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
        // navegación privada: la demo sigue funcionando sin guardar
    }
};

const nombreTipo = (id) => TIPOS.find((t) => t.id === id)?.nombre ?? 'Otro';

// Un punto con más incidencias se pinta más fuerte (umbrales propios de la demo).
const color = (n) => (n >= 4 ? '#c62828' : n >= 2 ? '#ef6c00' : '#f9a825');

const ubicar = () =>
    new Promise((resolve) => {
        if (!navigator.geolocation) return resolve(null);
        navigator.geolocation.getCurrentPosition(
            (p) => resolve([p.coords.latitude, p.coords.longitude]),
            () => resolve(null),
            { enableHighAccuracy: true, timeout: 8000 },
        );
    });

export const Demo = () => {
    const contenedor = useRef(null);
    const mapa = useRef(null);
    const capa = useRef(null);
    const inicio = useRef(0);
    const [propios, setPropios] = useState(() => leer(CLAVE_REPORTES, []));
    const [eligiendo, setEligiendo] = useState(false);
    const [aviso, setAviso] = useState('');
    const [contacto, setContacto] = useState(() => leer(CLAVE_CONTACTO, ''));
    const [sos, setSos] = useState(null);

    useEffect(() => {
        const m = L.map(contenedor.current, { scrollWheelZoom: false }).setView(CENTRO, 16);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; colaboradores de OpenStreetMap',
        }).addTo(m);
        capa.current = L.layerGroup().addTo(m);
        mapa.current = m;
        return () => m.remove();
    }, []);

    useEffect(() => {
        guardar(CLAVE_REPORTES, propios);
        if (!capa.current) return;
        capa.current.clearLayers();
        const zonas = new Map();
        [...SEMILLA, ...propios].forEach((r) => {
            const clave = `${r.lat.toFixed(4)},${r.lng.toFixed(4)}`;
            zonas.set(clave, [...(zonas.get(clave) ?? []), r]);
        });
        zonas.forEach((reportes) => {
            const { lat, lng, lugar } = reportes[0];
            const n = reportes.length;
            const tipos = [...new Set(reportes.map((r) => nombreTipo(r.tipo)))].join(', ');
            L.circleMarker([lat, lng], { radius: 10 + Math.min(n, 6) * 3, color: color(n), fillColor: color(n), fillOpacity: 0.55, weight: 2 })
                .bindPopup(`<b>${lugar}</b><br>${n} reporte(s): ${tipos}`)
                .addTo(capa.current);
        });
    }, [propios]);

    useEffect(() => guardar(CLAVE_CONTACTO, contacto), [contacto]);

    const irAMiUbicacion = async () => {
        const p = await ubicar();
        if (p) {
            mapa.current.setView(p, 17);
            setAviso('Mapa centrado en tu ubicación.');
        } else {
            setAviso('No pude obtener tu ubicación. Mueve el mapa hasta el lugar del incidente.');
        }
    };

    const abrirTipos = () => {
        inicio.current = Date.now();
        setAviso('');
        setEligiendo(true);
    };

    const reportar = (tipo) => {
        const c = mapa.current.getCenter();
        setPropios((lista) => [...lista, { tipo, lugar: 'Tu reporte', lat: c.lat, lng: c.lng }]);
        setEligiendo(false);
        const segundos = ((Date.now() - inicio.current) / 1000).toFixed(1);
        setAviso(`✅ Reporte de ${nombreTipo(tipo).toLowerCase()} enviado en 2 toques (${segundos} s). Ya está en el mapa.`);
    };

    const pedirAyuda = async () => {
        setSos({ cargando: true });
        const p = await ubicar();
        const texto = p
            ? `SOS PocketGuardians: necesito ayuda. Mi ubicacion: https://maps.google.com/?q=${p[0].toFixed(6)},${p[1].toFixed(6)}`
            : 'SOS PocketGuardians: necesito ayuda. No pude obtener mi ubicacion, llamame.';
        setSos({ texto, conUbicacion: Boolean(p) });
    };

    const numero = contacto.replace(/[^\d+]/g, '');

    return (
        <section id="demo" className="demo font-poppins">
            <div className="container-section">
                <h2 className="font-lora text-4xl md:text-5xl text-black text-center">Prueba el MVP</h2>
                <p className="demo-nota">
                    Demo web con <b>datos de ejemplo</b>. Funciona en tu navegador: no hay servidor y lo que reportes solo lo ves tú.
                </p>

                <div className="demo-mapa">
                    <div ref={contenedor} className="demo-lienzo" />
                    <div className="demo-mira" aria-hidden="true">📍</div>
                </div>
                <p className="demo-leyenda">
                    <span style={{ background: '#f9a825' }} />1 reporte
                    <span style={{ background: '#ef6c00' }} />2 a 3
                    <span style={{ background: '#c62828' }} />4 o más
                </p>

                <div className="demo-acciones">
                    <button type="button" className="demo-btn" onClick={irAMiUbicacion}>Usar mi ubicación</button>
                    <button type="button" className="demo-btn principal" onClick={abrirTipos}>Reportar</button>
                    <button type="button" className="demo-btn sos" onClick={pedirAyuda}>SOS</button>
                </div>

                {eligiendo && (
                    <div className="demo-panel">
                        <p><b>¿Qué sucede?</b> El reporte se ubica en el pin del centro del mapa.</p>
                        <div className="demo-tipos">
                            {TIPOS.map((t) => (
                                <button type="button" key={t.id} onClick={() => reportar(t.id)}>
                                    <span aria-hidden="true">{t.icono}</span>{t.nombre}
                                </button>
                            ))}
                        </div>
                        <button type="button" className="demo-enlace" onClick={() => setEligiendo(false)}>Cancelar</button>
                    </div>
                )}

                <p className="demo-aviso" role="status">{aviso}</p>

                {sos && (
                    <div className="demo-panel demo-panel-sos" role="alert">
                        {sos.cargando ? (
                            <p>Obteniendo tu ubicación…</p>
                        ) : (
                            <>
                                <p>
                                    <b>{sos.conUbicacion ? 'Mensaje listo con tu ubicación.' : 'No pude obtener tu ubicación: el mensaje sale sin ella.'}</b>
                                    {' '}Todavía no se envió: elige cómo mandarlo.
                                </p>
                                <p className="demo-texto">{sos.texto}</p>
                                <div className="demo-acciones">
                                    <a className="demo-btn sos" href={`sms:${numero}?&body=${encodeURIComponent(sos.texto)}`}>Enviar por SMS</a>
                                    <a className="demo-btn principal" href={`https://wa.me/${numero.replace('+', '')}?text=${encodeURIComponent(sos.texto)}`} target="_blank" rel="noreferrer">Enviar por WhatsApp</a>
                                </div>
                                <button type="button" className="demo-enlace" onClick={() => setSos(null)}>Cerrar</button>
                            </>
                        )}
                    </div>
                )}

                <label className="demo-contacto">
                    Tu contacto de confianza (opcional, se guarda solo en tu navegador)
                    <input type="tel" inputMode="tel" placeholder="+51 999 999 999" value={contacto} onChange={(e) => setContacto(e.target.value)} />
                </label>
                <button type="button" className="demo-enlace" onClick={() => { setPropios([]); setAviso('Datos de ejemplo restablecidos.'); }}>
                    Borrar mis reportes de la demo
                </button>
            </div>
        </section>
    );
};
