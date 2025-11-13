import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { RectangleGoggles, Lock, BotIcon, Zap, Stethoscope, Shield } from 'lucide-react'
import { ReactNode } from 'react'

export default function Features() {
  return (
    <section id="features">
      <div className="@container mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            Complete Virtual Healthcare Solution
          </h2>
        </div>
        <div className="@min-4xl:max-w-full @min-4xl:grid-cols-2 @min-4xl:grid-cols-3 mx-auto mt-8 grid max-w-sm gap-6 [--color-background:var(--color-muted)] [--color-card:var(--color-muted)] *:text-center md:mt-16 dark:[--color-muted:var(--color-zinc-900)]">
          <Card className="group border-0 shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <BotIcon className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">AI-Powered Therapy</h3>
            </CardHeader>

            <CardContent>
              <p className="text-sm">
                Our advanced AI therapists are trained on thousands of
                therapeutic sessions, providing personalized, evidence-based
                treatment tailored to your unique needs.
              </p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <Stethoscope className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">Professional Telemedicine</h3>
            </CardHeader>

            <CardContent>
              <p className="mt-3 text-sm">
                Connect with licensed healthcare professionals for comprehensive
                medical consultations, prescriptions, and ongoing care management.
              </p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <RectangleGoggles className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">Immersive VR Environments</h3>
            </CardHeader>

            <CardContent>
              <p className="mt-3 text-sm">
                Step into carefully crafted virtual worlds designed to promote
                healing, from serene forests to modern clinic rooms.
              </p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <Shield className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">HIPAA Compliant</h3>
            </CardHeader>

            <CardContent>
              <p className="mt-3 text-sm">
                Your medical information is protected with enterprise-grade
                security and full HIPAA compliance for complete privacy.
              </p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <Lock className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">Complete Privacy</h3>
            </CardHeader>

            <CardContent>
              <p className="mt-3 text-sm">
                Your health journey is completely private and secure. All
                sessions are encrypted and confidential.
              </p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <Zap className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium">Instant Access</h3>
            </CardHeader>

            <CardContent>
              <p className="mt-3 text-sm">
                No waiting lists or appointments needed for AI therapy, and
                quick access to doctors for telemedicine consultations.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

const CardDecorator = ({ children }: { children: ReactNode }) => (
  <div className="mask-radial-from-40% mask-radial-to-60% relative mx-auto size-36 duration-200 [--color-border:color-mix(in_oklab,var(--color-zinc-950)10%,transparent)] group-hover:[--color-border:color-mix(in_oklab,var(--color-zinc-950)20%,transparent)] dark:[--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)] dark:group-hover:[--color-border:color-mix(in_oklab,var(--color-white)20%,transparent)]">
    <div
      aria-hidden
      className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px] dark:opacity-50"
    />

    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-l border-t">
      {children}
    </div>
  </div>
)