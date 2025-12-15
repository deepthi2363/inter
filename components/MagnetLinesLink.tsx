"use client"

import React, { useRef } from "react"

type MagnetLinesLinkProps = {
  lines?: number
  strength?: number
}

export default function MagnetLinesLink({
  lines = 5,
  strength = 0.15,
}: MagnetLinesLinkProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    containerRef.current.style.transform = `translate(${x * strength}px, ${
      y * strength
    }px)`
  }

  const reset = () => {
    if (containerRef.current) {
      containerRef.current.style.transform = "translate(0px, 0px)"
    }
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      className="flex flex-col gap-2 cursor-pointer transition-transform duration-200"
    >
      {Array.from({ length: lines }).map((_, index) => (
        <span
          key={index}
          className="h-[2px] w-32 bg-black rounded"
        />
      ))}
    </div>
  )
}
