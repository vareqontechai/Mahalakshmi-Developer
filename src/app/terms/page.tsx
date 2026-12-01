import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using this website and the information on it.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="November 2026">
      <p>
        By using this website you agree to these terms. If you do not agree, please do not use
        the website.
      </p>

      <h2>About this website</h2>
      <p>
        This website is operated by an authorized channel partner of Mahalaxmi Infra. It is not
        the developer&rsquo;s official website. The developer&rsquo;s official website is{" "}
        <a href="https://mahalaxmiinfra.in" target="_blank" rel="noopener noreferrer">
          mahalaxmiinfra.in
        </a>
        .
      </p>

      <h2>Information only, not an offer</h2>
      <p>
        Everything on this website is general information. It is not an offer, invitation or
        contract. Any booking is made only through proper written documents with the developer.
      </p>

      <h2>Project information</h2>
      <ul>
        <li>
          Images, plans, amenities and specifications are for representation only. Many images
          are artist&rsquo;s impressions and may differ from the final development.
        </li>
        <li>
          Plot sizes, prices, offers, availability and timelines can change without notice.
          Please confirm current details with us before you decide.
        </li>
        <li>
          Please visit the site and check all documents yourself before buying. You can verify
          project registrations on the MahaRERA website (maharera.maharashtra.gov.in).
        </li>
      </ul>

      <h2>Registration</h2>
      <p>
        Project registration numbers are shown on the project pages. Our MahaRERA agent
        registration number is {site.reraAgentNo}.
      </p>

      <h2>Third-party content</h2>
      <p>
        Logos, names, project images, event photos and article previews belong to Mahalaxmi Infra
        or their respective owners. Please do not copy or reuse them without permission. We are not
        responsible for the content of other websites we link to.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Please do not misuse the website, send false enquiries, or try to disrupt or gain
        unauthorised access to it.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The website is provided &ldquo;as is&rdquo;. We try to keep it accurate, but we do not
        guarantee that it is complete or error-free, and we are not liable for decisions made
        only on the basis of what you read here.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts at Nagpur, Maharashtra have
        jurisdiction over any dispute.
      </p>

      <h2>Contact us</h2>
      <p>
        Phone: <a href={site.phoneHref}>{site.phone}</a>
        <br />
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        <br />
        Address: {site.address}
      </p>
    </LegalPage>
  );
}