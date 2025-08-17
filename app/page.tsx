import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Mic, Palette, BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { CreativeFlowLogo } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <CreativeFlowLogo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-primary">Creative Flow</h1>
        </div>
        <div className="space-x-2">
          <Button asChild variant="ghost">
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="text-center py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-6xl font-bold font-headline mb-4">
              Unleash Your Creative Genius.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Creative Flow is your all-in-one platform to manage, refine, and publish your creative work, supercharged with AI to spark your inspiration.
            </p>
            <Button asChild size="lg">
              <Link href="/signup">Start Creating for Free</Link>
            </Button>
          </div>
        </section>
        
        <section className="py-20 lg:py-24 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                 <h3 className="text-3xl font-bold font-headline mb-4">Manage Your Masterpieces</h3>
                 <p className="text-muted-foreground mb-6">
                    From articles and songs to stunning designs, Creative Flow provides a seamless hub to organize all your projects. Create, update, and manage your content with intuitive tools designed for creators.
                 </p>
                 <Image
                  src="https://placehold.co/600x400.png"
                  alt="Content management dashboard"
                  data-ai-hint="dashboard content"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-xl"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <BookOpen className="w-8 h-8 text-primary" />
                    <CardTitle className="font-headline text-xl">Writers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Draft articles, manage revisions, and get AI title suggestions.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Mic className="w-8 h-8 text-primary" />
                    <CardTitle className="font-headline text-xl">Musicians</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Store lyrics, upload audio demos, and keep track of your song-writing process.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Palette className="w-8 h-8 text-primary" />
                    <CardTitle className="font-headline text-xl">Designers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Upload your designs, manage versions, and build your portfolio.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <BrainCircuit className="w-8 h-8 text-accent" />
                    <CardTitle className="font-headline text-xl">AI-Powered</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Break through creative blocks with AI-generated content ideas.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-background py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Creative Flow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
