"use client"

import React from "react"

type BlurTextLinkProps = {
  text: string
  href?: string
  blurAmount?: number
  forceSharp?: boolean
}

export default function BlurTextLink({
  text,
  href = "#",
  blurAmount = 4,
  forceSharp = false,
}: BlurTextLinkProps) {
  return (
    <a
      href={href}
      className={`inline-block transition-all duration-300 ${
        forceSharp
          ? "blur-0"
          : `blur-[${blurAmount}px] hover:blur-0`
      }`}
    >
      {text}
    </a>
  )
}
