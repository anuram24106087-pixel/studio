'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Palette } from 'lucide-react';
import { runChangeTone } from '@/app/actions';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CopyButton } from './copy-button';

export function ToneChangerTool() {
  const [inputText, setInputText] = useState('');
  const [instruction, setInstruction] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText || !instruction) {
      setError('Please provide both text and an instruction.');
      return;
    }
    setError('');
    setIsLoading(true);
    setResult('');

    const { data, error: apiError } = await runChangeTone({ text: inputText, instruction });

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
          <Palette className="h-6 w-6 text-primary" />
          Tone Changer
        </CardTitle>
        <CardDescription>Modify the tone of your text with a simple instruction.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="instruction">Instruction</Label>
            <Input
              id="instruction"
              placeholder="e.g., 'Make it more professional' or 'Change to a friendly tone'"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="text-input">Your Text</Label>
            <Textarea
              id="text-input"
              placeholder="Enter the text you want to adjust..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={8}
              className="resize-none"
              disabled={isLoading}
            />
          </div>
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex justify-end border-t pt-6">
          <Button type="submit" disabled={isLoading || !inputText || !instruction}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Changing Tone...
              </>
            ) : (
              'Change Tone'
            )}
          </Button>
        </CardFooter>
      </form>
      {result && (
        <div className="border-t">
          <CardHeader>
            <CardTitle>Adjusted Text</CardTitle>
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
