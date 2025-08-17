'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, Upload } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { generateTitleSuggestions } from '@/ai/flows/suggest-title';

const contentSchema = z.object({
  title: z.string().min(1, 'Judul wajib diisi'),
  category: z.enum(['Article', 'Song', 'Design'], {
    required_error: 'Kategori wajib dipilih.',
  }),
  body: z.string().optional(),
  file: z.instanceof(File).optional(),
});

type ContentFormValues = z.infer<typeof contentSchema>;

export default function NewContentPage() {
  const [loading, setLoading] = useState(false);
  const [suggestionLoading, setSuggestionLoading] = useState(false);
  const [titleSuggestions, setTitleSuggestions] = useState<string[]>([]);

  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<ContentFormValues>({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      title: '',
      body: '',
    },
  });

  const watchedBody = form.watch('body');

  const handleGenerateSuggestions = async () => {
    if (!watchedBody) {
        toast({
            variant: 'destructive',
            title: 'Konten Kosong',
            description: 'Silakan tulis sesuatu di badan konten untuk mendapatkan saran judul.',
        });
        return;
    }
    setSuggestionLoading(true);
    setTitleSuggestions([]);
    try {
        const result = await generateTitleSuggestions({ content: watchedBody });
        setTitleSuggestions(result.titleSuggestions);
    } catch (error) {
         toast({
            variant: 'destructive',
            title: 'Gagal Menghasilkan Saran',
            description: 'Terjadi kesalahan saat mencoba mendapatkan saran judul.',
        });
    } finally {
        setSuggestionLoading(false);
    }
  };
  
  const onSubmit = async (data: ContentFormValues) => {
    // Placeholder for form submission
    console.log(data);
    toast({
        title: "Fungsi Belum Tersedia",
        description: "Menyimpan konten baru akan segera diimplementasikan.",
    });
  };

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold font-headline">Buat Konten Baru</h1>
        <p className="text-muted-foreground">Isi formulir di bawah ini untuk menambahkan karya kreatif baru.</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
           <Card>
            <CardHeader>
                <CardTitle>Detail Konten</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Judul</FormLabel>
                        <FormControl>
                        <Input placeholder="Judul karya Anda" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Kategori</FormLabel>
                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Pilih kategori" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Article">Artikel</SelectItem>
                                <SelectItem value="Song">Lagu</SelectItem>
                                <SelectItem value="Design">Desain</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <FormField
                  control={form.control}
                  name="body"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Badan Konten / Deskripsi</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tulis artikel, lirik lagu, atau deskripsi desain Anda di sini..."
                          className="min-h-[200px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Ini adalah konten utama dari karya Anda.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <div className="space-y-4 rounded-md border p-4">
                    <div className="flex items-center justify-between">
                         <div>
                            <h4 className="font-medium">Butuh Inspirasi Judul?</h4>
                            <p className="text-sm text-muted-foreground">
                                Biarkan AI kami menyarankan beberapa judul berdasarkan konten Anda.
                            </p>
                        </div>
                        <Button type="button" onClick={handleGenerateSuggestions} disabled={suggestionLoading || !watchedBody}>
                            {suggestionLoading ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            Hasilkan Saran
                        </Button>
                    </div>

                    {suggestionLoading && (
                        <div className="space-y-2">
                            <div className="animate-pulse bg-muted h-6 rounded-md w-3/4"></div>
                             <div className="animate-pulse bg-muted h-6 rounded-md w-1/2"></div>
                             <div className="animate-pulse bg-muted h-6 rounded-md w-5/6"></div>
                        </div>
                    )}
                    
                    {titleSuggestions.length > 0 && (
                        <div className="space-y-2">
                            <p className="text-sm font-medium">Klik judul untuk menggunakannya:</p>
                            <div className="flex flex-wrap gap-2">
                            {titleSuggestions.map((title, index) => (
                                <Button
                                    key={index}
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => form.setValue('title', title, { shouldValidate: true })}
                                    className="text-left"
                                >
                                    {title}
                                </Button>
                            ))}
                            </div>
                        </div>
                    )}
                </div>

                <FormField
                  control={form.control}
                  name="file"
                  render={({ field: { onChange, value, ...rest } }) => (
                    <FormItem>
                      <FormLabel>Unggah File (Opsional)</FormLabel>
                      <FormControl>
                         <div className="flex items-center gap-2">
                            <label className="flex-1 cursor-pointer">
                                <div className="flex items-center gap-2 border rounded-md p-2 hover:bg-muted">
                                    <Upload className="h-5 w-5 text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">
                                        {value?.name || "Pilih file untuk diunggah (gambar/audio)"}
                                    </span>
                                    <Input 
                                        type="file" 
                                        className="sr-only" 
                                        onChange={(e) => onChange(e.target.files?.[0])}
                                        {...rest}
                                    />
                                </div>
                            </label>
                        </div>
                      </FormControl>
                       <FormDescription>
                        Unggah gambar untuk artikel/desain, atau file audio untuk lagu.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </CardContent>
           </Card>
          <Button type="submit" disabled={loading} size="lg">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Simpan Konten
          </Button>
        </form>
      </Form>
    </div>
  );
}
