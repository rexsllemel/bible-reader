"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { formatTextAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Wand2, Copy, Loader2, BookText } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const FormSchema = z.object({
  rawText: z.string().min(10, {
    message: "Please enter some text to format.",
  }),
});

export default function FormatterPage() {
  const [formattedText, setFormattedText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      rawText: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setFormattedText("");

    const result = await formatTextAction(data);

    setIsLoading(false);

    if (result.success) {
      setFormattedText(result.data.formattedText);
      toast({
        title: "Formatting Successful",
        description: "Your text has been intelligently formatted.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Formatting Failed",
        description: result.error,
      });
    }
  }

  const handleCopy = () => {
    if (formattedText) {
      navigator.clipboard.writeText(formattedText);
      toast({
        title: "Copied to clipboard!",
      });
    }
  };

  return (
    <div className="space-y-4">
        <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Intelligent Formatting Assistant</h1>
            <p className="text-muted-foreground">
                Paste Bible passages from any source, and our AI will attempt to remove footnotes, headings, and other non-verse content.
            </p>
        </div>
        <Separator />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BookText className="h-5 w-5"/>
                    Raw Text Input
                </CardTitle>
                <CardDescription>Paste your unformatted text here.</CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="rawText"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="e.g. 'Genesis 1\n1 In the beginning... [a] footnote...'"
                          className="min-h-[300px] font-code text-xs"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Wand2 className="h-5 w-5"/>
                    Formatted Output
                </CardTitle>
                <CardDescription>Cleaned and formatted scripture will appear here.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="relative flex-1">
                    <Textarea
                        readOnly
                        value={formattedText}
                        placeholder="Formatted text will appear here..."
                        className="min-h-[300px] font-serif bg-muted/50 resize-none"
                    />
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-md">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    )}
                </div>
              </CardContent>
                {formattedText && (
                    <CardFooter>
                        <Button type="button" onClick={handleCopy} className="w-full">
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Formatted Text
                        </Button>
                    </CardFooter>
                )}
            </Card>
          </div>
          <Button type="submit" disabled={isLoading} className="w-full lg:w-auto">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Format Text
          </Button>
        </form>
      </Form>
    </div>
  );
}
