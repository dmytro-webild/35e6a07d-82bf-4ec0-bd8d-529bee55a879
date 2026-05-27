"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Facebook, Instagram, Leaf, Recycle, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumSizeLargeTitles"
        background="blurBottom"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Green House Restaurant"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      imagePosition="right"
      title="Farm Fresh. Sustainably Grown. Thoughtfully Served."
      description="Experience elevated dining where every ingredient tells a story of environmental stewardship. From our greenhouse to your table in hours, not days."
      kpis={[
        {
          value: "10+",
          label: "Years Cultivating",
        },
        {
          value: "95%",
          label: "Local Sourcing",
        },
        {
          value: "5-Star",
          label: "Customer Rating",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Reserve Your Table",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/unrecognizable-man-sitting-dining-table-holding-wedding-invitation-reception-hall_637285-1019.jpg"
      imageAlt="Modern interior of Green House Restaurant with natural light and plants"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/image-black-woman-sits-sideways-with-glad-expression_273609-28609.jpg",
          alt: "Happy diner",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businessman-having-coffee-caf_23-2147689306.jpg",
          alt: "Satisfied customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-chef-kitchen_23-2148006651.jpg",
          alt: "Restaurant chef",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5513.jpg",
          alt: "Vegan diner",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-people-enyoing-dinner-party_23-2150717871.jpg",
          alt: "Couple enjoying meal",
        },
      ]}
      avatarText="Join 1000+ happy diners!"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/organic-food-labels_1114-253.jpg",
          alt: "Organic Certified Badge",
        },
        {
          type: "text-icon",
          text: "Fresh Daily",
          icon: Leaf,
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/go-green-environment-icon_53876-43320.jpg",
          alt: "Sustainable Farming Logo",
        },
        {
          type: "text-icon",
          text: "Eco-Friendly",
          icon: Recycle,
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/vegetable-composition-with-slate-basket_23-2147681827.jpg",
          alt: "Local Farm Produce Sign",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Our Commitment to Earth & Plate"
      description={[
        "At Green House Restaurant, sustainability is at the heart of everything we do. We believe that exceptional dining shouldn't come at the expense of our planet. Our chefs craft exquisite dishes using only the freshest, organic ingredients, most of which are grown in our very own greenhouses or sourced from trusted local farms.",
        "We are dedicated to fostering a resilient food system, minimizing waste through composting and responsible sourcing, and investing in renewable energy. Every meal served is a testament to our passion for culinary excellence and environmental stewardship, inviting you to join us in a healthier, more sustainable future.",
      ]}
      buttons={[
        {
          text: "Learn More About Our Story",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Farm-to-Table Freshness",
          description: "Ingredients harvested from our own greenhouses and local farms, often on the same day, ensuring unparalleled freshness and flavor.",
          tag: "Daily Harvest",
          imageSrc: "http://img.b2bpic.net/free-photo/shopping-market_1098-19429.jpg",
          imageAlt: "Freshly harvested organic vegetables",
        },
        {
          id: "2",
          title: "Sustainable Practices",
          description: "From composting organic waste to using renewable energy, we implement eco-friendly practices throughout our operations.",
          tag: "Eco-Conscious",
          imageSrc: "http://img.b2bpic.net/free-photo/water-different-environments_23-2151919124.jpg",
          imageAlt: "Sustainable agriculture practices",
        },
        {
          id: "3",
          title: "Seasonal Culinary Artistry",
          description: "Our menu evolves with the seasons, showcasing the best of what nature offers through innovative and delectable dishes.",
          tag: "Seasonal Menu",
          imageSrc: "http://img.b2bpic.net/free-photo/autumn-elements-soup_23-2147709400.jpg",
          imageAlt: "A chef preparing a seasonal dish",
        },
        {
          id: "4",
          title: "Community Engagement",
          description: "We partner with local organizations and host educational events to promote sustainable living and healthy eating in our community.",
          tag: "Local Impact",
          imageSrc: "http://img.b2bpic.net/free-photo/male-local-vendor-serving-woman-with-various-eco-products_482257-77574.jpg",
          imageAlt: "People engaging in a community garden project",
        },
      ]}
      title="Experience the Green House Difference"
      description="Discover what makes dining at Green House Restaurant a truly unique and responsible choice."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Appetizer",
          name: "Garden Salad Medley",
          price: "$16",
          rating: 5,
          reviewCount: "245 Reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/salad-with-cucumber-tomato_1220-289.jpg",
          imageAlt: "Gourmet Garden Salad Medley",
        },
        {
          id: "p2",
          brand: "Main Course",
          name: "Pan-Seared Duck Breast",
          price: "$38",
          rating: 5,
          reviewCount: "198 Reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/beef-steak-served-with-yellow-mashed-puree-vegetables_140725-1492.jpg",
          imageAlt: "Pan-Seared Duck Breast with seasonal vegetables",
        },
        {
          id: "p3",
          brand: "Vegetarian",
          name: "Homemade Ricotta Gnocchi",
          price: "$28",
          rating: 5,
          reviewCount: "150 Reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/bacon-spaghetti-mushrooms-pasta_1417-169.jpg",
          imageAlt: "Homemade Ricotta Gnocchi with sage butter",
        },
        {
          id: "p4",
          brand: "Main Course",
          name: "Grilled Market Fish",
          price: "$34",
          rating: 5,
          reviewCount: "210 Reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/salmon-fish-fillet-grilled-steak_74190-42.jpg",
          imageAlt: "Grilled Market Fish with herb crust",
        },
        {
          id: "p5",
          brand: "Soup",
          name: "Roasted Butternut Squash Soup",
          price: "$14",
          rating: 5,
          reviewCount: "100 Reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/pork-cabbage-soup-with-carrots-chopped-green-onions-cucumber-wooden-plate-wooden-plate_1150-27229.jpg",
          imageAlt: "Roasted Butternut Squash Soup",
        },
        {
          id: "p6",
          brand: "Dessert",
          name: "Seasonal Fruit Tart",
          price: "$12",
          rating: 5,
          reviewCount: "130 Reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/male-chef-decorating-delicious-dessert-plate_23-2147863807.jpg",
          imageAlt: "Fresh Seasonal Fruit Tart",
        },
      ]}
      title="Our Seasonal Menu Highlights"
      description="Explore a taste of our current offerings, crafted with passion and the freshest seasonal ingredients."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@EcoFoodie",
          testimonial: "Green House Restaurant is a revelation! The food is incredibly fresh, and knowing everything is locally sourced and sustainable makes the experience even better. A must-visit!",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-beautiful-black-skinned-woman-wearing-blouse-flower-headband-enjoying-dinner-while-eating-restaurant_613910-5658.jpg",
          imageAlt: "Sarah Johnson, a happy diner",
        },
        {
          id: "2",
          name: "Mark D.",
          handle: "@HealthNut",
          testimonial: "As someone who prioritizes organic and healthy eating, Green House exceeded my expectations. Every dish was a masterpiece, and the ambiance was perfectly serene.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-bearded-man-cafe-near-window_171337-18122.jpg",
          imageAlt: "Mark Davis, a health-conscious diner",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "@GourmetAdventures",
          testimonial: "An absolute gem! The seasonal menu is always exciting, and the commitment to environmental stewardship truly sets them apart. Best sustainable restaurant experience!",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-dark-eyed-girl-eating-salad-cafe-cheerful-female-model-enjoying-vegetarian-dish_197531-17195.jpg",
          imageAlt: "Emily Roberts, a food enthusiast",
        },
        {
          id: "4",
          name: "Chef Alex K.",
          handle: "@CulinaryPro",
          testimonial: "The passion for ingredients and the innovative culinary techniques at Green House are inspiring. A true leader in farm-to-table dining. Highly recommended for any food lover.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-asian-chef-kitchen-interior_1253-922.jpg",
          imageAlt: "Chef Alex K., a culinary professional",
        },
        {
          id: "5",
          name: "The Chen Family",
          handle: "@FamilyEats",
          testimonial: "We love bringing our kids to Green House. It's wonderful to teach them about sustainable food while enjoying delicious, healthy meals together. A truly family-friendly and responsible choice.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-happy-woman-her-friends-having-fun-while-drinking-wine-lunch-time-home_637285-3187.jpg",
          imageAlt: "The Chen family enjoying a meal",
        },
      ]}
      title="What Our Guests Say"
      description="Hear from those who have experienced our unique blend of gourmet dining and sustainable values."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Organic Certified",
        "Green Dining Alliance",
        "Local Farmers Network",
        "Food Critics Choice",
        "Chef's Guild Awards",
        "Eco-Partnerships",
        "Health & Wellness Magazine",
      ]}
      title="Recognized by Leaders in Sustainability & Cuisine"
      description="Proudly partnering with and acknowledged by organizations dedicated to environmental excellence and culinary innovation."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Where do you source your ingredients?",
          content: "Most of our produce comes directly from our own organic greenhouses. We supplement with ingredients from a network of trusted local farms that share our commitment to sustainable and ethical practices. Transparency in sourcing is key to our mission.",
        },
        {
          id: "f2",
          title: "Do you offer options for dietary restrictions?",
          content: "Yes, our menu includes a variety of vegetarian, vegan, and gluten-free options. Please inform our staff about any allergies or dietary restrictions when making your reservation or upon arrival, and our chefs will be happy to accommodate.",
        },
        {
          id: "f3",
          title: "How can I make a reservation?",
          content: "Reservations can be made easily through our website's booking portal, or by calling us directly during opening hours. We recommend booking in advance, especially for weekend dining, to ensure availability.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-holding-brassica-romanesco-while-buying-vegetable-market_23-2148209675.jpg"
      imageAlt="Hands harvesting fresh vegetables in an organic garden"
      mediaAnimation="slide-up"
      mediaPosition="left"
      title="Frequently Asked Questions"
      description="Find quick answers to common inquiries about our restaurant, sourcing, and booking process."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      text="Ready to experience exceptional, sustainable dining? Reserve your table or reach out to us for events and inquiries."
      buttons={[
        {
          text: "Make a Reservation",
          href: "#",
        },
        {
          text: "Contact Us",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Green House Restaurant"
      copyrightText="© 2024 Green House Restaurant. All rights reserved."
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
