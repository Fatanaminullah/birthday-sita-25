import type { Metadata } from "next";
import { baseMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ slug: string }>
  children: React.ReactNode
}

const friendNames: Record<string, string> = {
  angel: 'Angel',
  felis: 'Felis', 
  alda: 'Alda',
  nanda: 'Nanda',
  valen: 'Valen',
  velen: 'Velen'
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug: friendSlug } = await params
  const friendName = friendNames[friendSlug] || 'Friend'
  
  return {
    ...baseMetadata,
    title: `${friendName} Mission`,
    description: `Create a special birthday message for Sita! Complete the quiz to understand Sita better, then craft a personalized letter with memories and hints for an unforgettable 25th birthday surprise.`,
    openGraph: {
      ...baseMetadata.openGraph,
      title: `${friendName} Mission | Sita's 25 Birthday`,
      description: `Create a special birthday message for Sita! Complete the quiz to understand Sita better, then craft a personalized letter with memories and hints for an unforgettable 25th birthday surprise.`,
    },
    twitter: {
      ...baseMetadata.twitter,
      title: `${friendName} Mission | Sita's 25 Birthday`,
    }
  }
}

export default function MissionLayout({ children }: Props) {
  return children
}
