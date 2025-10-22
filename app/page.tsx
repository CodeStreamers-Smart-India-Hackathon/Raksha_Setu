import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <span className="text-2xl">🛡️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">Raksha Setu</h1>
                <p className="text-sm text-muted-foreground">Safety Bridge</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/login">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-6">
            <Badge variant="secondary" className="mb-4">
              🚀 Connecting Safety & Tourism
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              Your <span className="text-secondary">Safety Bridge</span> to Secure Travel
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Raksha Setu connects tourists with real-time safety alerts, risk monitoring, and emergency assistance.
              Travel with confidence, stay protected.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button size="lg" asChild>
                <Link href="/login">Start Your Safe Journey</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Complete Safety Ecosystem</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced technology meets human care to create the ultimate safety platform for tourists and authorities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-secondary/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⚡</span>
                </div>
                <CardTitle>Real-Time Alerts</CardTitle>
                <CardDescription>
                  Instant notifications about safety risks, weather conditions, and emergency situations in your area.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Location-based safety warnings</li>
                  <li>• Weather and traffic updates</li>
                  <li>• Crime and incident reports</li>
                  <li>• Emergency broadcast system</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🗺️</span>
                </div>
                <CardTitle>Risk Monitoring</CardTitle>
                <CardDescription>
                  Interactive heatmaps and analytics to help you make informed decisions about your travel routes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Interactive risk heatmaps</li>
                  <li>• Safe route recommendations</li>
                  <li>• Historical incident data</li>
                  <li>• Crowd density monitoring</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary/50 transition-colors">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🆘</span>
                </div>
                <CardTitle>Emergency Assistance</CardTitle>
                <CardDescription>
                  24/7 emergency support with direct connection to local authorities and safety services.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• One-tap emergency calling</li>
                  <li>• GPS location sharing</li>
                  <li>• Multi-language support</li>
                  <li>• Authority coordination</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Everyone</h2>
            <p className="text-xl text-muted-foreground">
              Whether you're exploring new destinations or ensuring public safety, Raksha Setu has you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-4xl">🧳</span>
                </div>
                <h3 className="text-2xl font-bold">For Tourists</h3>
                <p className="text-muted-foreground">
                  Stay informed, stay safe, and enjoy your travels with confidence using our comprehensive safety tools.
                </p>
                <Button className="w-full" asChild>
                  <Link href="/login">Access Tourist Dashboard</Link>
                </Button>
              </div>
            </Card>

            <Card className="p-8">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-4xl">👮</span>
                </div>
                <h3 className="text-2xl font-bold">For Authorities</h3>
                <p className="text-muted-foreground">
                  Monitor, manage, and respond to safety incidents with powerful analytics and communication tools.
                </p>
                <Button className="w-full bg-transparent" variant="outline" asChild>
                  <Link href="/login">Authority Portal</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Travel Safely?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of travelers who trust Raksha Setu for their safety and peace of mind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/login">Get Started Now</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              asChild
            >
              <Link href="#contact">Contact Support</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                <span className="font-bold text-primary">Raksha Setu</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting safety and tourism through innovative technology and human care.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/login" className="hover:text-foreground">
                    Tourist Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-foreground">
                    Authority Portal
                  </Link>
                </li>
                <li>
                  <Link href="#features" className="hover:text-foreground">
                    Features
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#contact" className="hover:text-foreground">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:text-foreground">
                    Emergency
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:text-foreground">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Raksha Setu. All rights reserved. Built with safety in mind.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
