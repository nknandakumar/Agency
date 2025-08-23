"use client";

import { useState, useEffect } from "react";

interface PersonalizedHeroContentProps {
  originalHeadline: string;
  originalSubheadline: string;

}

export function PersonalizedHeroContent({ 
  originalHeadline, 
  originalSubheadline, 

}: PersonalizedHeroContentProps) {

  return (
    <>
      <h1 className="font-headline text-3xl font-semibold tracking-tighter text-white sm:text-3xl md:text-5xl lg:text-6xl">
        <span className="">You've reached the right place to turn your <span className="font-extrabold">online presence</span>  into <span className="font-extrabold" >powerful business asset</span></span>
       
      </h1>
      <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-300">
      <span className="font-bold">We build</span> high-converting websites designed to attract, engage, and <span className="font-bold">turn visitors into customers.</span>
      </p>
    </>
  );
}
