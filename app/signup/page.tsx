import { AuthForm } from '@/components/auth-form';
import { CreativeFlowLogo } from '@/components/icons';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary/50">
      <div className="w-full max-w-md p-8 space-y-6">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <CreativeFlowLogo className="h-12 w-12 text-primary" />
          </Link>
          <h1 className="text-3xl font-bold font-headline">Join Creative Flow</h1>
          <p className="text-muted-foreground">Start managing your creative work today.</p>
        </div>
        <AuthForm mode="signup" />
      </div>
    </div>
  );
}
