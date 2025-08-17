import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold font-headline">Dasbor Anda</h1>
          <p className="text-muted-foreground">Kelola semua konten kreatif Anda di satu tempat.</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/new">
            <PlusCircle className="mr-2" />
            Konten Baru
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Konten Terbaru</CardTitle>
          <CardDescription>Ini adalah tempat di mana konten yang Anda buat akan muncul.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-12">
            <p>Anda belum memiliki konten apa pun.</p>
            <Button variant="link" asChild className="mt-2">
               <Link href="/dashboard/new">Mulai buat sekarang</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
