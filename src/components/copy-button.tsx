'use client';

import { Check, Copy } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface CopyButtonProps {
  textToCopy: string;
}

export function CopyButton({ textToCopy }: CopyButtonProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (hasCopied) {
      timeout = setTimeout(() => {
        setHasCopied(false);
      }, 2000);
    }
    return () => {
      clearTimeout(timeout);
    };
  }, [hasCopied]);

  const handleCopy = () => {
    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy);
      setHasCopied(true);
      toast({
        title: 'Copied to clipboard!',
      });
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleCopy}
      disabled={!textToCopy || hasCopied}
      className="h-8 w-8"
      aria-label="Copy to clipboard"
    >
      {hasCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </Button>
  );
}
