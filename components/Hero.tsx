import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen w-full">
            <Image
                src="/images/icon.png"
                alt="Hero background"
                fill
                priority
                className="object-cover"
            />



            {/* Content */}
            <div className="relative z-10 flex items-center justify-center h-full px-6 text-center">

                

                <div className="max-w-4xl">
                    <h3 className="text-[50px] leading-[72px] font-extrabold text-white">
                        Intelligent Systems for Commerce, <br />
                        Enterprise and Growth
                    </h3>

                    <p className="mt-6 text-[20px] leading-[28px] text-gray-300">
                        Modular, API-first platforms built for performance,
                        automation, and scale.
                    </p>
                </div>
            </div>
        </section>
    )
}