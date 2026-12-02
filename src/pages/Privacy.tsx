import { Container, PageIntro } from "../components/ui";
import { site } from "../config/site";
import { useSeo } from "../lib/seo";

export default function Privacy() {
  useSeo({ title: "Privacy", description: "How Wynex Institute uses the details you share on this website.", path: "/privacy" });
  return (
    <>
      <PageIntro title="Privacy" />
      <Container className="max-w-prose space-y-4 py-12 text-[17px] leading-relaxed">
        <p>When you join the waitlist, we collect your name, email, phone number and the course or sector you chose.</p>
        <p>We use these details only to tell you about enrolment and to answer your questions. We don’t sell or share them with advertisers.</p>
        <p>For learners under 18, we ask for a parent’s or guardian’s consent before enrolment, as required by India’s Digital Personal Data Protection rules.</p>
        <p>
          To see, correct or delete your details, write to{" "}
          <a className="font-semibold text-brand hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </Container>
    </>
  );
}
