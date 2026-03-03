import Link from 'next/link'
import { Shield } from 'lucide-react'

export const metadata = {
  title: 'Privacy Policy | SkillLearn',
  description: 'Learn how SkillLearn collects, uses, and protects your personal information. Read our comprehensive privacy policy.',
}

export default function PrivacyPage() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: February 2026</p>
        </div>

        <div className="space-y-10">
          {/* Information We Collect */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Information We Collect</h2>
            <p className="text-muted-foreground mb-4">
              At SkillLearn, we collect information that you provide directly to us when you create an account,
              enroll in courses, participate in live classes, or contact our support team. This includes your name,
              email address, phone number, billing information, and any other details you choose to share with us.
            </p>
            <p className="text-muted-foreground mb-4">
              We also automatically collect certain technical information when you use our platform, including your
              IP address, browser type, operating system, device identifiers, pages visited, time spent on pages,
              and referring URLs. This data helps us understand how our platform is used and improve your experience.
            </p>
            <p className="text-muted-foreground">
              Additionally, we may collect information about your learning progress, course completions, quiz scores,
              and interaction patterns within our platform. This information is used to personalize your learning
              experience and provide relevant course recommendations.
            </p>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">
              We use the information we collect to provide, maintain, and improve our services. This includes
              processing your course enrollments, facilitating payments, delivering course content, and enabling
              communication between students and instructors during live classes.
            </p>
            <p className="text-muted-foreground mb-4">
              Your information also helps us personalize your learning experience by recommending courses based on
              your interests and progress, sending you relevant notifications about new courses, upcoming live classes,
              and platform updates that may be of interest to you.
            </p>
            <p className="text-muted-foreground">
              We may use aggregated, anonymized data for analytics purposes, including understanding usage trends,
              measuring the effectiveness of our courses, and conducting research to improve our educational offerings.
              This aggregated data cannot be used to identify you personally.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Cookies</h2>
            <p className="text-muted-foreground mb-4">
              SkillLearn uses cookies and similar tracking technologies to enhance your browsing experience. Cookies
              are small text files stored on your device that help us remember your preferences, keep you logged in,
              and understand how you interact with our platform.
            </p>
            <p className="text-muted-foreground mb-4">
              We use essential cookies that are necessary for the platform to function properly, including session
              cookies for authentication and security cookies to prevent fraud. We also use analytics cookies to
              track usage patterns and performance cookies to optimize page load times.
            </p>
            <p className="text-muted-foreground">
              You can manage your cookie preferences through your browser settings. Please note that disabling
              certain cookies may affect the functionality of our platform. For more information about the specific
              cookies we use, please contact our support team.
            </p>
          </section>

          {/* Third-Party Services */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Third-Party Services</h2>
            <p className="text-muted-foreground mb-4">
              We may share your information with trusted third-party service providers who assist us in operating
              our platform. These include payment processors for handling transactions, cloud hosting providers
              for storing data securely, and email service providers for sending communications.
            </p>
            <p className="text-muted-foreground mb-4">
              All third-party service providers are contractually obligated to protect your information and use it
              only for the purposes we specify. We do not sell, trade, or rent your personal information to third
              parties for their marketing purposes.
            </p>
            <p className="text-muted-foreground">
              Our platform may contain links to external websites or services that are not operated by us. We are
              not responsible for the privacy practices of these third-party sites. We encourage you to review
              the privacy policies of any external sites you visit through links on our platform.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Your Rights</h2>
            <p className="text-muted-foreground mb-4">
              You have the right to access, update, or delete your personal information at any time. You can
              manage most of your account information directly through your dashboard settings. If you need
              assistance with data requests, our support team is available to help.
            </p>
            <p className="text-muted-foreground mb-4">
              You may opt out of receiving promotional emails by clicking the unsubscribe link in any marketing
              email or by adjusting your notification preferences in your account settings. Please note that
              transactional emails related to your account and enrollments cannot be opted out of.
            </p>
            <p className="text-muted-foreground">
              If you wish to delete your account entirely, you can submit a request through our support page.
              We will process your request within 30 days and remove your personal data from our active systems,
              though some information may be retained in backups for a limited period as required by law.
            </p>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Data Security</h2>
            <p className="text-muted-foreground mb-4">
              We implement industry-standard security measures to protect your personal information from
              unauthorized access, alteration, disclosure, or destruction. This includes encryption of data
              in transit and at rest, regular security audits, and access controls for our team members.
            </p>
            <p className="text-muted-foreground mb-4">
              While we take every reasonable precaution to safeguard your data, no method of electronic storage
              or transmission over the internet is completely secure. We cannot guarantee absolute security but
              are committed to promptly addressing any security incidents that may occur.
            </p>
            <p className="text-muted-foreground">
              We regularly review and update our security practices to align with evolving threats and best
              practices. Our infrastructure is hosted on reputable cloud platforms that maintain compliance
              with international security standards.
            </p>
          </section>

          {/* Contact Us */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions, concerns, or requests regarding this Privacy Policy or our data
              practices, please do not hesitate to reach out to us. We are committed to addressing your
              inquiries promptly and transparently.
            </p>
            <p className="text-muted-foreground">
              You can contact us by email at{' '}
              <a href="mailto:support@skilllearn.com" className="text-primary hover:underline">
                support@skilllearn.com
              </a>
              , or visit our{' '}
              <Link href="/support" className="text-primary hover:underline">
                Support page
              </Link>{' '}
              to submit a detailed inquiry. We aim to respond to all privacy-related requests within 48 hours.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
