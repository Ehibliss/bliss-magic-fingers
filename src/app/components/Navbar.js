
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiHome,
  FiScissors,
  FiInfo,
  FiPhone,
  FiArrowRight,
  FiMenu,
  FiX,
} from "react-icons/fi";

import ThemeToggle from "./ThemeToggle";
import styles from "../page.module.css";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <Image
            src="/images/logo.png"
            alt="Bliss Magic Fingers"
            width={300}
            height={300}
          />
        </Link>

        <div className={styles.navLinks}>
          <Link href="#home" onClick={closeMenu}>
            <FiHome /> Home
          </Link>

          <Link href="#categories" onClick={closeMenu}>
            <FiScissors /> Hairstyles
          </Link>

          <Link href="#about" onClick={closeMenu}>
            <FiInfo /> About
          </Link>

          <Link href="#contact" onClick={closeMenu}>
            <FiPhone /> Contact
          </Link>

          <Link
            href="#categories"
            className={styles.mobileExploreButton}
            onClick={closeMenu}
          >
            Explore Styles <FiArrowRight />
          </Link>
        </div>

        <div className={styles.navActions}>
          <ThemeToggle />

          <Link
            href="#categories"
            className={`${styles.bookButton} ${styles.desktopExploreButton}`}
          >
            Explore Styles <FiArrowRight />
          </Link>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <Link href="#home" onClick={closeMenu}>
          <FiHome /> Home
        </Link>

        <Link href="#categories" onClick={closeMenu}>
          <FiScissors /> Hairstyles
        </Link>

        <Link href="#about" onClick={closeMenu}>
          <FiInfo /> About
        </Link>

        <Link href="#contact" onClick={closeMenu}>
          <FiPhone /> Contact
        </Link>

        <Link
          href="#categories"
          className={styles.mobileMenuButton}
          onClick={closeMenu}
        >
          Explore Styles <FiArrowRight />
        </Link>
      </div>
    </header>
  );
}
