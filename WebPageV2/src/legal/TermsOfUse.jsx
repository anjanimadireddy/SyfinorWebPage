import React from 'react';
import LegalPage, { Section, List, ContactBox } from './LegalPage.jsx';

// Edit LAST_UPDATED whenever the terms change.
const LAST_UPDATED = '29 September 2026';

export default function TermsOfUse() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      updated={LAST_UPDATED}
      intro="These Terms of Use govern your use of syfinor.com (the “website”), operated by Syfinor Technologies Private Limited (“Syfinor”, “we”, “us”). By using the website, you agree to these terms. If you do not agree, please do not use the website."
    >
      <Section n={1} title="About this website">
        <p>
          This website provides general information about Syfinor, our services and our products. It is intended for
          businesses and professionals in the banking and financial services industry.
        </p>
      </Section>

      <Section n={2} title="Information only — no offer or advice">
        <List
          items={[
            'Content on this website is for general information only and may change without notice. It does not constitute an offer, a proposal, or professional, legal, financial or regulatory advice.',
            'Descriptions of services, products, timelines, service levels (such as uptime or response targets) and capabilities are indicative. The scope, service levels and terms of any engagement are defined only in a written agreement signed by Syfinor and the client.',
            'Products marked “In Development” or “Coming Soon” are under development; their features and availability may change.',
          ]}
        />
      </Section>

      <Section n={3} title="Intellectual property">
        <p>
          The website design, text, graphics, illustrations and the Syfinor name and logo are owned by or licensed to
          Syfinor and are protected by intellectual property laws. Product names including SyWatch, SyNotify, SyBus, TCIBAdapter and
          SyFiS are names of Syfinor products. You may view and print pages for your own internal business reference, but
          you may not copy, modify, republish or use our content or branding for any other purpose without our prior
          written permission.
        </p>
      </Section>

      <Section n={4} title="Third-party trademarks">
        <p>
          Oracle, FLEXCUBE, Java and related marks and logos are trademarks or registered trademarks of Oracle Corporation
          and/or its affiliates. SWIFT is a trademark of S.W.I.F.T. SC. WhatsApp, LinkedIn and other third-party names and
          logos belong to their respective owners. Their use on this website is for identification purposes only and does
          not imply endorsement by those owners, except where a relationship is expressly stated.
        </p>
      </Section>

      <Section n={5} title="Acceptable use">
        <p>When using this website, you agree not to:</p>
        <List
          items={[
            'use it for any unlawful purpose or in breach of these terms;',
            'submit false, misleading, abusive or unsolicited promotional content through the contact form or chat;',
            'attempt to gain unauthorised access to the website, its hosting or any connected system, or interfere with its operation; or',
            'use automated tools to scrape, copy or overload the website.',
          ]}
        />
      </Section>

      <Section n={6} title="Links to other websites">
        <p>
          The website contains links to third-party websites and services (such as LinkedIn and WhatsApp). We do not
          control and are not responsible for their content, availability or privacy practices. Your use of them is at
          your own risk and subject to their terms.
        </p>
      </Section>

      <Section n={7} title="Disclaimer and limitation of liability">
        <p>
          The website is provided on an “as is” and “as available” basis. While we take care to keep information accurate
          and up to date, we make no warranties about its completeness, accuracy or availability, and we do not guarantee
          that the website will be uninterrupted or free of errors or harmful components.
        </p>
        <p>
          To the fullest extent permitted by law, Syfinor will not be liable for any indirect, incidental or consequential
          loss, or for any loss of data, profit or business, arising from your use of, or reliance on, this website.
          Nothing in these terms limits any liability that cannot be excluded under applicable law.
        </p>
      </Section>

      <Section n={8} title="Privacy">
        <p>
          Our handling of personal data submitted through this website is described in our{' '}
          <a href="/privacy/" className="text-[#00A39B] font-semibold hover:underline">Privacy Policy</a>.
        </p>
      </Section>

      <Section n={9} title="Governing law and jurisdiction">
        <p>
          These terms are governed by the laws of India. The courts at Bengaluru, Karnataka shall have exclusive
          jurisdiction over any dispute arising out of or in connection with these terms or your use of the website.
        </p>
      </Section>

      <Section n={10} title="Changes to these terms">
        <p>
          We may update these terms from time to time. The “Last updated” date above shows when they were last changed.
          Continued use of the website after changes are posted means you accept the updated terms.
        </p>
      </Section>

      <Section n={11} title="Contact us">
        <p>For questions about these terms, please contact:</p>
        <ContactBox />
      </Section>
    </LegalPage>
  );
}
