import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How this website handles the information you share with us.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="November 2026">
      <p>
        This website is operated by an authorized channel partner of Mahalaxmi Infra
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;). This policy explains what information we
        collect through the website and how we use it.
      </p>

      <h2>Information we collect</h2>
      <p>We only collect what you type into our enquiry forms:</p>
      <ul>
        <li>Your name and mobile number</li>
        <li>Your email address (optional)</li>
        <li>The project you are interested in, and any message you write</li>
      </ul>

      <h2>How your enquiry reaches us</h2>
      <p>
        When you submit an enquiry form, your device opens WhatsApp with a pre-filled
        message containing the details above. Your enquiry is sent to us only when you tap
        &ldquo;Send&rdquo; in WhatsApp. This website does not store your form details on its
        own servers. Once sent, the message is handled by WhatsApp under WhatsApp&rsquo;s own
        terms and privacy policy.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and call you back</li>
        <li>To share project details, pricing and availability</li>
        <li>To arrange site visits and guide you on documents and loans</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Sharing</h2>
      <p>
        We may share your enquiry with Mahalaxmi Infra and its authorised representatives, only
        as needed to deal with your enquiry or booking, or where the law requires it.
      </p>

      <h2>Cookies, maps and third-party content</h2>
      <p>
        We do not currently use advertising or analytics cookies. Some content is loaded from
        other sites, including the Google Maps embed on our Contact page and images, event
        photos and article previews hosted by Mahalaxmi Infra. Links to YouTube, Instagram and
        mahalaxmiinfra.in take you to sites with their own privacy policies.
      </p>

      <h2>How long we keep information</h2>
      <p>
        We keep enquiry details only as long as needed to deal with your enquiry, or as the law
        requires.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to correct or delete the details you shared, or to stop contacting you, by
        calling or writing to us using the details below. We handle personal data in line with
        applicable Indian law.
      </p>

      <h2>Children</h2>
      <p>This website is not intended for anyone under 18 years of age.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date above shows the latest version.</p>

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