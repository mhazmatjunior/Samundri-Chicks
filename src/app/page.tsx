import React from "react";
import { Header, Footer } from "@/components/layout/Navigation";
import { Section, Column } from "@/components/layout/Containers";
import { Heading, TextEditor, Button } from "@/components/ui/BaseUI";
import { ImageBox, IconBox } from "@/components/ui/FeatureBlocks";
import { HeroSlideshow } from "@/components/ui/HeroSlideshow";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

export default function Home() {
  return (
    <main>
      <Header />

      {/* Hero Section */}
      <Section 
        boxed={false} 
        className="hero-section" 
        style={{ 
          minHeight: "100vh",
          display: "flex",
          alignItems: "flex-end",
          paddingBottom: "160px" /* Increased from clamp(40px, 10vh, 120px) to move content up */
        }}
      >
        <HeroSlideshow />
        
        <div className="container flex w-full" style={{ alignItems: "flex-end", gap: "2rem" }}>
          <Column width={{ desktop: 60, tablet: 100, mobile: 100 }}>
            <Reveal animation="fadeInLeft">
              <Heading level={1} style={{ color: "var(--gutenverse-white)", lineHeight: "1.1", marginBottom: "24px" }}>
                40+ Years of Poultry Excellence. <br /> Trusted by Farmers Nationwide.
              </Heading>
              <TextEditor style={{ color: "var(--gutenverse-dark-text-secondary)", marginBottom: "32px", maxWidth: "600px" }}>
                <p style={{ fontSize: "clamp(16px, 2vw, 18px)" }}>From breeder farms to hatchery and commercial layer operations, Samundri Chicks delivers high-performance day-old chicks and premium eggs through fully integrated, biosecure systems.</p>
              </TextEditor>
              <div className="flex gap-4">
                <Button href="https://wa.me/yournumber">Contact Us on WhatsApp</Button>
                <Button variant="secondary" style={{ borderRadius: "50%", padding: "18px", width: "60px", height: "60px" }}>
                  <i className="fab fa-whatsapp"></i>
                </Button>
              </div>
            </Reveal>
          </Column>
          
          <Column width={{ desktop: 40, tablet: 100, mobile: 100 }} style={{ textAlign: "right" }}>
            <Reveal animation="fadeInRight" delay={0.2}>
              <div style={{ display: "inline-block", textAlign: "right" }}>
                <Heading level={4} style={{ color: "var(--gutenverse-white)", fontWeight: "400" }}>
                  Pakistan's Leading Poultry Provider
                </Heading>
                <TextEditor style={{ color: "var(--gutenverse-dark-text-secondary)", marginTop: "12px", maxWidth: "300px", marginLeft: "auto" }}>
                  <p>Quality and biosecurity at every stage of production.</p>
                </TextEditor>
                <div className="flex mt-6" style={{ justifyContent: "flex-end", paddingRight: "15px" }}>
                  <img src="https://designer.gutenverse.com/agriomy/wp-content/uploads/sites/246/2025/08/hero-customer-1.webp" width={54} height={54} style={{ borderRadius: "50%", border: "2px solid white", marginRight: "-15px", zIndex: 3 }} />
                  <img src="https://designer.gutenverse.com/agriomy/wp-content/uploads/sites/246/2025/08/hero-customer-2.webp" width={54} height={54} style={{ borderRadius: "50%", border: "2px solid white", marginRight: "-15px", zIndex: 2 }} />
                  <img src="https://designer.gutenverse.com/agriomy/wp-content/uploads/sites/246/2025/08/hero-customer-3.webp" width={54} height={54} style={{ borderRadius: "50%", border: "2px solid white", zIndex: 1 }} />
                </div>
              </div>
            </Reveal>
          </Column>
        </div>
      </Section>

      {/* Trust Strip Section */}
      <Section 
        boxed={false} 
        style={{ 
          background: "var(--gutenverse-background-tertiary)", 
          padding: "60px 0",
          borderBottom: "1px solid var(--gutenverse-border)"
        }}
      >
        <div className="container">
          <div className="flex w-full" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
            <Column width={{ desktop: 25, tablet: 50, mobile: 100 }}>
              <div className="trust-item">
                <div className="icon-circle">
                  <i className="fas fa-award"></i>
                </div>
                <Heading level={3} style={{ fontSize: "36px", margin: "0", color: "var(--gutenverse-primary)" }}>
                  <Counter end={40} suffix="+" />
                </Heading>
                <p style={{ fontSize: "12px", color: "var(--gutenverse-text-secondary)", textTransform: "uppercase", letterSpacing: "2px", fontWeight: "700", marginTop: "8px" }}>
                  Years Experience
                </p>
                <div className="trust-sep"></div>
              </div>
            </Column>
            <Column width={{ desktop: 25, tablet: 50, mobile: 100 }}>
              <div className="trust-item">
                <div className="icon-circle">
                  <i className="fas fa-warehouse"></i>
                </div>
                <Heading level={3} style={{ fontSize: "36px", margin: "0", color: "var(--gutenverse-primary)" }}>
                  <Counter end={1} suffix=" Million" />
                </Heading>
                <p style={{ fontSize: "12px", color: "var(--gutenverse-text-secondary)", textTransform: "uppercase", letterSpacing: "2px", fontWeight: "700", marginTop: "8px" }}>
                  Bird Capacity
                </p>
                <div className="trust-sep"></div>
              </div>
            </Column>
            <Column width={{ desktop: 25, tablet: 50, mobile: 100 }}>
              <div className="trust-item">
                <div className="icon-circle">
                  <i className="fas fa-egg"></i>
                </div>
                <Heading level={3} style={{ fontSize: "36px", margin: "0", color: "var(--gutenverse-primary)" }}>
                  <Counter end={22} suffix=" Million" />
                </Heading>
                <p style={{ fontSize: "12px", color: "var(--gutenverse-text-secondary)", textTransform: "uppercase", letterSpacing: "2px", fontWeight: "700", marginTop: "8px" }}>
                  Eggs Monthly
                </p>
                <div className="trust-sep"></div>
              </div>
            </Column>
            <Column width={{ desktop: 25, tablet: 50, mobile: 100 }}>
              <div className="trust-item" style={{ paddingRight: "0" }}>
                <div className="icon-circle">
                  <i className="fas fa-users"></i>
                </div>
                <Heading level={3} style={{ fontSize: "36px", margin: "0", color: "var(--gutenverse-primary)" }}>
                  <Counter end={500} suffix="+" />
                </Heading>
                <p style={{ fontSize: "12px", color: "var(--gutenverse-text-secondary)", textTransform: "uppercase", letterSpacing: "2px", fontWeight: "700", marginTop: "8px" }}>
                  Farmers Served
                </p>
              </div>
            </Column>
          </div>
        </div>
      </Section>

      {/* Our Story Section */}
      <Section boxed={true} style={{ padding: "var(--section-padding-desktop)" }}>
        <Column width={{ desktop: 50 }}>
          <Reveal animation="fadeInLeft">
            <Heading level={6} style={{ fontSize: "14px", textTransform: "uppercase" }}>Our Story</Heading>
            <Heading level={2} style={{ fontSize: "48px", margin: "8px 0 24px" }}>A Fully Integrated Poultry System You Can Rely On.</Heading>
            <TextEditor style={{ marginBottom: "32px", color: "var(--gutenverse-text-secondary)" }}>
              <p>Founded in 1982, Samundri Chicks has grown into one of Pakistan’s leading layer poultry operations. With complete control from breeder farms to hatchery and commercial production, we ensure consistent quality, strong chick genetics, and reliable supply for farmers across the country.</p>
            </TextEditor>
            <img 
              src="https://designer.gutenverse.com/agriomy/wp-content/uploads/sites/246/2025/08/img-our-story-1.png" 
              alt="Our Story 1" 
              style={{ borderRadius: "10px" }}
            />
          </Reveal>
        </Column>
        <Column width={{ desktop: 50 }} style={{ paddingLeft: "32px" }}>
          <Reveal animation="fadeInRight" delay={0.3}>
            <img 
              src="https://designer.gutenverse.com/agriomy/wp-content/uploads/sites/246/2025/08/img-our-story-2.webp" 
              alt="Our Story 2" 
              style={{ borderRadius: "10px", marginBottom: "32px" }}
            />
            <TextEditor style={{ marginBottom: "24px", color: "var(--gutenverse-text-secondary)" }}>
              <p>We combine traditional expertise with modern, fully integrated systems to ensure that every day-old chick and premium egg meets the highest standards of health and productivity. Samundri Chicks is your trusted partner for sustainable and profitable poultry farming nationwide.</p>
            </TextEditor>
            <Button variant="secondary">LEARN MORE</Button>
          </Reveal>
        </Column>
      </Section>

      {/* Our Products Section */}
      <Section boxed={true} style={{ padding: "var(--section-padding-desktop)" }}>
        <div className="container">
          <Column width={{ desktop: 100 }} className="align-center">
            <Reveal animation="fadeInUp">
              <Heading level={6} style={{ fontSize: "14px", textTransform: "uppercase", textAlign: "center" }}>Quality Poultry Solutions</Heading>
              <Heading level={2} style={{ fontSize: "48px", textAlign: "center", marginTop: "8px", marginBottom: "64px" }}>Our Flagship Products</Heading>
            </Reveal>
          </Column>
          
          <div className="flex w-full" style={{ flexWrap: "wrap", justifyContent: "space-between", gap: "40px" }}>
            <Column width={{ desktop: 48, mobile: 100 }}>
              <Reveal animation="fadeInLeft">
                <div className="product-card">
                  <div className="product-image-wrapper">
                    <img src="/images/chicks.png" alt="Day-Old Layer Chicks" />
                  </div>
                  <div className="product-content">
                    <Heading level={3} style={{ fontSize: "32px", color: "var(--gutenverse-primary)" }}>Day-Old Layer Chicks (PrimeGen)</Heading>
                    <div className="product-list">
                      <div className="product-list-item">
                        <i className="fas fa-check"></i>
                        <span>Strong livability & uniform growth</span>
                      </div>
                      <div className="product-list-item">
                        <i className="fas fa-check"></i>
                        <span>Early egg production</span>
                      </div>
                      <div className="product-list-item">
                        <i className="fas fa-check"></i>
                        <span>High feed efficiency</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Column>

            <Column width={{ desktop: 48, mobile: 100 }}>
              <Reveal animation="fadeInRight">
                <div className="product-card">
                  <div className="product-image-wrapper">
                    <img src="/images/eggs.png" alt="Commercial Eggs" />
                  </div>
                  <div className="product-content">
                    <Heading level={3} style={{ fontSize: "32px", color: "var(--gutenverse-primary)" }}>Commercial Eggs</Heading>
                    <div className="product-list">
                      <div className="product-list-item">
                        <i className="fas fa-check"></i>
                        <span>High quality & consistent supply</span>
                      </div>
                      <div className="product-list-item">
                        <i className="fas fa-check-circle"></i>
                        <span>Strong shell & premium grading</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Column>
          </div>
        </div>
      </Section>

      {/* Why Choose Us Section */}
      <Section 
        boxed={false} 
        style={{ background: "var(--gutenverse-primary)", padding: "var(--section-padding-desktop)", color: "var(--gutenverse-white)" }}
      >
        <div className="container">
          <Column width={{ desktop: 100 }} className="align-center">
            <Reveal animation="fadeInUp">
              <Heading level={6} style={{ color: "var(--gutenverse-white)", fontSize: "14px", textAlign: "center" }}>Why Choose Us</Heading>
              <Heading level={2} style={{ color: "var(--gutenverse-white)", fontSize: "48px", textAlign: "center", marginTop: "8px" }}>Quality Controlled at Every Stage</Heading>
              <TextEditor style={{ color: "var(--gutenverse-dark-text-secondary)", textAlign: "center", margin: "24px auto 64px", maxWidth: "600px" }}>
                <p>We ensure excellence from start to finish. Our commitment to quality is embedded in every part of our integrated poultry operation.</p>
              </TextEditor>
            </Reveal>
          </Column>
          <div className="flex w-full" style={{ flexWrap: "wrap", justifyContent: "space-between" }}>
            <Column width={{ desktop: 24, tablet: 48, mobile: 100 }}>
              <Reveal animation="fadeInUp" delay={0.1}>
                <IconBox icon="fas fa-microchip" title="Advanced Systems" description="Utilizing state-of-the-art hatchery technology for optimal growth." />
              </Reveal>
            </Column>
            <Column width={{ desktop: 24, tablet: 48, mobile: 100 }}>
              <Reveal animation="fadeInUp" delay={0.2}>
                <IconBox icon="fas fa-user-shield" title="Strict Biosecurity" description="Maintaining rigorous protocols to protect flock health and safety." />
              </Reveal>
            </Column>
            <Column width={{ desktop: 24, tablet: 48, mobile: 100 }}>
              <Reveal animation="fadeInUp" delay={0.3}>
                <IconBox icon="fas fa-vial" title="Vaccination & Grading" description="Ensuring balanced immunity and premium grading for all products." />
              </Reveal>
            </Column>
            <Column width={{ desktop: 24, tablet: 48, mobile: 100 }}>
              <Reveal animation="fadeInUp" delay={0.4}>
                <IconBox icon="fas fa-truck-loading" title="Controlled Transport" description="Delivering under ideal conditions to maintain peak performance." />
              </Reveal>
            </Column>
          </div>
        </div>
      </Section>

      {/* Final CTA Section */}
      <Section 
        boxed={false} 
        className="cta-section" 
        style={{ backgroundImage: "url('/images/cta-bg.png')" }}
      >
        <div className="cta-overlay"></div>
        <div className="container cta-content">
          <Reveal animation="fadeInUp">
            <Heading level={2} style={{ color: "var(--gutenverse-white)", fontSize: "clamp(42px, 5vw, 64px)", lineHeight: "1.1", marginBottom: "40px" }}>
              Start Your Next Flock <br /> with Confidence
            </Heading>
            <Button className="cta-button" href="https://wa.me/yournumber">
              <i className="fab fa-whatsapp"></i>
              Book Your Chicks
            </Button>
          </Reveal>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
