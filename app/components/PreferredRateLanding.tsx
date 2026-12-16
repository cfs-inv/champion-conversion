
"use client";

import Image from "next/image";
import { Suspense } from "react";

import Footer from "../components/Footer";
import LoanForm from "../components/LoanForm";
import Steps from "../components/Steps";
import FAQAccordion from "../components/FAQAccordion";
import FinalCTA from "../components/FinalCTA";


import { preferredRateData } from "../data/preferredRateData";

type State = "CA" | "AZ";

type PreferredRateLandingProps = {
  state: State;
};

export default function PreferredRateLanding({
  state,
}: PreferredRateLandingProps) {
  const data = preferredRateData[state];

  const stateName =
    state === "CA" ? "California" : "Arizona";

  const formSlug =
    state === "CA" ? "california" : "arizona";

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <main className="champion-landing preferred-rate-landing" id="top">
        <div className="champion-container">

          {/* BRAND HEADING */}
          <section className="champion-hero">
            <div className="champion-brand-heading">

  <div className="champion-brand">
    <Image
      src="/images/championlogo_web.webp"
      alt="Champion Cash Loans"
      width={220}
      height={60}
      priority
      className="champion-logo"
    />
  </div>

  <span
    className="champion-heading-divider"
    aria-hidden="true"
  />

  <h1 className="champion-headline">
    Preferred Rate{" "}
    <span className="champion-headline-accent">
      Program.
    </span>
  </h1>

  <div className="champion-contact">
    <span>Questions about your application?</span>
    <a href="tel:+18887981970">
      ☎ CALL US (888) 798-1970
    </a>
  </div>

</div>

            <p className="champion-subheading">
              {data.subheading}
            </p>

            {/* PROGRAM HIGHLIGHTS */}
            <div className="champion-highlights">
              {data.highlights.map((highlight, index) => (
                <div
                  className="champion-highlight"
                  key={`${state}-highlight-${index}`}
                >
                  <div className="champion-highlight-inner">
                    <span
                      className="champion-check"
                      aria-hidden="true"
                    >
                      ✓
                    </span>

                    <span className="champion-highlight-text">
                      {highlight}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* HERO IMAGE + APPLICATION FORM */}
            <div className="champion-conversion-grid">
              <div className="champion-image-column">
                <Image
                  src={data.heroImage}
                  alt={`Preferred Rate Program in ${stateName}`}
                  width={900}
                  height={700}
                  priority
                  className="champion-hero-image"
                />

                <div className="preferred-rate-hero-copy">
                  <h2>Explore Your Loan Options</h2>

                  <p>
                    Start your application and provide the information
                    needed to review your eligibility for the Preferred
                    Rate Program.
                  </p>
                </div>
              </div>

              <div className="champion-form-column">
                <Suspense
                  fallback={
                    <div className="preferred-rate-form-loading">
                      Loading application...
                    </div>
                  }
                >
                  <LoanForm
                    slug={formSlug}
                    lang="en"
                    attribution={data.attribution}
                  />
                </Suspense>
              </div>
            </div>
          </section>

          {/* PROGRAM OVERVIEW + ELIGIBILITY */}
          <section className="preferred-rate-details">
            <div className="preferred-rate-overview">
              <h2 className="champion-section-title">
                A Preferred Rate Option for Qualified Applicants
              </h2>

              <p>
                The Preferred Rate Program offers qualified applicants
                a loan with an annual percentage rate of up to{" "}
                {data.program.maximumAPR}, including all fees, and a
                repayment period of {data.program.repaymentPeriod}.
              </p>

              <p>
                To be considered for this program, applicants must meet
                all eligibility requirements listed below.
              </p>
            </div>

            <div className="preferred-rate-eligibility">
              <h2 className="champion-section-title">
                {data.eligibility.title}
              </h2>

              <ul className="preferred-rate-requirements">
                {data.eligibility.requirements.map(
                  (requirement, index) => (
                    <li key={`${state}-requirement-${index}`}>
                      <span
                        className="champion-check"
                        aria-hidden="true"
                      >
                        ✓
                      </span>

                      <span>{requirement}</span>
                    </li>
                  )
                )}
              </ul>

              <p className="preferred-rate-eligibility-note">
                {data.eligibility.note}
              </p>
            </div>
          </section>

          {/* STEPS + FAQ */}
          <section className="champion-information">
            <div className="champion-information-grid">
              <div className="champion-steps-column">
                <h2 className="champion-section-title">
                  How the Application Process Works
                </h2>

                <Steps lang="en" />
              </div>

              <div className="champion-faq-column">
                <h2 className="champion-section-title">
                  Frequently Asked Questions
                </h2>

                <FAQAccordion items={data.faqs} />
              </div>
            </div>
          </section>

          {/* LOAN TERMS + DISCLOSURES */}
          <section className="preferred-rate-disclosures">
            <h2 className="champion-section-title">
              {data.program.title}
            </h2>

            <div className="preferred-rate-terms-grid">
              <div className="preferred-rate-term">
                <span className="preferred-rate-term-label">
                  Repayment Period
                </span>

                <strong>{data.program.repaymentPeriod}</strong>
              </div>

              <div className="preferred-rate-term">
                <span className="preferred-rate-term-label">
                  Maximum APR
                </span>

                <strong>
                  {data.program.maximumAPR}
                </strong>

                <span>Including all fees</span>
              </div>

              <div className="preferred-rate-term">
                <span className="preferred-rate-term-label">
                  Maximum Loan-to-Value
                </span>

                <strong>{data.program.maximumLTV}</strong>
              </div>
            </div>

            <div className="preferred-rate-example">
              <h3>Representative Loan Example</h3>

              <p>
                A {data.program.representativeExample.loanAmount} loan
                repaid over{" "}
                {data.program.representativeExample.repaymentPeriod} at
                an APR of {data.program.representativeExample.APR},
                including all fees:
              </p>

              <div className="preferred-rate-example-grid">
                <div>
                  <span>Monthly Payment</span>
                  <strong>
                    {
                      data.program.representativeExample
                        .monthlyPayment
                    }
                  </strong>
                </div>

                <div>
                  <span>Total Repayment</span>
                  <strong>
                    {
                      data.program.representativeExample
                        .totalRepayment
                    }
                  </strong>
                </div>
              </div>
            </div>

            <div className="preferred-rate-lender-disclosure">
              <h3>{data.disclosures.title}</h3>

              <p>{data.disclosures.lenderStatement}</p>

              <p>
                All eligibility requirements must be met to qualify
                for the Preferred Rate Program. Meeting the stated
                requirements does not guarantee loan approval.
              </p>
            </div>
          </section>

          {/* RETURN TO APPLICATION */}
          <FinalCTA lang="en" />

        </div>
      </main>

      {/* MANDATORY FOOTER */}
      <Footer lang="en" />

      {/* FAQ STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
    </>
  );
}
