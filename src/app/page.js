
import Link from "next/link";
import Image from "next/image";
import Navbar from "./components/Navbar";
import {
  
  FiScissors,
  FiHeart,
  FiStar,
  FiInstagram,
  FiFacebook,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";

import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>

      {/* HEADER */}
 <Navbar />

      {/* HERO */}
      <section className={styles.hero} id="home">
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>
              <FiStar />  WELCOME TO
            </p>

            <h1>
             BLISS MAGIC FINGERS.
             
            </h1>

            <p className={styles.heroDescription}>
              Beautiful braids, thoughtful care and a
              personalised styling experience.
              Let us bring your dream hairstyle to life.
            </p>

            <Link href="#categories" className={styles.heroButton}>
              Explore Hairstyles
              <FiArrowRight />
            </Link>

            
          </div>
        </div>
      </section>

      {/* HAIRSTYLE CATEGORIES */}
      <section
        className={styles.categories}
        id="categories"
      >
        <div className={styles.sectionHeading}>
         

          <h2>Who are we styling today?</h2>

          <p>
            Explore our hairstyle collections and find
            the perfect look for you or your little one.
          </p>
        </div>

        <div className={styles.categoryGrid}>

          {/* KIDS */}
          <article className={styles.categoryCard}>
            <div className={styles.categoryIcon}>
              <FiHeart />
            </div>

           
            <h3>Kids's Hairstyles</h3>

            <p>
              Beautiful, comfortable and age-appropriate
              hairstyles created with gentle care for
              your little ones.
            </p>

            <Link
              href="/kids-hairstyles"
              className={styles.categoryButton}
            >
              Explore Kids's Styles
              <FiArrowRight />
            </Link>
          </article>

          {/* ADULTS */}
          <article className={styles.categoryCard}>
            <div className={styles.categoryIcon}>
              <FiScissors />
            </div>

            
            <h3>Adult Hairstyles</h3>

            <p>
              From timeless braids to modern protective
              styles, discover a look that expresses
              your beauty and individuality.
            </p>

            <Link
              href="/adult-hairstyles"
              className={styles.categoryButton}
            >
              Explore Adult Styles
              <FiArrowRight />
            </Link>
          </article>

        </div>
      </section>

      {/* ABOUT */}
      <section className={styles.about} id="about">
        <div className={styles.aboutContent}>
          <p className={styles.eyebrow}>
            <FiHeart /> THE BLISS EXPERIENCE
          </p>

          <h2>More than a hairstyle. An experience.</h2>

          <p>
            At Bliss Magic Fingers, we believe that all
            hairstyles tell their story. Every braid is an art created to tell your story,
            we pay attention to what is said & unsaid to bring out the uniqeuness in you.
            We make beautiful hairstyling convenient
            through our home-service experience.
          </p>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className={styles.contact} id="contact">
        <p className={styles.eyebrow}>
          <FiStar /> YOUR NEXT LOOK STARTS HERE
        </p>

        <h2>Ready for a little Bliss?</h2>

        <p>
          Choose your hairstyle category and let's
          create something beautiful.
        </p>

        <Link href="#categories" className={styles.heroButton}>
          Explore Hairstyles
          <FiArrowRight />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerMain}>

          <div className={styles.footerBrand}>
            <Image
              src="/images/logo.png"
              alt="Bliss Magic Fingers"
              width={140}
              height={70}
            />

            <p>Your Hair, Our Artistry.</p>
          </div>

          <div className={styles.footerLinks}>
            <h4>Explore</h4>
            <Link href="/">Home</Link>
            <Link href="/kids-hairstyles">Kids's Hairstyles</Link>
            <Link href="/adult-hairstyles">Adult Hairstyles</Link>
          </div>

          <div className={styles.footerLinks}>
            <h4>Policies & Agreements</h4>
            <Link href="/policies/booking">Booking Policy</Link>
            <Link href="/policies/payment">Payment Policy</Link>
            <Link href="/policies/cancellation">
              Cancellation Policy
            </Link>
            <Link href="/policies/privacy">Privacy Policy</Link>
            <Link href="/policies/customer-agreement">
              Customer Agreement
            </Link>
          </div>

          <div className={styles.footerLinks}>
            <h4>Connect With Us</h4>
            <p>Follow our work and get in touch.</p>

            <div className={styles.socialLinks}>
  <a
    href="https://www.instagram.com/YOUR_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Visit our Instagram"
  >
    <FiInstagram />
  </a>


  <a
    href="https://www.tiktok.com/YOUR_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Visit our TikTok"
  >
    < FaTiktok />
  </a>

  <a
    href="https://www.facebook.com/YOUR_PAGE"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Visit our Facebook"
  >
    <FiFacebook />
  </a>

  <a
    href="mailto:YOUR_EMAIL_ADDRESS"
    aria-label="Send us an email"
  >
    <FiMail />
  </a>
</div>
          </div>

        </div>

        <div className={styles.footerBottom}>
          <p>
            © {new Date().getFullYear()} Bliss Magic Fingers.
            All rights reserved.
          </p>

          <p>Made with care and creativity.</p>
        </div>
      </footer>

    </main>
  );
}
