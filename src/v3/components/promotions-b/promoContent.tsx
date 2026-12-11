import type { ReactNode } from 'react';

/** A part of an offer's page: paragraphs and lists, in order */
export type PromoBlock = { p: ReactNode } | { ul: ReactNode[] } | { ol: ReactNode[] };
export type PromoSection = { title: string; blocks: PromoBlock[] };
export type PromoContent = { lead: string; sections: PromoSection[] };

/**
 * Each offer's details, from the live site's promotion pages (epiisod.com/en-au/promotions),
 * keyed by the offer's title. The parts that had no heading there have one here, so they
 * can be listed in PROMO CONTENTS.
 */
export const PROMO_CONTENT: Record<string, PromoContent> = {
  'Save 3% with Direct Debit': {
    lead: 'A simpler way to pay, with a little extra saving built in.',
    sections: [
      {
        title: 'The offer',
        blocks: [
          {
            p: 'Pay your rent by Direct Debit from an Australian bank account and enjoy 3% off the standard weekly rent throughout your tenancy. Once it’s set up, your payments happen automatically, so there’s one less thing to think about.',
          },
        ],
      },
      {
        title: 'Why pay by Direct Debit?',
        blocks: [
          {
            ul: [
              '3% off your weekly rent',
              'Automatic, hassle-free payments',
              'No need to keep track of payment due dates',
              'Secure and easy to manage',
            ],
          },
        ],
      },
      {
        title: 'Terms & Conditions',
        blocks: [
          { p: 'The advertised discounted rent includes a 3% discount.' },
          {
            p: 'The 3% discount applies when rent is paid via an approved electronic bank transfer funded from an Australian bank account, including Direct Debit.',
          },
          {
            p: 'Students are given a two-week grace period from the commencement date of their tenancy to establish an Australian bank account. During this period, the discounted rent will continue to apply.',
          },
          {
            p: 'If rent is paid using a payment method other than an approved electronic bank transfer, the discount will not apply to the relevant rent instalment(s), and the standard rent will be payable.',
          },
          { p: 'The discount applies only to eligible rental charges and is not redeemable for cash or transferable.' },
          { p: 'EPIISOD reserves the right to amend or withdraw this offer where required by law or operational requirements.' },
        ],
      },
    ],
  },

  'Save Up to $40/week on Your Commute': {
    lead: 'Students who commute to their university by public transport can receive up to $40 per week in transport allowance — helping you reduce travel costs and focus on what matters most.',
    sections: [
      {
        title: 'Transport Allowance for Students',
        blocks: [
          {
            p: 'At EPIISOD, we’re committed to making your student life easier and more accessible. Students who commute to their university by public transport can receive up to $40 per week in transport allowance — helping you reduce travel costs and focus on what matters most.',
          },
        ],
      },
      {
        title: 'Allowance Details',
        blocks: [
          {
            ul: [
              <>
                <strong>$20 per week</strong> for students commuting 10–15 km from EPIISOD to their institution via public transport.
              </>,
              <>
                <strong>$40 per week</strong> for students commuting more than 15 km from EPIISOD to their institution via public transport.
              </>,
            ],
          },
        ],
      },
      {
        title: 'Terms & Conditions',
        blocks: [
          {
            ul: [
              'Eligibility is assessed at EPIISOD’s discretion, and final approval rests with EPIISOD.',
              'Allowances are provided as account credits, processed on a fortnightly basis throughout the lease term.',
              'Transportation allowance will not be applied to rent free period.',
              'This exclusive offer applies only to 48- or 52-week lease.',
              'This exclusive offer only applies to move-in before 31 March 2027.',
              'Offer is valid for a limited time and subject to availability.',
              'EPIISOD may amend or cancel the promotion at any time without prior notice.',
              'In the event of a lease transfer or cancellation, all promotional incentives — including transport allowances — will be voided.',
              'This promotion cannot be applied retrospectively to existing bookings.',
              'The Transportation Allowance Promotion is not available in conjunction with the 6 Weeks Free Promotion for Signature Studio (City and Pool).',
              'Rebookers whose lease starts on or before 28 February will enjoy $25 per week for commuting 10-15km to their institution and $50 per week for commuting over 15km to their institution.',
              'This promotional offer is only available to Tenants who pay rent via an Approved Payment Method (direct debit or bank transfer from an Australian bank account) and maintain that payment method throughout their tenancy from the second month onwards.',
            ],
          },
        ],
      },
    ],
  },

  'Limited Time Free Weeks Offer': {
    lead: 'Receive 2 weeks free rent for a 52-week lease, 1 week free rent for a 48-week/44-week/24-week lease.',
    sections: [
      {
        title: 'The Details',
        blocks: [
          {
            ul: [
              'Receive 2 weeks free rent for a 52-week lease, 1 week free rent for a 48-week/44-week/24-week lease',
              'Free weeks are applied at the end of the lease term',
            ],
          },
        ],
      },
      {
        title: 'How to Get Started',
        blocks: [
          {
            ol: [
              <>
                <strong>Book Your Room</strong>
                <ul>
                  <li>Visit our website and explore your options</li>
                  <li>Select your ideal room</li>
                  <li>Fill in your details, selecting a 24-, 44-, 48- or 52-week lease</li>
                </ul>
              </>,
              <>
                <strong>Complete Your Booking</strong>
                <ul>
                  <li>Submit your booking</li>
                  <li>The EPIISOD team will reach out to you to confirm your booking</li>
                  <li>Pay a one-week holding deposit to secure your spot</li>
                </ul>
              </>,
              <strong>You’re set to begin a new chapter at EPIISOD!</strong>,
            ],
          },
        ],
      },
      {
        title: 'Terms & Conditions',
        blocks: [
          {
            ul: [
              'Booking must be made as a single reservation and cannot be split into multiple bookings.',
              'This offer is valid until 23:59hr 31st September 2026 (Sydney time), and is subject to room availability.',
              'This offer applies to contracts that start between 1 December 2026 and 28 February 2027. For contracts that start on or before 30 November 2026, please contact empsydney@empiisod.com for more free-week promotion details.',
              'EPIISOD reserves the right to cancel or amend this promotion at any time without prior notice.',
              'In the event of a lease transfer or cancellation, all promotional incentives will be voided.',
              'This promotion cannot be applied retrospectively to existing bookings.',
              'This offer is not applicable to the $699/week rate for the Signature Studio (Urban).',
              'This promotional offer is only available to Tenants who pay rent via an Approved Payment Method (direct debit or bank transfer from an Australian bank account) and maintain that payment method throughout their tenancy from the second month onwards.',
            ],
          },
        ],
      },
    ],
  },

  'Pay in Full, Save $500': {
    lead: 'Secure your room for a 48-week or 52-week lease and enjoy a $500 rebate when you pay your rent in full.',
    sections: [
      {
        title: 'Pay-in-Full Rent Rebate',
        blocks: [
          {
            p: 'Secure your room for a 48-week or 52-week lease and enjoy a $500 rebate when you pay your rent in full. It’s our way of helping you start the year feeling confident, prepared, and fully settled.',
          },
          { p: 'This offer is available for a limited time only and subject to room availability.' },
        ],
      },
      {
        title: 'The Details',
        blocks: [{ ul: ['$500 rebate for paying in full for a 48-week or 52-week lease.'] }],
      },
      {
        title: 'Terms & Conditions',
        blocks: [
          {
            ul: [
              'Rent rebate is applied to the tenant’s account and is not transferable, refundable, or redeemable for cash.',
              'Booking must be made as a single reservation and cannot be split into multiple bookings.',
              'Offer is valid for a limited time only and is subject to room availability.',
              'EPIISOD reserves the right to cancel or amend this promotion at any time without prior notice.',
              'In the event of a lease transfer or cancellation, all promotional incentives will be voided.',
              'This promotion cannot be applied retrospectively to existing bookings.',
            ],
          },
        ],
      },
    ],
  },

  'Flexible Short Stay from 12 Weeks To Fit Your Needs': {
    lead: 'Need a place for less than the usual long-term lease? EPIISOD now offers Short Stay options from just 12 weeks.',
    sections: [
      {
        title: 'Short Stays from 12 Weeks',
        blocks: [
          {
            p: 'Need a place for less than the usual long-term lease? EPIISOD now offers Short Stay options from just 12 weeks. Perfect for exchange students, semester stays, internships, project placements, or anyone who wants premium student living with more flexibility.',
          },
          {
            p: 'Stay in a newly launched residence at Macquarie Park and enjoy stylish spaces, brand-new amenities, and a location just moments from Macquarie University, Macquarie Centre, and nearby train stations.',
          },
        ],
      },
      {
        title: 'Why Choose EPIISOD Short Stay?',
        blocks: [
          {
            ul: [
              'Minimum stay from 12 weeks',
              'Flexible options to suit your plans',
              'Fully furnished premium studios',
              'Brand-new facilities and shared spaces',
              'Prime Macquarie Park location',
            ],
          },
        ],
      },
      {
        title: 'Short Stay Offers',
        blocks: [
          {
            ul: [
              <>
                <strong>Signature Studio (All Views)</strong>
                <br />
                Select from Garden / Urban / Pool / City View. From $816/week, minimum 12-week lease.
                <br />
                Contract start date: from now until 30 November 2026. Latest contract end date: 12 February 2027.
              </>,
              <>
                <strong>Aspect Studio (All Views)</strong>
                <br />
                Select from Garden / Urban / Pool / City View. From $826/week, minimum 12-week lease.
                <br />
                Contract start date: from now until 30 November 2026. Latest contract end date: 12 February 2027.
              </>,
            ],
          },
        ],
      },
      {
        title: 'Live More, Commit Less',
        blocks: [
          {
            p: 'Whether you’re staying for one semester or need a shorter lease that fits your schedule, EPIISOD gives you the freedom to stay your way.',
          },
        ],
      },
      {
        title: 'The Details',
        blocks: [
          {
            ul: [
              'Short Stay lease terms from just 12 weeks',
              'Flexible contract dates are applicable to room types: Signature Studio and Aspect Studio',
            ],
          },
        ],
      },
      {
        title: 'Terms & Conditions',
        blocks: [
          {
            ul: [
              'Booking must be made as a single reservation and cannot be split into multiple bookings.',
              'EPIISOD reserves the right to cancel or amend this promotion at any time without prior notice.',
              'In the event of a lease transfer or cancellation, all promotional incentives will be voided.',
              'This promotion cannot be applied retrospectively to existing bookings.',
            ],
          },
        ],
      },
    ],
  },

  'Refer a Friend - Double the Joy, $600 in Rewards!': {
    lead: 'Refer a friend to EPIISOD and you’ll both receive a $300 rent credit once they move in.',
    sections: [
      {
        title: 'Choose Your Neighbours',
        blocks: [
          {
            p: 'At EPIISOD, we believe the best neighbors are the ones you choose yourself. When you refer a friend to join our community, we want to say thank you with a bonus that benefits both of you.',
          },
        ],
      },
      {
        title: 'The Reward',
        blocks: [
          {
            p: 'When your friend signs a lease with us, we’ll apply a $300 rent credit to both your account and theirs. That’s a total value of $600 back into your pockets!',
          },
          {
            ul: [
              <>
                <strong>Total Value:</strong> $600 ($300 each)
              </>,
              <>
                <strong>Convenience:</strong> Applied directly to your resident accounts
              </>,
              <>
                <strong>Transparent:</strong> All credits are inclusive of GST
              </>,
            ],
          },
        ],
      },
      {
        title: 'How it Works',
        blocks: [
          { p: 'To ensure you both receive your credit, please follow these simple steps:' },
          {
            ol: [
              <>
                <strong>Fill up and Submit the Form:</strong> Download and complete the referral form on this page. Or Swing by the
                reception to pick up a copy. Fill it out with your details and your friend’s, and hand it back to us or email us at
                empsydney@epiisod.com before they complete their booking.
              </>,
              <>
                <strong>Secure the Stay:</strong> Help your friend book a 48-week or 52-week lease. It’s quick, easy, and just a few clicks
                away.
              </>,
              <>
                <strong>The New Resident Checklist:</strong> The referral reward is confirmed once your friend:
                <ul>
                  <li>Signs a Residential Agreement for a minimum of 48 weeks.</li>
                  <li>Pays the required bond (4 weeks’ fees).</li>
                  <li>Pays the holding deposit (1 week’s fees).</li>
                </ul>
              </>,
            ],
          },
        ],
      },
      {
        title: 'What Happens Next?',
        blocks: [
          {
            p: 'Once your friend officially moves in, we’ll apply a $300 credit to both of your accounts. No fine print, just real benefits. Sit back, relax, and enjoy your credit!',
          },
        ],
      },
      {
        title: 'The Essentials',
        blocks: [
          {
            ul: [
              <>
                <strong>Who is eligible?</strong> All current residents who refer a new face to our community.
              </>,
              <>
                <strong>What’s the catch?</strong> Just ensure they sign for a full academic year (48 or 52 weeks) and haven’t lived with us
                before.
              </>,
              <>
                <strong>The Bonus:</strong> Your credits are applied directly to your rent—non-transferable and non-refundable, but 100%
                helpful for your budget!
              </>,
            ],
          },
        ],
      },
      {
        title: 'Terms & Conditions',
        blocks: [
          {
            p: 'The referred friend must be a first-time EPIISOD resident. Both parties must sign a 48 or 52-week Residential Agreement. Credits are not redeemable for cash. This program cannot be combined with agent referrals. EPIISOD Macquarie reserves the right to modify or terminate this promotion at any time.',
          },
          {
            p: 'The referral credit will be issued during the third month of the referee’s lease and applied to both the referrer’s and referee’s accounts. If the referrer has already moved out, the credit may be issued via bank transfer to their designated account.',
          },
        ],
      },
    ],
  },
};
