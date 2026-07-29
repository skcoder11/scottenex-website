import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PageHero } from '@/components/layout/PageHero';
import { FinalCTA } from '@/components/layout/FinalCTA';
import { RevealText } from '@/components/ui/RevealText';

export function PrivacyPolicy() {
  return (
    <>
      <Helmet><title>Privacy Policy — Scottenex</title></Helmet>
      <PageHero eyebrow="LEGAL" headline="Privacy Policy" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
      <section className="py-24 bg-[var(--surface)]">
        <div className="max-w-2xl mx-auto px-6 prose prose-lg prose-headings:font-sans prose-headings:font-bold prose-headings:text-[var(--ink)] prose-p:text-[var(--muted-text)]">
          <p className="text-sm font-semibold">Last Updated: [PLACEHOLDER DATE]</p>
          <h2>1. Introduction</h2>
          <p>[PLACEHOLDER] Insert real legal privacy policy text here. This document governs how Scottenex collects, processes, and stores data submitted through our forms or gathered via analytics.</p>
          <h2>2. Data Collection</h2>
          <p>[PLACEHOLDER] We collect contact information strictly for the purpose of communicating regarding project scoping and service delivery.</p>
          <h2>3. Cookies and Tracking</h2>
          <p>[PLACEHOLDER] Details on analytics providers and consent.</p>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

export function Terms() {
  return (
    <>
      <Helmet><title>Terms and Conditions — Scottenex</title></Helmet>
      <PageHero eyebrow="LEGAL" headline="Terms and Conditions" breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms and Conditions' }]} />
      <section className="py-24 bg-[var(--surface)]">
        <div className="max-w-2xl mx-auto px-6 prose prose-lg prose-headings:font-sans prose-headings:font-bold prose-headings:text-[var(--ink)] prose-p:text-[var(--muted-text)]">
          <p className="text-sm font-semibold">Last Updated: [PLACEHOLDER DATE]</p>
          <h2>1. Acceptance of Terms</h2>
          <p>[PLACEHOLDER] Insert real legal terms here. By engaging Scottenex or using this website, you agree to these terms.</p>
          <h2>2. Intellectual Property</h2>
          <p>[PLACEHOLDER] Ownership rights to deliverables are transferred upon final payment, subject to master service agreements.</p>
          <h2>3. Warranties</h2>
          <p>[PLACEHOLDER] Limitation of liability and standard SLA disclaimers.</p>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
