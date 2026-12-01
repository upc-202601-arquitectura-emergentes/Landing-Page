export const AboutCard = ({ image, titulo }) => {
    return (
        <figure className="flex flex-col gap-2 items-center text-center">
            <img className="w-full rounded-xl border border-slate-300" src={image} alt={titulo} loading="lazy" />
            <figcaption className="text-sm text-slate-600">{titulo}</figcaption>
        </figure>
    )
}
