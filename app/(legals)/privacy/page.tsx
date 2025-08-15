export default function PrivacyPolicy() {
  return (
      <div className="mx-auto w-full max-w-4xl px-4 py-12 md:px-6 md:py-16">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Privacy Policy
          </h1>
        </header>
        <div className="space-y-6">
          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl text-white">
              Introduction
            </h2>
            <p className="text-muted-foreground">
              At MiniCraft.gg, we are committed to protecting your privacy and ensuring the
              security of your personal information. This privacy policy outlines how we collect,
              use, and safeguard your data to maintain your trust in our gaming platform.
            </p>
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              What Information Do We Collect?
            </h2>
            <p className="text-muted-foreground">
              We may collect the following types of personal information from you:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
              <li>Location data to match you with nearby players and servers</li>
              <li>Device information, including IP address and browser type</li>
              <li>Usage data, such as your interactions with our games and services</li>
              <li>Email address, if you subscribe to updates or register an account</li>
              <li>Payment information, if you purchase premium features or in-game content</li>
            </ul>
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              How Do We Use Your Information?
            </h2>
            <p className="text-muted-foreground">
              We use your personal information for the following purposes:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
              <li>To deliver engaging and personalized gaming experiences</li>
              <li>To communicate with you about your account, games, and updates</li>
              <li>To personalize game recommendations and features</li>
              <li>To analyze usage and improve platform performance</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              How Do We Protect Your Information?
            </h2>
            <p className="text-muted-foreground">
              We take the security of your personal information seriously. We implement a variety
              of safeguards, including encryption, secure storage, and access controls, to protect
              your data from unauthorized access or misuse.
            </p>
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Your Rights and Choices
            </h2>
            <p className="text-muted-foreground">
              You have the right to access, correct, or delete your personal information.
              Additionally, you can opt out of certain data processing activities. If you have
              questions or concerns about your privacy rights, please contact us at{' '}
              <a href="mailto:contact@minicraft.gg" className="underline">
                contact@minicraft.gg
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Changes to this Policy
            </h2>
            <p className="text-muted-foreground">
              We may update this privacy policy periodically to reflect changes in our practices
              or applicable laws. We will notify you of any significant changes by posting the
              updated policy on our website or through other communication methods.
            </p>
          </section>
        </div>
      </div>
  );
}
