import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SummarizationTool } from '@/components/summarization-tool';
import { ImproverTool } from '@/components/improver-tool';
import { ToneChangerTool } from '@/components/tone-changer-tool';
import { FileText, Sparkles, Palette } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 lg:p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary font-headline">WriteRight</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your one-stop solution for text summarization, improvement, and tone adjustment.
        </p>
      </div>

      <div className="mt-12 w-full max-w-4xl">
        <Tabs defaultValue="summarize" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="summarize">
              <FileText className="mr-2 h-4 w-4" />
              Summarize
            </TabsTrigger>
            <TabsTrigger value="improve">
              <Sparkles className="mr-2 h-4 w-4" />
              Improve
            </TabsTrigger>
            <TabsTrigger value="tone-change">
              <Palette className="mr-2 h-4 w-4" />
              Change Tone
            </TabsTrigger>
          </TabsList>
          <TabsContent value="summarize" className="mt-6">
            <SummarizationTool />
          </TabsContent>
          <TabsContent value="improve" className="mt-6">
            <ImproverTool />
          </TabsContent>
          <TabsContent value="tone-change" className="mt-6">
            <ToneChangerTool />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
