"use client";

import { useState, useEffect } from "react";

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

  return (
    <>
      <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-3xl md:text-6xl lg:text-7xl">
        <span className="hidden md:block">{originalHeadline}</span>
        <span className="md:hidden">{smallScreenHeadline}</span>
      </h1>
      <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-300">
        {originalSubheadline}
      </p>
    </>
  );
}
