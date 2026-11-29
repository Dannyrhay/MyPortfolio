import { CodeXml, CreditCard, Smartphone, type LucideIcon } from "lucide-react"

import aws from "@/assets/technology/aws.svg"
import django from "@/assets/technology/django.svg"
import express from "@/assets/technology/express.svg"
import githubActions from "@/assets/technology/github-actions.svg"
import hubtel from "@/assets/technology/hubtel.svg"
import mongodb from "@/assets/technology/mongodb.svg"
import nextjs from "@/assets/technology/nextjs.svg"
import nodejs from "@/assets/technology/nodejs.svg"
import postgresql from "@/assets/technology/postgresql.svg"
import railway from "@/assets/technology/railway.svg"
import react from "@/assets/technology/react.svg"
import tailwind from "@/assets/technology/tailwindcss.svg"
import typescript from "@/assets/technology/typescript.svg"
import { toolset } from "@/content/portfolio"

import "./technology-stack.css"

type TechnologyMark =
  | { source: string; appearance?: "light" | "mono" }
  | { icon: LucideIcon }

const technologyMarks: Partial<Record<string, TechnologyMark>> = {
  React: { source: react },
  "Next.js": { source: nextjs, appearance: "light" },
  "React Native": { icon: Smartphone },
  TypeScript: { source: typescript },
  "Tailwind CSS": { source: tailwind },
  "Node.js": { source: nodejs },
  Express: { source: express, appearance: "mono" },
  "Django REST Framework": { source: django, appearance: "light" },
  PostgreSQL: { source: postgresql },
  MongoDB: { source: mongodb },
  Paystack: { icon: CreditCard },
  Hubtel: { source: hubtel, appearance: "light" },
  AWS: { source: aws, appearance: "light" },
  Railway: { source: railway, appearance: "mono" },
  "GitHub Actions": { source: githubActions },
}

function TechnologyIcon({ tool }: { tool: string }) {
  const mark = technologyMarks[tool]

  if (mark && "source" in mark) {
    return (
      <span className="technology-mark" data-appearance={mark.appearance} aria-hidden="true">
        <img src={mark.source} alt="" width={24} height={24} loading="lazy" decoding="async" />
      </span>
    )
  }

  const Icon = mark?.icon ?? CodeXml

  return (
    <span className="technology-mark" aria-hidden="true">
      <Icon size={21} strokeWidth={1.75} />
    </span>
  )
}

export function TechnologyStack() {
  return (
    <div className="technology-stack">
      <h3>Technical toolkit</h3>
      {toolset.map(group => (
        <div className="technology-group" key={group.category}>
          <h4>{group.category}</h4>
          <ul>
            {group.tools.map(tool => (
              <li key={tool}>
                <TechnologyIcon tool={tool} />
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
