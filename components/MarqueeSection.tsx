"use client";

const services = [
    "AI Whisperer",
    "Code Ninja",
    "Data Magician",
    "Bug Hunter",
    "Coffee Consumer",
    "Problem Solver",
];

export default function MarqueeSection() {
    return (
        <div className="services-row text-center">
            <div className="services-row-wrapper">
                <div className="services-row-content">
                    {services.map((service, index) => (
                        <span key={index} className="services-row-item">
                            {service}
                        </span>
                    ))}
                    {/* Duplicate for seamless loop */}
                    {services.map((service, index) => (
                        <span key={`dup-${index}`} className="services-row-item">
                            {service}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
