"use client";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import Container from "./Container";
import Link from "next/link";
import Logo from "./Logo";
import { HiMenuAlt4 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import Button from "./Button";
import clsx from "clsx";
import Offices from "./Offices";
import SocialMedia from "./SocialMedia";
import Footer from "./Footer";
import {
  primaryNavigation,
  secondaryNavigation,
} from "@/content/navigation";

const Header = ({
  panelId,
  invert = false,
  icon: Icon,
  expanded,
  onToggle,
  toggleRef,
}) => {
  return (
    <Container>
      <div className="flex items-center justify-between">
        <Link href={"/"} aria-label="Home">
          <Logo invert={invert}>Ahmad Agency</Logo>
        </Link>
        <div className="flex items-center gap-x-8">
          <Button href={"/contact"} invert={invert}>
            Book a call
          </Button>
          <button
            ref={toggleRef}
            type="button"
            onClick={onToggle}
            aria-expanded={expanded.toString()}
            aria-controls={panelId}
            className={clsx(
              "group -m-2.5 rounded-full p-2.5 transition",
              invert
                ? "hover:bg-[rgba(247,243,238,0.08)]"
                : "hover:bg-[var(--color-accent-soft)]"
            )}
            aria-label="Toggle navigation"
          >
            <Icon
              className={clsx(
                "h-6 w-6",
                invert
                  ? "fill-[var(--color-text-inverse)] group-hover:fill-[var(--color-warm-soft)]"
                  : "fill-[var(--color-text)] group-hover:fill-[var(--color-accent)]"
              )}
            />
          </button>
        </div>
      </div>
    </Container>
  );
};

const NavigationRow = ({ children }) => {
  return (
    <div className="even:mt-px">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2">{children}</div>
      </Container>
    </div>
  );
};

const NavigationItem = ({ href, children }) => {
  return (
    <Link
      href={href}
      className="group relative isolate -mx-6 border-t border-[var(--color-accent-border)] bg-[var(--color-accent-ink)] px-6 py-10 even:mt-px sm:mx-0 sm:px-0 sm:py-16 sm:odd:pr-16 sm:even:mt-0 sm:even:border-l sm:even:border-l-[var(--color-accent-border)] sm:even:pl-16"
    >
      {children}
      <span className="absolute inset-y-0 -z-10 w-screen bg-[rgba(240,227,217,0.08)] opacity-0 transition group-odd:right-0 group-even:left-0 group-hover:opacity-100" />
    </Link>
  );
};

const Navigation = () => {
  return (
    <nav className="mt-px font-display text-5xl font-medium tracking-tight text-[var(--color-text-inverse)]">
      <NavigationRow>
        {primaryNavigation.slice(0, 2).map((item) => (
          <NavigationItem key={item.href} href={item.href}>
            {item.title}
          </NavigationItem>
        ))}
      </NavigationRow>
      <NavigationRow>
        {primaryNavigation.slice(2).map((item) => (
          <NavigationItem key={item.href} href={item.href}>
            {item.title}
          </NavigationItem>
        ))}
      </NavigationRow>
    </nav>
  );
};

const RootLayoutInner = ({ children, pathName }) => {
  const panelId = useId();
  const [expanded, setExpanded] = useState(false);
  const openRef = useRef();
  const closeRef = useRef();
  const navRef = useRef();
  const shouldReduceMotion = useReducedMotion();
  const isHome = pathName === "/";

  useEffect(() => {
    function onClick(event) {
      if (event.target.closest("a")?.href === window.location.href) {
        setExpanded(false);
      }
    }

    window.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <MotionConfig transition={shouldReduceMotion ? { duration: 0 } : undefined}>
      <header>
        <div
          className="absolute left-0 right-0 top-2 z-40 pt-14"
          aria-hidden={expanded ? "true" : undefined}
          inert={expanded ? "" : undefined}
        >
          <Header
            panelId={panelId}
            icon={HiMenuAlt4}
            toggleRef={openRef}
            expanded={expanded}
            onToggle={() => {
              setExpanded((current) => !current);
              window.setTimeout(() =>
                closeRef.current?.focus({ preventScroll: true })
              );
            }}
          />
        </div>
        <motion.div
          layout
          id={panelId}
          style={{ height: expanded ? "auto" : "0.5rem" }}
          className="relative z-50 overflow-hidden bg-[var(--color-accent-deep)] pt-2"
          aria-hidden={expanded ? undefined : "true"}
          inert={expanded ? undefined : ""}
        >
          <motion.div
            layout
            className="bg-[linear-gradient(180deg,rgba(240,227,217,0.04),rgba(240,227,217,0.02))]"
          >
            <div
              ref={navRef}
              className="bg-[radial-gradient(1200px_680px_at_16%_0%,rgba(240,227,217,0.08),transparent_58%),radial-gradient(880px_520px_at_100%_18%,rgba(197,160,139,0.14),transparent_56%),var(--color-accent-deep)] pb-16 pt-14"
            >
              <Header
                invert
                panelId={panelId}
                icon={IoMdClose}
                toggleRef={closeRef}
                expanded={expanded}
                onToggle={() => {
                  setExpanded((current) => !current);
                  window.setTimeout(() =>
                    openRef.current?.focus({ preventScroll: true })
                  );
                }}
              />
            </div>
            <Navigation />
            <div className="relative bg-[rgba(247,243,238,0.04)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[var(--color-accent-border)]">
              <Container>
                <div className="grid grid-cols-1 gap-y-10 pb-16 pt-10 sm:grid-cols-[0.8fr_1.2fr] sm:pt-16">
                  <div>
                    <div className="flex flex-wrap gap-4 text-sm text-[var(--color-text-inverse-muted)]">
                      {secondaryNavigation.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="rounded-full border border-[var(--color-accent-border)] px-4 py-2 hover:border-[rgba(240,227,217,0.28)] hover:text-[var(--color-text-inverse)]"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                    <h2 className="mt-8 font-display text-base font-semibold text-[var(--color-text-inverse)]">
                      Our offices
                    </h2>
                    <Offices
                      invert
                      className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2"
                    />
                  </div>
                  <div className="sm:border-l sm:border-l-[var(--color-accent-border)] sm:pl-16">
                    <h2 className="font-display text-base font-semibold text-[var(--color-text-inverse)]">
                      Follow us
                    </h2>
                    <SocialMedia className="mt-6" invert />
                  </div>
                </div>
              </Container>
            </div>
          </motion.div>
        </motion.div>
      </header>
      <motion.div
        layout
        style={{ borderTopLeftRadius: 40, borderTopRightRadius: 40 }}
        className="relative flex flex-auto overflow-hidden bg-[var(--color-accent-deep)] pt-14"
      >
        <motion.div
          layout
          className={clsx(
            "relative isolate flex w-full flex-col overflow-hidden rounded-t-[40px] bg-[var(--color-surface)] pt-9"
          )}
          style={
            isHome
              ? {
                  background:
                    "radial-gradient(1000px 520px at 35% 10%, rgba(46, 92, 85, 0.14), transparent 62%), radial-gradient(900px 560px at 82% 30%, rgba(197, 160, 139, 0.14), transparent 60%), var(--color-surface)",
                }
              : undefined
          }
        >
          <main className="w-full flex-auto">{children}</main>
          <Footer />
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
};

const RootLayout = ({ children }) => {
  const pathName = usePathname();

  return (
    <RootLayoutInner key={pathName} pathName={pathName}>
      {children}
    </RootLayoutInner>
  );
};

export default RootLayout;
