"use client";

export default function MarqueeSection() {
    return (
        <div className="services-marquee">
            <div className="services-row">
                <span className="services-row-item">Machine Learning</span>
                <span className="services-row-item">Full-Stack Dev</span>
                <span className="services-row-item">Data Engineering</span>
                <span className="services-row-item">Cloud Architecture</span>
                <span className="services-row-item">System Design</span>
                <span className="services-row-item">MLOps Pipeline</span>
            </div>
            <div className="services-row" aria-hidden="true">
                <span className="services-row-item">Machine Learning</span>
                <span className="services-row-item">Full-Stack Dev</span>
                <span className="services-row-item">Data Engineering</span>
                <span className="services-row-item">Cloud Architecture</span>
                <span className="services-row-item">System Design</span>
                <span className="services-row-item">MLOps Pipeline</span>
            </div>
        </div>
    );
}
