export default function TermsOfUse() {
  return (
      <div className="mx-auto w-full max-w-4xl px-4 py-12 md:px-6 md:py-16">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            Terms of Use
          </h1>
        </header>
        <div className="space-y-6">
          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl text-white">
              Introduction
            </h2>
            <p className="text-muted-foreground">
              Welcome to MiniCraft.gg! These Terms of Use ("Terms") govern your access to and use of our
              website, services, and applications (collectively, the "Services"). By accessing or using
              our Services, you agree to comply with and be bound by these Terms. If you do not agree
              with any part of these Terms, please do not use our Services.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Use of Services
            </h2>
            <p className="text-muted-foreground">
              MiniCraft.gg provides a platform for users to play and upload multiplayer Unity-based games.
              You agree to use our Services only for lawful purposes and in accordance with these Terms.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Account Registration
            </h2>
            <p className="text-muted-foreground">
              To access certain features of our Services, you may need to create an account. You agree to
              provide accurate, current, and complete information during registration and to keep it
              updated. You are responsible for safeguarding your account credentials and for all activities
              that occur under your account.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              User Responsibilities
            </h2>
            <p className="text-muted-foreground">
              As a user of MiniCraft.gg, you agree to:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
              <li>Provide accurate and truthful information when creating an account.</li>
              <li>Maintain the confidentiality of your account credentials.</li>
              <li>Notify us immediately of any unauthorized use of your account.</li>
              <li>Use the Services in a way that respects the rights and experience of other users.</li>
              <li>Comply with all applicable local, national, and international laws and regulations.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Intellectual Property
            </h2>
            <p className="text-muted-foreground">
              All content, features, and functionality on MiniCraft.gg—including but not limited to text,
              graphics, logos, icons, images, and software—are the exclusive property of MiniCraft.gg or its
              licensors and are protected by intellectual property laws. You may not reproduce, distribute,
              or exploit any content without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Termination
            </h2>
            <p className="text-muted-foreground">
              We reserve the right to suspend or terminate your access to the Services immediately and
              without notice if you violate these Terms. Upon termination, your right to use the Services
              will cease immediately.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Limitation of Liability
            </h2>
            <p className="text-muted-foreground">
              To the fullest extent permitted by law, MiniCraft.gg shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages, including lost profits, data loss,
              or goodwill resulting from your use of the Services.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Indemnification
            </h2>
            <p className="text-muted-foreground">
              You agree to defend, indemnify, and hold harmless MiniCraft.gg, its affiliates, and service
              providers from any claims, damages, or losses arising out of your violation of these Terms or
              misuse of the Services.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Governing Law
            </h2>
            <p className="text-muted-foreground">
              These Terms shall be governed and construed in accordance with the laws of the jurisdiction
              in which MiniCraft.gg operates, without regard to conflict of law principles.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Changes to These Terms
            </h2>
            <p className="text-muted-foreground">
              We may update these Terms occasionally. Any changes will be effective immediately upon
              posting. Continued use of the Services after changes means you accept the new Terms.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Contact Us
            </h2>
            <p className="text-muted-foreground">
              If you have any questions about these Terms, please contact us at{' '}
              <a href="mailto:contact@minicraft.gg" className="underline">
                contact@minicraft.gg
              </a>
              .
            </p>
          </section>
        </div>
      </div>
  );
}
