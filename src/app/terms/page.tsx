import Link from 'next/link'
import { FileText } from 'lucide-react'

export const metadata = {
  title: 'Terms of Service | SkillLearn',
  description: 'Read the terms and conditions governing your use of the SkillLearn online training platform.',
}

export default function TermsPage() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: February 2026</p>
        </div>

        <div className="space-y-10">
          {/* Acceptance of Terms */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-4">
              By accessing or using the SkillLearn platform, you agree to be bound by these Terms of Service
              and all applicable laws and regulations. If you do not agree with any of these terms, you are
              prohibited from using or accessing this platform.
            </p>
            <p className="text-muted-foreground mb-4">
              These terms apply to all visitors, users, students, instructors, and any other individuals who
              access or use our services. We reserve the right to update or modify these terms at any time
              without prior notice. Your continued use of the platform following any changes constitutes
              acceptance of those changes.
            </p>
            <p className="text-muted-foreground">
              We recommend that you review these Terms of Service periodically to stay informed about any
              updates. The most current version will always be available on this page with the date of the
              last revision clearly indicated at the top.
            </p>
          </section>

          {/* User Accounts */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">User Accounts</h2>
            <p className="text-muted-foreground mb-4">
              To access certain features of our platform, you must create an account by providing accurate,
              current, and complete information. You are responsible for maintaining the confidentiality of
              your account credentials and for all activities that occur under your account.
            </p>
            <p className="text-muted-foreground mb-4">
              You must be at least 16 years of age to create an account on SkillLearn. If you are under 18,
              you must have the consent of a parent or legal guardian. You agree to notify us immediately
              of any unauthorized use of your account or any other breach of security.
            </p>
            <p className="text-muted-foreground">
              We reserve the right to suspend or terminate accounts that violate these terms, engage in
              fraudulent activity, or are inactive for an extended period. Upon termination, your right
              to use the platform will immediately cease.
            </p>
          </section>

          {/* Course Enrollment */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Course Enrollment</h2>
            <p className="text-muted-foreground mb-4">
              When you enroll in a course on SkillLearn, you are granted a personal, non-transferable,
              non-exclusive license to access the course content for your own educational purposes. This
              license does not include the right to resell, redistribute, or share course materials with
              others.
            </p>
            <p className="text-muted-foreground mb-4">
              Course access is typically granted for a lifetime from the date of enrollment, unless otherwise
              specified on the course page. However, we reserve the right to modify or remove course content
              at any time, particularly if the content becomes outdated or if an instructor requests removal.
            </p>
            <p className="text-muted-foreground">
              Certificates of completion are issued upon successfully finishing all required coursework as
              defined by the instructor. These certificates represent completion of the course and do not
              constitute professional certification or accreditation unless explicitly stated.
            </p>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Intellectual Property</h2>
            <p className="text-muted-foreground mb-4">
              All content on the SkillLearn platform, including but not limited to course materials, videos,
              text, graphics, logos, and software, is the property of SkillLearn or its content creators
              and is protected by intellectual property laws.
            </p>
            <p className="text-muted-foreground mb-4">
              You may not copy, reproduce, distribute, transmit, broadcast, display, sell, license, or
              otherwise exploit any content on the platform for any purpose without the prior written
              consent of the respective content owner. Unauthorized use may violate copyright, trademark,
              and other applicable laws.
            </p>
            <p className="text-muted-foreground">
              If you believe that any content on our platform infringes upon your intellectual property
              rights, please contact us with detailed information about the alleged infringement. We will
              investigate all valid claims and take appropriate action in accordance with applicable law.
            </p>
          </section>

          {/* Payment Terms */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Payment Terms</h2>
            <p className="text-muted-foreground mb-4">
              All prices for courses and services on SkillLearn are displayed in Indian Rupees (INR) and
              are inclusive of applicable taxes unless otherwise stated. We reserve the right to change
              pricing at any time, but changes will not affect courses you have already purchased.
            </p>
            <p className="text-muted-foreground mb-4">
              Payments are processed through secure third-party payment gateways. We accept major credit
              cards, debit cards, UPI, net banking, and select digital wallets. By making a purchase, you
              represent that you are authorized to use the chosen payment method.
            </p>
            <p className="text-muted-foreground">
              In the event of a payment failure or dispute, we may temporarily suspend your access to the
              relevant course until the issue is resolved. If you encounter any payment issues, please
              contact our support team for assistance.
            </p>
          </section>

          {/* Refund Policy */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Refund Policy</h2>
            <p className="text-muted-foreground mb-4">
              We offer a 7-day refund window for most courses purchased on SkillLearn. If you are not
              satisfied with a course, you may request a full refund within 7 days of enrollment, provided
              you have not completed more than 25% of the course content.
            </p>
            <p className="text-muted-foreground mb-4">
              Refund requests can be submitted through your dashboard or by contacting our support team.
              Approved refunds will be processed within 5-10 business days and credited back to your
              original payment method.
            </p>
            <p className="text-muted-foreground">
              For complete details about our refund process, eligibility criteria, and exceptions, please
              visit our{' '}
              <Link href="/refund" className="text-primary hover:underline">
                Refund Policy
              </Link>{' '}
              page.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Limitation of Liability</h2>
            <p className="text-muted-foreground mb-4">
              SkillLearn provides its platform and services on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis without any warranties of any kind, either express or implied. We do
              not guarantee that our platform will be uninterrupted, error-free, or free of viruses or other
              harmful components.
            </p>
            <p className="text-muted-foreground mb-4">
              In no event shall SkillLearn, its directors, employees, partners, or affiliates be liable for
              any indirect, incidental, special, consequential, or punitive damages arising from your use of
              or inability to use the platform, even if we have been advised of the possibility of such damages.
            </p>
            <p className="text-muted-foreground">
              Our total liability to you for any claims arising from your use of the platform shall not
              exceed the amount you have paid to us in the twelve months preceding the claim. This limitation
              applies to all causes of action, whether in contract, tort, or otherwise.
            </p>
          </section>

          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about these Terms of Service, please contact us. We value your
              feedback and are here to help clarify any provisions or address any concerns you may have
              regarding your use of the SkillLearn platform.
            </p>
            <p className="text-muted-foreground">
              You can reach us by email at{' '}
              <a href="mailto:support@skilllearn.com" className="text-primary hover:underline">
                support@skilllearn.com
              </a>
              , or visit our{' '}
              <Link href="/support" className="text-primary hover:underline">
                Support page
              </Link>{' '}
              for additional contact options and to submit inquiries directly.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
