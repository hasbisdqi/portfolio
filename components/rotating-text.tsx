"use client"
import { useEffect, useState } from "react";

const words = [
    "I eat rice.",
    "I own a macbook.",
    "I write some code.",
    "and break some code.",
    "I like rectangles.",
    "I move pixels.",
    "I encounter many errors.",
    "I have 32GB of RAM.",
    "Still loading...",
];

export function RotatingText() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-6 overflow-hidden">
            <div
                className="transition-transform duration-500 ease-in-out"
                style={{ transform: `translateY(-${index * 24}px)` }}
            >
                {words.map((word) => (
                    <div
                        key={word}
                        className="h-6 flex items-center text-muted-foreground"
                    >
                        {word}
                    </div>
                ))}
            </div>
        </div>
    );
}