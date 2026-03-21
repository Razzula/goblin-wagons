import { SESSION_COOKIE_NAME } from '../../config/auth';
import { defaultSiteConfig } from '../../config/site';

import './PrivacyPolicy.scss';

function PrivacyPolicy() {
    const siteMeta = defaultSiteConfig.meta;
    
    return (
        <div>
            <h1>Privacy Policy</h1>

            <p>
                This website (<a href={siteMeta.url}>{siteMeta.url}</a>) is committed to handling personal data responsibly
                and in accordance with UK data protection law, including the UK GDPR.
            </p>

            <h2>Who we are</h2>

            <p>
                The operator of this website is the data controller for any personal data collected through it. If you
                have any questions about this policy or how your data is handled, please use the contact details provided
                on this website.
            </p>

            <h2>What information we collect</h2>

            <p>We only collect limited personal information where necessary. This may include:</p>

            <ul>
                <li>information you provide when contacting us, such as your name, email address, and message;</li>
                <li>technical information related to your use of the website, such as basic server logs.</li>
            </ul>

            <p>We do not intentionally collect sensitive personal data through this website.</p>

            <h2>How we use your information</h2>

            <p>Any personal information submitted through the website is used only for the purpose of:</p>

            <ul>
                <li>responding to enquiries;</li>
                <li>communicating about services or requests you have made.</li>
            </ul>

            <p>We do not sell, rent, or share your personal data for marketing purposes.</p>

            <h2>Legal basis for processing</h2>

            <p>Where applicable, personal data is processed on one or more of the following legal bases:</p>

            <ul>
                <li>
                    <strong>Legitimate interests</strong> – to respond to enquiries and provide requested services;
                </li>
                <li>
                    <strong>Consent</strong> – where you voluntarily submit information through a contact form or similar
                    feature;
                </li>
                <li>
                    <strong>Legal obligation</strong> – where data must be retained or disclosed to comply with the law.
                </li>
            </ul>

            <h2>Data storage and security</h2>

            <p>
                Appropriate technical and organisational measures are used to help protect personal data against
                unauthorised access, loss, misuse, or disclosure. Personal data is retained only for as long as
                necessary for the purpose for which it was collected, or where required by law.
            </p>

            <h2>Your rights</h2>

            <p>Under UK data protection law, you may have the right to:</p>

            <ul>
                <li>request access to the personal data we hold about you;</li>
                <li>request correction of inaccurate or incomplete information;</li>
                <li>request deletion of your personal data where appropriate;</li>
                <li>object to or restrict certain types of processing.</li>
            </ul>

            <p>
                You also have the right to complain to the Information Commissioner’s Office (ICO) if you believe your
                data has been handled improperly.
            </p>

            <p>
                More information is available from{' '}
                <a href="https://ico.org.uk" target="_blank" rel="noreferrer">
                    the ICO website
                </a>.
            </p>

            <h2>Cookies</h2>

            <p>This website uses a small number of cookies that are strictly necessary for its operation.</p>

            <p>
                These cookies are used only to maintain secure sessions for logged-in administrators accessing protected
                areas of the website. Because they are strictly necessary for the website to function, they do not
                require consent.
            </p>

            <h3>Strictly necessary cookie</h3>

            <table>
                <thead>
                    <tr>
                        <th>Cookie</th>
                        <th>Purpose</th>
                        <th>Duration</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <code>{SESSION_COOKIE_NAME}</code>
                        </td>
                        <td>Maintains a secure authenticated session for logged-in administrators</td>
                        <td>6 hours</td>
                    </tr>
                </tbody>
            </table>

            <p>This website does not use advertising or tracking cookies.</p>
        </div>
    );
}

export default PrivacyPolicy;