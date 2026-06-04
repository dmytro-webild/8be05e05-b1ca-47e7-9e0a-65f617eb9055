"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardSix from "@/components/sections/feature/FeatureCardSix";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";

export default function ArchitectureStudioPage() {
    return (
        <ThemeProvider
            defaultButtonVariant="expand-hover"
            defaultTextAnimation="reveal-blur"
            borderRadius="soft"
            contentWidth="smallMedium"
            sizing="largeSizeMediumTitles"
            background="noise"
            cardStyle="solid"
            primaryButtonStyle="flat"
            secondaryButtonStyle="solid"
            headingFontWeight="normal"
        >
            <ReactLenis root>
                <div id="nav" data-section="nav">
                    <NavbarLayoutFloatingInline
                        brandName="HPA Design Studio"
                        navItems={[
                            { name: "Work", id: "projects" },
                            { name: "Philosophy", id: "philosophy" },
                            { name: "Studio Gallery", id: "/studio-gallery" },
                            { name: "Contact", id: "contact" }
                        ]}
                        button={{
                            text: "Get in Touch",                            href: "contact"
                        }}
                        className="text-xs tracking-widest uppercase"
                        navItemClassName="text-sm font-light tracking-wide"
                        buttonClassName="px-6 py-2 text-sm tracking-widest uppercase"
                    />
                </div>

                <div id="hero" data-section="hero">
                    <HeroSplit
                        background={{ variant: "plain" }}
                        title="Crafting Spaces. Inspiring Lives."
                        description="We design and build bespoke architectural and interior solutions, creating timeless spaces that harmonise function, form, and environment."
                        imagePosition="right"
                        imageSrc="https://images.unsplash.com/photo-1549608560-646e9199d98e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                        imageAlt="modern architectural exterior building design"
                        buttons={[
                            { text: "View Work", href: "projects" }
                        ]}
                        mediaAnimation="slide-up"
                        className="py-24 md:py-32"
                        containerClassName="max-w-7xl"
                        titleClassName="text-5xl md:text-7xl font-light tracking-tight leading-tight"
                        descriptionClassName="text-sm md:text-xl font-light leading-relaxed"
                        buttonClassName="px-8 py-3 text-sm tracking-widest uppercase mt-2"
                    />
                </div>

                <div id="philosophy" data-section="philosophy">
                    <TextAbout
                        title="At HPA Design Studio, our philosophy is rooted in clarity, functionality, and enduring beauty. We believe in design that transcends fleeting trends, creating environments that are both serene and purposeful. Our approach is a thoughtful integration of site, client vision, and sustainable practices, resulting in spaces that enrich lives and stand the test of time."
                        useInvertedBackground={false}
                        className="py-32 md:py-48"
                        containerClassName="max-w-4xl"
                        titleClassName="text-3xl md:text-5xl font-light leading-relaxed text-center"
                    />
                </div>

                <div id="projects" data-section="projects">
                    <FeatureCardSix
                        title="Our Portfolio"
                        description="Thoughtful solutions for contemporary living and working."
                        textboxLayout="default"
                        useInvertedBackground={true}
                        features={[
                            {
                                title: "Riverside Residence",                                description: "Modern riverfront dwelling, designed to merge seamlessly with the natural landscape. Features open-plan living, expansive glass, and a material palette of concrete, wood, and steel.",                                imageSrc: "https://img.b2bpic.net/free-photo/modern-architecture-exterior_23-2151126131.jpg"
                            },
                            {
                                title: "Corporate Headquarters",                                description: "Sustainable and elegant corporate campus. Focus on natural light, biophilic design, and flexible workspaces, fostering productivity and well-being.",                                imageSrc: "https://img.b2bpic.net/free-photo/building-abstract_23-2148107053.jpg"
                            },
                            {
                                title: "Urban Studio",                                description: "Adaptive reuse project transforming an industrial space into a vibrant creative hub. Respects original structure while introducing contemporary design elements.",                                imageSrc: "https://img.b2bpic.net/free-photo/concrete-structure-blue-sky_181624-5763.jpg"
                            },
                            {
                                title: "Botanical Pavilion",                                description: "Innovative public pavilion within a botanical garden. Lightweight structure with translucent materials, creating an ethereal experience amidst nature.",                                imageSrc: "https://img.b2bpic.net/free-photo/white-facade-modern-building_181624-6180.jpg"
                            }
                        ]}
                        className="py-32 md:py-48"
                        textBoxTitleClassName="text-4xl md:text-6xl font-light tracking-tight"
                        textBoxDescriptionClassName="text-base md:text-lg font-light"
                        cardTitleClassName="text-4xl md:text-5xl font-light tracking-tight mb-4"
                        cardDescriptionClassName="text-lg md:text-xl font-light leading-relaxed"
                        stepNumberClassName="mb-4"
                    />
                </div>

                <div id="metrics" data-section="metrics">
                    <MetricCardTwo
                        title="Studio at a Glance"
                        description="Our commitment to excellence and innovation."
                        textboxLayout="default"
                        useInvertedBackground={false}
                        gridVariant="uniform-all-items-equal"
                        animationType="slide-up"
                        metrics={[
                            {
                                id: "1",                                value: "18+",                                description: "Years of Experience"
                            },
                            {
                                id: "2",                                value: "120+",                                description: "Completed Projects"
                            },
                            {
                                id: "3",                                value: "3",                                description: "Principal Architects"
                            },
                            {
                                id: "4",                                value: "25",                                description: "Dedicated Professionals"
                            }
                        ]}
                        buttons={[
                            { text: "View Studio Images", href: "/studio-gallery" }
                        ]}
                        className="py-24 md:py-32"
                        textBoxTitleClassName="text-4xl md:text-6xl font-light tracking-tight"
                        textBoxDescriptionClassName="text-base md:text-lg font-light"
                        valueClassName="text-9xl md:text-7xl font-light"
                        metricDescriptionClassName="text-sm md:text-base font-light uppercase tracking-wide"
                    />
                </div>

                <div id="contact" data-section="contact">
                    <ContactSplit
                        background={{ variant: "plain" }}
                        tag="Connect with Us"
                        title="Your Vision, Our Expertise"
                        description="Ready to transform your ideas into exceptional spaces? Let's begin a conversation about your next architectural or interior design project."
                        useInvertedBackground={true}
                        imageSrc="https://img.b2bpic.net/free-photo/grey-concrete-building-blue-sky_181624-6496.jpg"
                        imageAlt="studio workspace architects design drafting collaboration"
                        mediaPosition="right"
                        mediaAnimation="slide-up"
                        inputPlaceholder="your@email.com"
                        buttonText="Send"
                        termsText="We look forward to connecting and discussing your project within 48 hours."
                        className="py-32 md:py-48"
                        tagClassName="text-sm uppercase tracking-widest"
                        titleClassName="text-4xl md:text-5xl font-light tracking-tight leading-tight mt-4"
                        descriptionClassName="text-base md:text-lg font-light leading-relaxed mt-3"
                        buttonClassName="px-8 py-3 text-sm tracking-widest uppercase"
                        termsClassName="text-sm font-light mt-4"
                    />
                </div>

                <div id="footer" data-section="footer">
                    <FooterBaseReveal
                        logoText="HPA Design Studio"
                        columns={[
                            {
                                title: "Studio",                                items: [
                                    { label: "About", href: "philosophy" },
                                    { label: "Work", href: "projects" },
                                    { label: "Services", href: "#" }
                                ]
                            },
                            {
                                title: "Connect",                                items: [
                                    { label: "hello@hpadesign.com", href: "#" },
                                    { label: "Inquire", href: "contact" }
                                ]
                            },
                            {
                                title: "Practice",                                items: [
                                    { label: "Residential", href: "#" },
                                    { label: "Commercial", href: "#" },
                                    { label: "Adaptive Reuse", href: "#" }
                                ]
                            }
                        ]}
                        copyrightText="© 2025 HPA Design Studio. Architect & Interior Design Solutions."
                        className="mt-0"
                        columnTitleClassName="text-base uppercase tracking-widest font-light mb-0"
                        columnItemClassName="text-base font-light"
                        copyrightTextClassName="text-sm font-light"
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}