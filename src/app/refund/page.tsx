import Link from 'next/link'
import { RotateCcw } from 'lucide-react'

export const metadata = {
  title: 'Refund Policy | SkillLearn',
  description: 'Understand our refund policy including eligibility criteria, process, timelines, and exceptions for courses purchased on SkillLearn.',
}

export default function RefundPage() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <RotateCcw className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Refund Policy</h1>
          <p className="text-muted-foreground">Last updated: February 2026</p>
        </div>

        <div className="space-y-10">
          {/* Eligibility */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Eligibility</h2>
            <p className="text-muted-foreground mb-4">
              We want you to be completely satisfied with your learning experience on SkillLearn. If a course
              does not meet your expectations, you may be eligible for a full refund under the following
              conditions.
            </p>
            <p className="text-muted-foreground mb-4">
              Refund requests must be submitted within 7 days of the original purchase date. To qualify, you
              must not have completed more than 25% of the course content, including watching videos, completing
              assignments, and downloading resources.
            </p>
            <p className="text-muted-foreground">
              Courses purchased during promotional events or with discount coupons are also eligible for refunds,
              provided they meet the same criteria. The refund amount will reflect the actual amount paid after
              any discounts were applied.
            </p>
          </section>

          {/* Process */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Process</h2>
            <p className="text-muted-foreground mb-4">
              To request a refund, log in to your SkillLearn account and navigate to your dashboard. Find the
              course you wish to request a refund for and click the &ldquo;Request Refund&rdquo; option. You will
              be asked to provide a brief reason for your request, which helps us improve our courses.
            </p>
            <p className="text-muted-foreground">
              Alternatively, you can submit a refund request by contacting our support team through the{' '}
              <Link href="/support" className="text-primary hover:underline">
                Support page
              </Link>{' '}
              or by emailing{' '}
              <a href="mailto:support@skilllearn.com" className="text-primary hover:underline">
                support@skilllearn.com
              </a>
              . Please include your order ID and the reason for the refund in your message.
            </p>
          </section>

          {/* Timeline */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Timeline</h2>
            <p className="text-muted-foreground mb-4">
              Once your refund request is submitted, our team will review it within 2-3 business days. You will
              receive an email notification confirming whether your refund has been approved or if additional
              information is needed.
            </p>
            <p className="text-muted-foreground">
              Approved refunds are processed within 5-10 business days and credited back to your original payment
              method. Credit card refunds may take an additional 3-5 business days to appear on your statement,
              depending on your bank or financial institution.
            </p>
          </section>

          {/* Exceptions */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Exceptions</h2>
            <p className="text-muted-foreground mb-4">
              Certain purchases are not eligible for refunds. These include courses where more than 25% of the
              content has been consumed, courses purchased more than 7 days ago, and any course for which a
              certificate of completion has already been issued.
            </p>
            <p className="text-muted-foreground mb-4">
              Live class registrations are non-refundable once the class has been attended or if the cancellation
              request is made less than 24 hours before the scheduled session. However, if a live class is
              cancelled by the instructor, a full refund will be issued automatically.
            </p>
            <p className="text-muted-foreground">
              Bundle or subscription-based purchases may have separate refund terms as specified at the time of
              purchase. Please review the specific terms for bundled offerings before making your purchase.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Contact</h2>
            <p className="text-muted-foreground mb-4">
              If you have questions about our refund policy or need assistance with a refund request, our support
              team is here to help. We strive to make the refund process as smooth and transparent as possible.
            </p>
            <p className="text-muted-foreground">
              Reach out to us at{' '}
              <a href="mailto:support@skilllearn.com" className="text-primary hover:underline">
                support@skilllearn.com
              </a>{' '}
              or visit our{' '}
              <Link href="/support" className="text-primary hover:underline">
                Support page
              </Link>{' '}
              to submit your inquiry. Our team is available Monday through Friday, 9am to 6pm IST.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
