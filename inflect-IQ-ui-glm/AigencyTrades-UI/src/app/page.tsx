import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to Z.ai Code Scaffold
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Modern Next.js scaffold optimized for AI-powered development
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href="/examples/websocket">
              Try WebSocket Demo
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/api/health">
              Check API Health
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>🚀 Next.js 15</CardTitle>
            <CardDescription>
              Latest Next.js with App Router
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Built with the latest Next.js features including App Router, 
              Server Components, and optimized performance.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🎨 Tailwind CSS</CardTitle>
            <CardDescription>
              Utility-first CSS framework
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Styled with Tailwind CSS and shadcn/ui components for 
              beautiful, responsive designs.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🔌 Socket.IO</CardTitle>
            <CardDescription>
              Real-time communication
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Integrated Socket.IO server for real-time features 
              and live updates.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>📊 Database Ready</CardTitle>
            <CardDescription>
              Prisma ORM integration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Pre-configured with Prisma for type-safe database 
              operations and migrations.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🛠️ TypeScript</CardTitle>
            <CardDescription>
              Type-safe development
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Full TypeScript support with strict type checking 
              and excellent developer experience.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🤖 AI Ready</CardTitle>
            <CardDescription>
              Optimized for AI development
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Structured and documented for seamless AI-powered 
              development workflows.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}