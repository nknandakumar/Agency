"use client";

import { personalizeContent } from "@/ai/flows/personalized-content";
import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface PersonalizedHeroContentProps {
  originalHeadline: string;
  originalSubheadline: string;
  smallScreenHeadline: string;
}

export function PersonalizedHeroContent({ 
  originalHeadline, 
  originalSubheadline, 
  smallScreenHeadline 
}: PersonalizedHeroContentProps) {
  const [headline, setHeadline] = useState(originalHeadline);
  const [subheadline, setSubheadline] = useState(originalSubheadline);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getPersonalizedContent = async () => {
      try {
        const userHistory = "User just landed on the page. They are likely a small business owner looking for a website that increases sales and conversions.";
        
        const contentToPersonalize = `${originalHeadline}\n\n${originalSubheadline}`;

        const result = await personalizeContent({
          userHistory,
          originalContent: contentToPersonalize,
        });

        if (result.personalizedContent) {
          const parts = result.personalizedContent.split('\n\n');
          if(parts.length >= 2) {
            setHeadline(parts[0]);
            setSubheadline(parts.slice(1).join('\n\n'));
          } else {
            setHeadline(result.personalizedContent);
            setSubheadline(originalSubheadline);
          }
        }
      } catch (error) {
        console.error("Failed to personalize content:", error);
        setHeadline(originalHeadline);
        setSubheadline(originalSubheadline);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(() => {
      getPersonalizedContent();
    }, 1500);

    return () => clearTimeout(timer);

  }, [originalHeadline, originalSubheadline]);

  if (isLoading) {
      return (
          <div className="space-y-6">
              <div className="space-y-4">
                  <Skeleton className="mx-auto h-12 w-full max-w-2xl" />
                  <Skeleton className="mx-auto h-12 w-full max-w-4xl" />
              </div>
              <Skeleton className="mx-auto h-7 w-full max-w-3xl" />
          </div>
      )
  }

  return (
    <>
      <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
        <span className="hidden md:block">{headline}</span>
        <span className="md:hidden">{smallScreenHeadline}</span>
      </h1>
      <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-300">
        {subheadline}
      </p>
    </>
  );
}
