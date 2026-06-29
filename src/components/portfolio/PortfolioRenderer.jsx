// src/components/portfolio/PortfolioRenderer.jsx
"use client";

import dynamic from "next/dynamic";

// ── Lazy-load each theme's section components ─────────────────────────────────
const THEMES = {
  minimal: {
    Layout:                dynamic(() => import("./themes/minimal/Layout")),
    HeroSection:           dynamic(() => import("./themes/minimal/HeroSection")),
    AboutSection:          dynamic(() => import("./themes/minimal/AboutSection")),
    ServicesSection:       dynamic(() => import("./themes/minimal/ServicesSection")),
    SpecializationsSection:dynamic(() => import("./themes/minimal/SpecializationsSection")),
    SkillsSection:         dynamic(() => import("./themes/minimal/SkillsSection")),
    SoftwareSection:       dynamic(() => import("./themes/minimal/SoftwareSection")),
    ExperienceSection:     dynamic(() => import("./themes/minimal/ExperienceSection")),
    EducationSection:      dynamic(() => import("./themes/minimal/EducationSection")),
    CertificationsSection: dynamic(() => import("./themes/minimal/CertificationsSection")),
    ResearchSection:       dynamic(() => import("./themes/minimal/ResearchSection")),
    ProjectsSection:       dynamic(() => import("./themes/minimal/ProjectsSection")),
    ContactSection:        dynamic(() => import("./themes/minimal/ContactSection")),
  },
  brutalist: {
    Layout:                dynamic(() => import("./themes/brutalist/Layout")),
    HeroSection:           dynamic(() => import("./themes/brutalist/HeroSection")),
    AboutSection:          dynamic(() => import("./themes/brutalist/AboutSection")),
    ServicesSection:       dynamic(() => import("./themes/brutalist/ServicesSection")),
    SpecializationsSection:dynamic(() => import("./themes/brutalist/SpecializationsSection")),
    SkillsSection:         dynamic(() => import("./themes/brutalist/SkillsSection")),
    SoftwareSection:       dynamic(() => import("./themes/brutalist/SoftwareSection")),
    ExperienceSection:     dynamic(() => import("./themes/brutalist/ExperienceSection")),
    EducationSection:      dynamic(() => import("./themes/brutalist/EducationSection")),
    CertificationsSection: dynamic(() => import("./themes/brutalist/CertificationsSection")),
    ResearchSection:       dynamic(() => import("./themes/brutalist/ResearchSection")),
    ProjectsSection:       dynamic(() => import("./themes/brutalist/ProjectsSection")),
    ContactSection:        dynamic(() => import("./themes/brutalist/ContactSection")),
  },
  "dark-studio": {
    Layout:                dynamic(() => import("./themes/dark-studio/Layout")),
    HeroSection:           dynamic(() => import("./themes/dark-studio/HeroSection")),
    AboutSection:          dynamic(() => import("./themes/dark-studio/AboutSection")),
    ServicesSection:       dynamic(() => import("./themes/dark-studio/ServicesSection")),
    SpecializationsSection:dynamic(() => import("./themes/dark-studio/SpecializationsSection")),
    SkillsSection:         dynamic(() => import("./themes/dark-studio/SkillsSection")),
    SoftwareSection:       dynamic(() => import("./themes/dark-studio/SoftwareSection")),
    ExperienceSection:     dynamic(() => import("./themes/dark-studio/ExperienceSection")),
    EducationSection:      dynamic(() => import("./themes/dark-studio/EducationSection")),
    CertificationsSection: dynamic(() => import("./themes/dark-studio/CertificationsSection")),
    ResearchSection:       dynamic(() => import("./themes/dark-studio/ResearchSection")),
    ProjectsSection:       dynamic(() => import("./themes/dark-studio/ProjectsSection")),
    ContactSection:        dynamic(() => import("./themes/dark-studio/ContactSection")),
  },
};

// ── Section renderer map ──────────────────────────────────────────────────────
function getSectionRenderer(theme, portfolio, projects, userProfile, username) {
  return {
    hero: {
      Component: theme.HeroSection,
      props: { portfolio, userProfile },
    },
    about: {
      Component: theme.AboutSection || null,
      props: { portfolio, userProfile },
    },
    services: {
      Component: theme.ServicesSection || null,
      props: { portfolio },
    },
    specializations: {
      Component: theme.SpecializationsSection || null,
      props: { portfolio },
    },
    skills: {
      Component: theme.SkillsSection || null,
      props: { portfolio, userProfile },
    },
    software: {
      Component: theme.SoftwareSection || null,
      props: { portfolio },
    },
    experience: {
      Component: theme.ExperienceSection || null,
      props: { portfolio, userProfile },
    },
    education: {
      Component: theme.EducationSection || null,
      props: { portfolio, userProfile },
    },
    certifications: {
      Component: theme.CertificationsSection || null,
      props: { portfolio },
    },
    research: {
      Component: theme.ResearchSection || null,
      props: { portfolio },
    },
    projects: {
      Component: theme.ProjectsSection,
      props: { portfolio, projects },
    },
    contact: {
      Component: theme.ContactSection,
      props: { portfolio, userProfile, username },
    },
  };
}

// ── Default section order (fallback) ─────────────────────────────────────────
const DEFAULT_ORDER = [
  "hero", "about", "services", "specializations", "skills",
  "software", "experience", "education", "certifications",
  "research", "projects", "contact",
];

export default function PortfolioRenderer({ portfolio, projects, userProfile, username }) {
  const themeId = portfolio?.themeId || "minimal";
  const theme   = THEMES[themeId] || THEMES.minimal;

  const { Layout } = theme;

  // Use saved order, or fall back to the default
  const sectionOrder = portfolio?.sectionOrder?.length ? portfolio.sectionOrder : DEFAULT_ORDER;

  const renderers = getSectionRenderer(theme, portfolio, projects, userProfile, username);

  return (
    <Layout portfolio={portfolio} userProfile={userProfile}>
      {sectionOrder.map((key) => {
        const entry = renderers[key];
        if (!entry || !entry.Component) return null;
        const { Component, props } = entry;
        return <Component key={key} {...props} />;
      })}
    </Layout>
  );
}
