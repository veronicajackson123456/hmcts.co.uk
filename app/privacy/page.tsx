import type { Metadata } from "next"
import { LegalLayout } from "@/components/legal-layout"

export const metadata: Metadata = {
  title: "GDPR & UK GDPR Privacy Policy | HMCTS LLC",
  description:
    "HMCTS LLC's comprehensive GDPR and UK GDPR privacy policy covering business data processing, lawful bases, data subject rights, and international data transfers.",
}

const sections = [
  { id: "identity-contact", title: "Identity and Contact Details of the Data Controller" },
  { id: "scope", title: "Scope and Application of This Policy" },
  { id: "personal-data", title: "The Personal Data We Process" },
  { id: "purposes-lawful-bases", title: "Purposes and Lawful Bases for Processing" },
  { id: "special-categories", title: "Special Categories of Data" },
  { id: "international-transfers", title: "International Data Transfers" },
  { id: "data-retention", title: "Data Retention" },
  { id: "data-security", title: "Data Security" },
  { id: "your-rights", title: "Your Rights as a Data Subject" },
  { id: "data-protection-officer", title: "Data Protection Officer" },
  { id: "third-party-processors", title: "Third-Party Processors and Recipients" },
  { id: "automated-decision-making", title: "Automated Decision-Making and Profiling" },
  { id: "changes", title: "Changes to This Policy" },
  { id: "contact", title: "How to Contact Us and Lodge a Complaint" },
]

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="GDPR & UK GDPR Privacy Policy"
      subtitle="Business Contacts & B2B Data Processing"
      sections={sections}
    >
      <section id="identity-contact">
        <h2>Identity and Contact Details of the Data Controller</h2>
        <p>The Data Controller in respect of personal data processed in connection with this policy is:</p>
        <div className="bg-gray-50 p-4 rounded-lg my-4">
          <p>
            <strong>Legal Name:</strong> HMCTS LLC (Hotel Management Consultants &amp; Technical Solutions)<br />
            <strong>Incorporation:</strong> State of Delaware, United States of America<br />
            <strong>Company Number:</strong> 5137554<br />
            <strong>EIN:</strong> 37-2155102<br />
            <br />
            <strong>Registered Address:</strong><br />
            131 Continental Drive, Newark, Delaware 19713, USA<br />
            <br />
            <strong>UK Operating Address:</strong><br />
            84 Swinton Hall Road, Swinton, Manchester, M27 4BJ, United Kingdom<br />
            <br />
            <strong>UK Phone:</strong> <a href="tel:+443333355520">+44 (0)333 335 5520</a><br />
            <strong>US Phone:</strong> <a href="tel:+13025991401">+1 (302) 599-1401</a><br />
            <strong>UK Email:</strong> <a href="mailto:uk@hospitalitysoftwaresolutions.com">uk@hospitalitysoftwaresolutions.com</a><br />
            <strong>US Email:</strong> <a href="mailto:usa@hospitalitysoftwaresolutions.com">usa@hospitalitysoftwaresolutions.com</a><br />
            <strong>Website:</strong> <a href="https://www.hmcts.co.uk">www.hmcts.co.uk</a>
          </p>
        </div>
        <p>
          HMCTS LLC is not a registered company in the United Kingdom. However, by reason of its active marketing
          of software services to UK-based hotel operators and its processing of personal data of individuals located in
          the United Kingdom, HMCTS LLC is subject to the UK GDPR pursuant to Article 3(2) thereof (the 'targeting'
          ground). HMCTS LLC is similarly subject to the EU GDPR in respect of personal data of individuals located in
          European Economic Area member states, to the extent such individuals are targeted by or interact with its
          services.
        </p>
      </section>

      <section id="scope">
        <h2>Scope and Application of This Policy</h2>
        <p>This policy applies to the processing of personal data relating to:</p>
        <ul>
          <li>Named individuals at prospective and existing B2B client organisations (e.g. hotel operators, property managers, hospitality groups)</li>
          <li>Individual sole traders or partnerships that engage with HMCTS LLC as business customers</li>
          <li>Named representatives of partner organisations, integration providers, and third-party vendors</li>
          <li>Individuals who contact HMCTS LLC via its website, telephone, or email in a professional capacity</li>
          <li>Named individuals in respect of whom HMCTS LLC processes data as part of its software platform operation</li>
        </ul>
        <h3>Note on B2B and GDPR Applicability</h3>
        <p>
          GDPR applies to personal data of natural persons. Where a business contact is an identifiable individual — including
          a named employee, director, sole trader, or professional — their data constitutes personal data and is subject to
          full GDPR protections regardless of the business context in which it arises. This policy reflects that legal position
          accurately.
        </p>
        <p>
          This policy does not govern the processing of personal data of hotel guests or end-users of HMCTS LLC's platform by
          its hotel operator clients. Those operators act as independent Data Controllers in respect of their guests' data.
          Where HMCTS LLC processes such data on behalf of an operator as a Data Processor, that processing is governed by a
          separate Data Processing Agreement.
        </p>
      </section>

      <section id="personal-data">
        <h2>The Personal Data We Process</h2>
        <h3>3.1 Data Collected Directly</h3>
        <p>We collect the following categories of personal data directly from you or your organisation:</p>
        <ul>
          <li><strong>Identity data:</strong> first name, last name, job title, and employer or business name</li>
          <li><strong>Contact data:</strong> business email address, telephone number, and business postal address</li>
          <li><strong>Communications data:</strong> records of correspondence, enquiries, and demo requests</li>
          <li><strong>Contractual data:</strong> data contained in or arising from service agreements, invoices, and purchase records</li>
          <li><strong>Financial data:</strong> payment method details processed via our third-party payment providers (we do not store full card details)</li>
          <li><strong>Technical data:</strong> IP address, browser type, device identifiers, and usage data collected when you access our website or platform</li>
        </ul>
        <h3>3.2 Data Collected Indirectly</h3>
        <p>
          We may obtain personal data from third-party sources including company directories, professional networking
          platforms, referrals from existing clients, and publicly available business registers, where we have a legitimate
          purpose for doing so.
        </p>
        <h3>3.3 Data We Do Not Collect</h3>
        <p>
          We do not intentionally collect, and do not require for our business purposes, any special categories of
          personal data as defined in Article 9 GDPR (including health, racial or ethnic origin, political opinions,
          religious beliefs, trade union membership, genetic or biometric data, or sexual orientation).
        </p>
      </section>

      <section id="purposes-lawful-bases">
        <h2>Purposes and Lawful Bases for Processing</h2>
        <p>
          We process personal data only where we have identified a valid lawful basis under Article 6 of the GDPR / UK GDPR.
          The table below sets out our processing activities, their purposes, and the corresponding lawful bases.
        </p>
        <div className="overflow-x-auto my-4">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2 text-left">Processing Activity</th>
                <th className="border border-gray-300 p-2 text-left">Purpose</th>
                <th className="border border-gray-300 p-2 text-left">Lawful Basis (Art. 6)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-2">Responding to demo requests</td>
                <td className="border border-gray-300 p-2">To engage with prospective clients and take steps prior to entering into a contract</td>
                <td className="border border-gray-300 p-2">Art. 6(1)(b) — Performance of a contract; or at the data subject's request</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Delivering contracted software</td>
                <td className="border border-gray-300 p-2">To fulfil obligations under service agreements</td>
                <td className="border border-gray-300 p-2">Art. 6(1)(b) — Performance of a contract</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Invoicing and payment processing</td>
                <td className="border border-gray-300 p-2">To manage billing and financial records</td>
                <td className="border border-gray-300 p-2">Art. 6(1)(b) — Contract; Art. 6(1)(c) — Legal obligation (accounting)</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Account management and customer support</td>
                <td className="border border-gray-300 p-2">To maintain the client relationship and resolve issues</td>
                <td className="border border-gray-300 p-2">Art. 6(1)(b) — Contract / Art. 6(1)(f) — Legitimate interests</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Marketing and service updates</td>
                <td className="border border-gray-300 p-2">To inform existing and prospective clients of services</td>
                <td className="border border-gray-300 p-2">Art. 6(1)(f) — Legitimate interests (with opt-out rights); or Art. 6(1)(a) — Consent</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Website analytics and performance</td>
                <td className="border border-gray-300 p-2">To improve website functionality and user experience</td>
                <td className="border border-gray-300 p-2">Art. 6(1)(f) — Legitimate interests; or Art. 6(1)(a) — Consent</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Legal compliance and regulatory obligation</td>
                <td className="border border-gray-300 p-2">To comply with applicable US and UK legal requirements</td>
                <td className="border border-gray-300 p-2">Art. 6(1)(c) — Legal obligation</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Fraud prevention and security</td>
                <td className="border border-gray-300 p-2">To protect the company, its clients, and its platform</td>
                <td className="border border-gray-300 p-2">Art. 6(1)(f) — Legitimate interests</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Legitimate Interests Assessment</h3>
        <p>
          Where we rely on Article 6(1)(f) (legitimate interests), we have assessed that our interests in operating a
          commercial software business and maintaining client relationships are not overridden by the rights and freedoms
          of data subjects in a B2B context. Data subjects retain the right to object to processing based on legitimate
          interests at any time.
        </p>
      </section>

      <section id="special-categories">
        <h2>Special Categories of Data</h2>
        <p>
          HMCTS LLC does not process special category personal data (as defined in Article 9 GDPR) in the ordinary
          course of its B2B operations. In the unlikely event that special category data is inadvertently received
          (for example, if included in a communication by a data subject), HMCTS LLC will not retain or further process
          such data beyond what is strictly necessary to respond to the relevant communication, and will not use it for
          any other purpose.
        </p>
        <p>
          HMCTS LLC does not process personal data relating to criminal convictions or offences within the meaning of
          Article 10 GDPR.
        </p>
      </section>

      <section id="international-transfers">
        <h2>International Data Transfers</h2>
        <p>
          HMCTS LLC is incorporated and operates in the United States of America, which is not currently the subject
          of an adequacy decision by the UK Secretary of State under the UK GDPR, nor by the European Commission under
          the EU GDPR. Accordingly, the transfer of personal data from the UK or EEA to HMCTS LLC's US infrastructure
          constitutes a restricted transfer and requires an appropriate safeguard.
        </p>
        <h3>6.1 Mechanism for UK-to-US Transfers</h3>
        <p>
          For transfers of personal data from the United Kingdom to the United States, HMCTS LLC relies on the
          International Data Transfer Agreement (IDTA) approved by the UK Information Commissioner's Office under
          Section 119A of the Data Protection Act 2018, as the appropriate safeguard pursuant to Article 46 UK GDPR.
          Where applicable, HMCTS LLC may also rely on the UK Addendum to the EU Standard Contractual Clauses.
        </p>
        <h3>6.2 Mechanism for EEA-to-US Transfers</h3>
        <p>
          For transfers of personal data from the European Economic Area to the United States, HMCTS LLC relies on
          the Standard Contractual Clauses (SCCs) as approved by the European Commission under Commission Implementing
          Decision (EU) 2021/914 of 4 June 2021. Specifically, HMCTS LLC relies on Module One (Controller-to-Controller)
          SCCs as appropriate.
        </p>
        <h3>6.3 Supplementary Measures</h3>
        <p>
          In accordance with the guidance issued by the European Data Protection Board (EDPB) in Recommendations 01/2020,
          HMCTS LLC has assessed the legal framework of the recipient country and implemented the following supplementary
          technical measures:
        </p>
        <ul>
          <li>Encryption of personal data in transit using TLS 1.2 or higher</li>
          <li>Encryption of personal data at rest using AES-256 or equivalent</li>
          <li>Role-based access controls limiting access to personal data to authorised personnel only</li>
          <li>Pseudonymisation of data where technically feasible and appropriate</li>
        </ul>
        <p>
          Copies of the relevant IDTA or SCCs are available on written request to the contact details in Section 14.
        </p>
      </section>

      <section id="data-retention">
        <h2>Data Retention</h2>
        <p>
          HMCTS LLC retains personal data only for as long as is necessary for the purposes for which it was collected,
          or as required by applicable law. The following retention schedule applies:
        </p>
        <div className="overflow-x-auto my-4">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2 text-left">Data Category</th>
                <th className="border border-gray-300 p-2 text-left">Retention Period</th>
                <th className="border border-gray-300 p-2 text-left">Basis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-2">Client contact and contractual data</td>
                <td className="border border-gray-300 p-2">Duration of contract + 6 years</td>
                <td className="border border-gray-300 p-2">Limitation Act 1980 (UK); Delaware statute of limitations</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Pre-contractual enquiry and demo records</td>
                <td className="border border-gray-300 p-2">2 years from last contact</td>
                <td className="border border-gray-300 p-2">Legitimate interests — potential dispute resolution</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Financial records and invoices</td>
                <td className="border border-gray-300 p-2">7 years from financial year end</td>
                <td className="border border-gray-300 p-2">Legal obligation — UK and US accounting requirements</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Marketing consent records</td>
                <td className="border border-gray-300 p-2">Until consent withdrawn + 2 years</td>
                <td className="border border-gray-300 p-2">Legal obligation — evidencing lawful basis</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Website technical/analytics data</td>
                <td className="border border-gray-300 p-2">13 months rolling</td>
                <td className="border border-gray-300 p-2">Legitimate interests — industry standard</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2">Security and access logs</td>
                <td className="border border-gray-300 p-2">12 months</td>
                <td className="border border-gray-300 p-2">Legitimate interests — security and incident response</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          At the end of the applicable retention period, personal data will be securely deleted or irreversibly
          anonymised. HMCTS LLC maintains an internal Record of Processing Activities (RoPA) as required by Article
          30 GDPR, which documents retention periods in further detail. A copy of the RoPA is available to supervisory
          authorities upon request.
        </p>
      </section>

      <section id="data-security">
        <h2>Data Security</h2>
        <p>
          HMCTS LLC implements appropriate technical and organisational measures (TOMs) to ensure a level of
          security appropriate to the risk of processing, as required by Article 32 GDPR / UK GDPR. These measures
          include:
        </p>
        <ul>
          <li>Encryption of personal data in transit (TLS 1.2+) and at rest (AES-256 or equivalent)</li>
          <li>Role-based access control (RBAC) restricting access to personal data on a need-to-know basis</li>
          <li>Regular security assessments and vulnerability testing of platform infrastructure</li>
          <li>Multi-factor authentication for access to systems containing personal data</li>
          <li>Incident response procedures enabling detection, reporting, and investigation of data breaches</li>
          <li>Staff training on data protection obligations and information security</li>
        </ul>
        <h3>Personal Data Breaches</h3>
        <p>
          In the event of a personal data breach that is likely to result in a risk to the rights and freedoms of
          natural persons, HMCTS LLC will notify the relevant supervisory authority (the UK ICO and/or the competent
          EEA supervisory authority, as applicable) within 72 hours of becoming aware of the breach, in accordance
          with Article 33 GDPR / UK GDPR. Where a breach is likely to result in a high risk to individuals, HMCTS LLC
          will also notify affected data subjects without undue delay.
        </p>
      </section>

      <section id="your-rights">
        <h2>Your Rights as a Data Subject</h2>
        <p>
          Under the UK GDPR and EU GDPR, you have the following rights in respect of your personal data. These
          rights apply subject to applicable exemptions and conditions set out in data protection law.
        </p>
        <h3>Right of Access (Art. 15)</h3>
        <p>
          You have the right to obtain confirmation of whether we process your personal data, and to receive a copy
          of that data together with supplementary information about how it is processed. We will respond within one
          calendar month of receiving a valid request.
        </p>
        <h3>Right to Rectification (Art. 16)</h3>
        <p>
          You have the right to require us to correct any inaccurate personal data we hold about you, and to have
          incomplete personal data completed.
        </p>
        <h3>Right to Erasure (Art. 17)</h3>
        <p>
          You have the right to request deletion of your personal data where: it is no longer necessary for the
          purpose it was collected; you withdraw consent (where consent was the lawful basis); you object to
          processing under Art. 21 and we have no overriding legitimate grounds; or the data has been unlawfully
          processed. This right is not absolute and is subject to exemptions.
        </p>
        <h3>Right to Restriction of Processing (Art. 18)</h3>
        <p>
          You have the right to request that we restrict the processing of your personal data in certain
          circumstances, including where accuracy is contested or processing is unlawful.
        </p>
        <h3>Right to Data Portability (Art. 20)</h3>
        <p>
          Where processing is based on consent or contract and is carried out by automated means, you have the right
          to receive your personal data in a structured, commonly used, and machine-readable format, and to transmit
          it to another controller.
        </p>
        <h3>Right to Object (Art. 21)</h3>
        <p>
          You have the right to object at any time to processing of your personal data that is based on legitimate
          interests (Art. 6(1)(f)), including profiling. We will cease processing unless we can demonstrate compelling
          legitimate grounds that override your interests. You have an absolute right to object to processing for
          direct marketing purposes.
        </p>
        <h3>Rights in Relation to Automated Decision-Making (Art. 22)</h3>
        <p>
          You have the right not to be subject to a decision based solely on automated processing that produces legal
          or similarly significant effects.
        </p>
        <h3>Right to Withdraw Consent (Art. 7(3))</h3>
        <p>
          Where processing is based on your consent, you may withdraw that consent at any time. Withdrawal does
          not affect the lawfulness of processing carried out before withdrawal.
        </p>
        <h3>Exercising Your Rights</h3>
        <p>
          To exercise any of these rights, please submit a written request to the contact details in Section 14.
          We will respond within one calendar month. Where requests are complex or numerous, we may extend this
          period by a further two months, and will notify you accordingly. We will not charge a fee for responding
          to valid requests unless they are manifestly unfounded or excessive.
        </p>
      </section>

      <section id="data-protection-officer">
        <h2>Data Protection Officer</h2>
        <p>
          HMCTS LLC has assessed its processing activities against the mandatory DPO appointment criteria under
          Article 37 GDPR / UK GDPR (large-scale systematic monitoring of individuals or large-scale processing of
          special category data). HMCTS LLC is not currently required to appoint a Data Protection Officer on a
          mandatory basis by reason of the nature and scale of its B2B processing activities.
        </p>
        <p>
          Data protection and privacy matters are managed by HMCTS LLC's designated compliance contact. All data
          subject rights requests, privacy queries, and complaints should be directed to the contact details in
          Section 14. HMCTS LLC reserves the right to voluntarily appoint a DPO as the organisation scales, and
          will update this policy accordingly.
        </p>
      </section>

      <section id="third-party-processors">
        <h2>Third-Party Processors and Recipients</h2>
        <p>HMCTS LLC may share personal data with third parties in the following circumstances:</p>
        <h3>11.1 Data Processors</h3>
        <p>
          We engage third-party service providers who process personal data on our behalf as Data Processors,
          including providers of: cloud hosting and infrastructure; payment processing; email delivery and CRM
          systems; customer support tooling; and website analytics. All processors are engaged under written data
          processing agreements that comply with Article 28 GDPR and impose equivalent data protection obligations.
        </p>
        <h3>11.2 Independent Data Controllers</h3>
        <p>
          We may share data with third-party organisations acting as independent Data Controllers, including
          professional advisers (legal, accounting), regulatory authorities, and law enforcement agencies where
          disclosure is required by law.
        </p>
        <h3>11.3 Business Transfers</h3>
        <p>
          In the event of a merger, acquisition, restructuring, or sale of all or part of HMCTS LLC's business,
          personal data may be transferred to a successor entity. Affected data subjects will be notified in advance
          where required by applicable law.
        </p>
        <h3>11.4 Prohibition on Sale of Data</h3>
        <p>
          HMCTS LLC does not sell, rent, or trade personal data to any third party for that party's independent
          marketing or commercial purposes. This prohibition is absolute.
        </p>
      </section>

      <section id="automated-decision-making">
        <h2>Automated Decision-Making and Profiling</h2>
        <p>
          HMCTS LLC does not carry out automated decision-making that produces legal or similarly significant effects
          on data subjects, within the meaning of Article 22 GDPR / UK GDPR. HMCTS LLC may use standard analytics
          tools to assess website usage patterns for the purpose of improving platform performance; such analytics do
          not result in individual profiling that has legal or equivalent effects on any data subject.
        </p>
      </section>

      <section id="changes">
        <h2>Changes to This Policy</h2>
        <p>
          HMCTS LLC will review this Privacy Policy at least annually and following any material change to its
          processing activities, applicable law, or regulatory guidance. Material changes will be communicated to
          affected data subjects by email or by prominent notice on the HMCTS LLC website prior to the change taking
          effect. The effective date at the top of this document will be updated on each revision. Data subjects are
          encouraged to review this policy periodically.
        </p>
      </section>

      <section id="contact">
        <h2>How to Contact Us and Lodge a Complaint</h2>
        <p>
          To exercise your data subject rights, raise a privacy concern, or request a copy of our Record of Processing
          Activities or applicable transfer mechanism documentation, please contact HMCTS LLC by any of the following
          means:
        </p>
        <div className="bg-gray-50 p-4 rounded-lg my-4">
          <p>
            <strong>UK Email (preferred):</strong> <a href="mailto:uk@hospitalitysoftwaresolutions.com">uk@hospitalitysoftwaresolutions.com</a><br />
            <strong>US Email:</strong> <a href="mailto:usa@hospitalitysoftwaresolutions.com">usa@hospitalitysoftwaresolutions.com</a><br />
            <strong>UK Telephone:</strong> <a href="tel:+443333355520">+44 (0)333 335 5520</a><br />
            <strong>US Telephone:</strong> <a href="tel:+13025991401">+1 (302) 599-1401</a><br />
            <strong>UK Postal Address:</strong><br />
            84 Swinton Hall Road, Swinton, Manchester, M27 4BJ, UK<br />
            <br />
            <strong>US Registered Address:</strong><br />
            131 Continental Drive, Newark, Delaware 19713, USA
          </p>
        </div>
        <h3>Right to Complain to a Supervisory Authority</h3>
        <p>
          If you are located in the United Kingdom and consider that our processing of your personal data infringes
          the UK GDPR, you have the right to lodge a complaint with the Information Commissioner's Office (ICO):
        </p>
        <ul>
          <li><strong>Website:</strong> <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a></li>
          <li><strong>Telephone:</strong> 0303 123 1113</li>
          <li>
            <strong>Post:</strong> Information Commissioner's Office, Wycliffe House, Water Lane, Wilmslow, Cheshire, SK9 5AF
          </li>
        </ul>
        <p>
          If you are located in an EEA member state, you may lodge a complaint with the competent supervisory
          authority in your country of residence or place of work, or in the place where the alleged infringement
          occurred. A list of EEA supervisory authorities is maintained by the European Data Protection Board at{" "}
          <a href="https://edpb.europa.eu" target="_blank" rel="noopener noreferrer">edpb.europa.eu</a>.
        </p>
        <p>
          We would, however, welcome the opportunity to address any concern directly before you approach a
          supervisory authority and encourage you to contact us in the first instance.
        </p>
        <hr className="my-6" />
        <p className="text-sm text-gray-600">
          <strong>Document Reference:</strong> HMCTS-PRIV-001 v1.0<br />
          <strong>Effective Date:</strong> 3 June 2026<br />
          <strong>Next Review:</strong> 3 June 2027
        </p>
      </section>
    </LegalLayout>
  )
}
