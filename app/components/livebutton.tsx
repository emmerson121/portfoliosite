import { div } from "framer-motion/client"

const links = [
    {id: "jobsphere", href: "https://jobsphere-rosy-gamma.vercel.app/"},
    {id: "reverb", href: "https://www.reverbpointhub.com"},
    {id: "ticketpal", href: "https://ticketpal-ogax.onrender.com"},
    {id: "adane", href: "https://adiele.vercel.app"},
    {id: "tutorial", href: "https://mayweb.vercel.app/"},
    {id: "meridian", href: "https://library-management-system-theta-nine-14.vercel.app/"},
    {id: "spirit-media", href: "https://thespiritmedia.com.ng"},

]

export const LiveButton = () => {
    return(
        <>
        {links.map((l, id) => (
            <button key={id}>
                {}
            </button>
        ))}
        </>
    )
}