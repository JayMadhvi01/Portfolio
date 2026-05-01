/**
 * copyright 2025 JayMadhvi
 * license Apache 2.0
 */

const aboutItems = [
    {
        label: 'Project done',
        number: 5
    },
    {
        label: 'Years of experience',
        number: 1
    }
];

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <div className="bg-zinc-800/50 p-7 rounded-2xl md:p-12 ">
                    <p className="text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[60ch]">
                    Hi there! I'm Jay, a web developer driven by creativity and precision. I specialize in designing dynamic, user-friendly websites that blend aesthetics with performance to bring your ideas to life in the digital space.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 md:gap-7">
                        {
                            aboutItems.map(({ label, number }, key) => (
                                <div key={key}>
                                    <div className="flex items-center md:mb-2">
                                        <span className="text-2xl font-semiboldbold md:text-4xl">{number}</span>
                                        <span className="text-fuchsia-400 font-semibold md:text-3xl">+</span>
                                    </div>
                                    <p className="text-sm text-zinc-400">{label}</p>
                                </div>
                            ))
                        }
                        <img src="/images/logo.png" alt="Logo" width={100} height={30} className="ml-auto md:w-[120px] md:h-[120px]" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
