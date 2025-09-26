'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { FileText, Loader2 } from 'lucide-react';
import { runSummarizeText } from '@/app/actions';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CopyButton } from './copy-button';

export function SummarizationTool() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText) {
      setError('Please enter some text to summarize.');
      return;
    }
    setError('');
    setIsLoading(true);
    setResult('');

    const { data, error: apiError } = await runSummarizeText({ text: inputText });

    if (apiError) {
      setError(apiError);
    } else if (data) {
      setResult(data);
    }
    setIsLoading(false);
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" />
          Text Summarizer
        </CardTitle>
        <CardDescription>Get a concise summary of a large block of text.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste the text you want to summarize here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={8}
            className="resize-none"
            disabled={isLoading}
          />
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex justify-end border-t pt-6">
          <Button type="submit" disabled={isLoading || !inputText}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Summarizing...
              </>
            ) : (
              'Summarize'
            )}
          </Button>
        </CardFooter>
      </form>
      {result && (
        <div className="border-t">
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="relative rounded-lg border bg-muted/50 p-4 min-h-[120px]">
               <div className="absolute top-2 right-2">
                 <CopyButton textToCopy={result} />
               </div>
               <p className="text-sm text-foreground whitespace-pre-wrap">{result}</p>
             </div>
          </CardContent>
        </div>
      )}
    </Card>
  );
}
