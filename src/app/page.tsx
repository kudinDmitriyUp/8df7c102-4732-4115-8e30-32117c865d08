"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Star, ChefHat, Crown, Award, Users, MessageSquare, Newspaper, HelpCircle, Calendar } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="small"
      sizing="small"
      background="animatedAurora"
      cardStyle="solid-bordered"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="minimal"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Menu", id: "products" },
            { name: "About", id: "about" },
            { name: "Pricing", id: "pricing" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Sakana Premium"
          button={{
            text: "Reserve Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Authentic Japanese Excellence"
          description="Experience the finest sushi crafted by master chefs using premium ingredients sourced directly from Tokyo's Tsukiji market"
          tag="Est. 2018"
          tagIcon={Star}
          imageSrc="/placeholders/placeholder1.webp"
          imageAlt="Premium sushi restaurant interior"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={true}
          buttons={[
            { text: "Reserve Table", href: "contact" },
            { text: "View Menu", href: "products" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Our Philosophy"
          description={[
            "At Sakana Premium, we honor the centuries-old traditions of Japanese cuisine while embracing modern culinary innovation.",
            "Our master chefs, trained in Tokyo's most prestigious establishments, bring authentic techniques and premium ingredients to create an unforgettable dining experience."
          ]}
          showBorder={true}
          buttons={[
            { text: "Meet Our Chefs", href: "about" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNine
          title="Premium Experience"
          description="Discover what makes Sakana Premium the pinnacle of Japanese dining excellence"
          tag="Features"
          tagIcon={Star}
          textboxLayout="default"
          showStepNumbers={true}
          features={[
            {
              id: 1,
              title: "Mobile Ordering",
              description: "Pre-order your favorites through our elegant mobile app with real-time kitchen updates and seamless pickup scheduling",
              phoneOne: {
                imageSrc: "/placeholders/placeholder1.webp",
                imageAlt: "Mobile app interface for sushi ordering"
              },
              phoneTwo: {
                imageSrc: "/placeholders/placeholder1.webp",
                imageAlt: "Restaurant interior ambiance"
              }
            },
            {
              id: 2,
              title: "Omakase Experience",
              description: "Trust our master chefs to curate a personalized journey of premium sushi selections based on daily fresh catches",
              phoneOne: {
                imageSrc: "/placeholders/placeholder1.webp",
                imageAlt: "Premium sashimi selection"
              },
              phoneTwo: {
                imageSrc: "/placeholders/placeholder1.webp",
                imageAlt: "Omakase nigiri presentation"
              }
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Signature Selections"
          description="Discover our master chefs' most celebrated creations"
          tag="Menu Highlights"
          tagIcon={ChefHat}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "1",
              name: "Premium Sashimi Selection",
              price: "$85",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Premium sashimi platter"
            },
            {
              id: "2",
              name: "Omakase Nigiri Set",
              price: "$120",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Omakase nigiri selection"
            },
            {
              id: "3",
              name: "Specialty Roll Collection",
              price: "$65",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Specialty sushi rolls"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Omakase Experiences"
          description="Choose your perfect sushi journey with our curated dining experiences"
          tag="Pricing"
          tagIcon={Crown}
          textboxLayout="default"
          animationType="slide-up"
          plans={[
            {
              id: "classic",
              price: "$150",
              name: "Classic Omakase",
              features: [
                "8-course tasting menu",
                "Premium sake pairing",
                "Chef's seasonal selection",
                "Traditional presentation"
              ],
              buttons: [
                { text: "Reserve Now", href: "contact" },
                { text: "View Menu", href: "products" }
              ]
            },
            {
              id: "premium",
              badge: "Most Popular",
              badgeIcon: Star,
              price: "$250",
              name: "Premium Omakase",
              features: [
                "12-course chef's selection",
                "Premium sake & wine pairing",
                "A5 Wagyu beef additions",
                "Private counter seating",
                "Meet the chef experience"
              ],
              buttons: [
                { text: "Reserve Now", href: "contact" },
                { text: "View Menu", href: "products" }
              ]
            },
            {
              id: "ultimate",
              price: "$450",
              name: "Ultimate Omakase",
              features: [
                "16-course master chef selection",
                "Exclusive rare fish varieties",
                "Premium sake collection",
                "Private dining room",
                "Personal chef service",
                "Custom menu creation"
              ],
              buttons: [
                { text: "Reserve Now", href: "contact" },
                { text: "Inquire Details", href: "contact" }
              ]
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Excellence Recognized"
          description="Our commitment to authentic Japanese cuisine has earned recognition from culinary experts worldwide"
          tag="Awards"
          tagIcon={Award}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            {
              id: "1",
              icon: Star,
              title: "Michelin Recognition",
              value: "2024"
            },
            {
              id: "2",
              icon: Award,
              title: "James Beard Nominee",
              value: "3x"
            },
            {
              id: "3",
              icon: Users,
              title: "Satisfied Guests",
              value: "50K+"
            },
            {
              id: "4",
              icon: Calendar,
              title: "Years of Excellence",
              value: "6+"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Master Chefs"
          description="Meet the culinary artists who bring authentic Japanese excellence to every dish"
          tag="Our Team"
          tagIcon={Users}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          members={[
            {
              id: "1",
              name: "Chef Hiroshi Tanaka",
              role: "Head Sushi Master",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Chef Hiroshi Tanaka"
            },
            {
              id: "2",
              name: "Chef Yuki Sato",
              role: "Omakase Specialist",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Chef Yuki Sato"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="Guest Experiences"
          description="Hear from our valued guests about their unforgettable dining experiences"
          tag="Reviews"
          tagIcon={MessageSquare}
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Chen",
              handle: "@foodie_sarah",
              testimonial: "Absolutely phenomenal. The omakase experience was transcendent - each piece was perfectly crafted and explained with passion by the chef.",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Sarah Chen dining experience"
            },
            {
              id: "2",
              name: "Marcus Rodriguez",
              handle: "@marcus_eats",
              testimonial: "The attention to detail is extraordinary. From the knife work to the rice temperature, everything demonstrates true mastery of the craft.",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Marcus Rodriguez review"
            },
            {
              id: "3",
              name: "Emily Thompson",
              handle: "@em_foodcritic",
              testimonial: "A genuine taste of Tokyo in the heart of the city. The fish quality and preparation techniques are absolutely world-class.",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "Emily Thompson food critic"
            },
            {
              id: "4",
              name: "David Kim",
              handle: "@david_dines",
              testimonial: "The premium omakase exceeded all expectations. Each course told a story, creating an emotional connection through exceptional cuisine.",
              imageSrc: "/placeholders/placeholder1.webp",
              imageAlt: "David Kim dining experience"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Featured By"
          description="Recognized by leading food publications and dining guides"
          tag="Media Coverage"
          tagIcon={Newspaper}
          textboxLayout="default"
          showCard={true}
          speed={30}
          logos={[
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp"
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about dining at Sakana Premium"
          tag="FAQ"
          tagIcon={HelpCircle}
          textboxLayout="default"
          imageSrc="/placeholders/placeholder1.webp"
          imageAlt="Master sushi chef preparing food"
          mediaPosition="left"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "Do you accommodate dietary restrictions?",
              content: "Yes, we work closely with guests to accommodate dietary restrictions and allergies. Please inform us when making your reservation so we can prepare accordingly."
            },
            {
              id: "2",
              title: "How far in advance should I make a reservation?",
              content: "We recommend making reservations 2-4 weeks in advance, especially for weekend omakase experiences. Walk-ins are welcome subject to availability."
            },
            {
              id: "3",
              title: "What is the dress code?",
              content: "We maintain a smart casual dress code. Collared shirts and closed-toe shoes are required. We ask guests to avoid shorts, flip-flops, and athletic wear."
            },
            {
              id: "4",
              title: "Do you offer vegetarian omakase options?",
              content: "Yes, we offer a specialized vegetarian omakase featuring seasonal vegetables, plant-based preparations, and traditional Japanese techniques adapted for vegetarian dining."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Reserve"
          tagIcon={Calendar}
          title="Make Your Reservation"
          description="Experience authentic Japanese excellence. Reserve your table for an unforgettable omakase journey with our master chefs."
          imageSrc="/placeholders/placeholder1.webp"
          imageAlt="Restaurant exterior at night"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Request Reservation"
          termsText="By submitting, you agree to our reservation policies and terms of service."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Sakana Premium"
          copyrightText="© 2025 Sakana Premium. All rights reserved."
          columns={[
            {
              title: "Restaurant",
              items: [
                { label: "Menu", href: "products" },
                { label: "Reservations", href: "contact" },
                { label: "Private Dining", href: "contact" }
              ]
            },
            {
              title: "Experience",
              items: [
                { label: "Omakase", href: "pricing" },
                { label: "Sake Selection", href: "products" },
                { label: "Chef's Table", href: "contact" }
              ]
            },
            {
              title: "About",
              items: [
                { label: "Our Story", href: "about" },
                { label: "Master Chefs", href: "team" },
                { label: "Awards", href: "metrics" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}