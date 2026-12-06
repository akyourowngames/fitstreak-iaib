import type { Entry } from '../types'
import type { IconName } from '../components/Icon'

export interface Badge {
  id: string
  name: string
  description: string
  icon: IconName
  tint: string
  earned: boolean
  progress: { current: number; target: number } | null
}

interface BadgeContext {
  entries: Entry[]
  streak: number
  allTimeMinutes: number
  weekTotal: number
  goal: number
  activityKinds: number
}

export function getBadges(ctx: BadgeContext): Badge[] {
  const defs: {
    id: string
    name: string
    description: string
    icon: IconName
    tint: string
    current: number
    target: number
  }[] = [
    {
      id: 'first',
      name: 'First Stamp',
      description: 'One entry in the books.',
      icon: 'stamp',
      tint: '#E8B23E',
      current: Math.min(ctx.entries.length, 1),
      target: 1,
    },
    {
      id: 'warmup',
      name: 'Warm-Up',
      description: 'A 3-day activity streak.',
      icon: 'bolt',
      tint: '#E0603A',
      current: Math.min(ctx.streak, 3),
      target: 3,
    },
    {
      id: 'weekwarrior',
      name: 'Week Warrior',
      description: 'Move 7 days in a row.',
      icon: 'flame',
      tint: '#D48CA0',
      current: Math.min(ctx.streak, 7),
      target: 7,
    },
    {
      id: 'fortnight',
      name: 'Fortnight Fuel',
      description: 'A 14-day streak.',
      icon: 'calendar',
      tint: '#4C9DA0',
      current: Math.min(ctx.streak, 14),
      target: 14,
    },
    {
      id: 'century',
      name: '300 Club',
      description: 'Log 300 active minutes in total.',
      icon: 'target',
      tint: '#6E93BC',
      current: Math.min(ctx.allTimeMinutes, 300),
      target: 300,
    },
    {
      id: 'kilo',
      name: 'Kilo-Mover',
      description: '1,000 active minutes all time.',
      icon: 'trophy',
      tint: '#E8B23E',
      current: Math.min(ctx.allTimeMinutes, 1000),
      target: 1000,
    },
    {
      id: 'goalie',
      name: 'Goal Getter',
      description: 'Hit your weekly goal.',
      icon: 'check',
      tint: '#4A7B5C',
      current: Math.min(ctx.weekTotal, ctx.goal || 1),
      target: ctx.goal || 1,
    },
    {
      id: 'variety',
      name: 'Variety Pack',
      description: 'Try 5 different activities.',
      icon: 'sparkle',
      tint: '#AE7A9C',
      current: Math.min(ctx.activityKinds, 5),
      target: 5,
    },
  ]

  return defs.map((def) => ({
    id: def.id,
    name: def.name,
    description: def.description,
    icon: def.icon,
    tint: def.tint,
    earned: def.current >= def.target,
    progress: def.current >= def.target ? null : { current: def.current, target: def.target },
  }))
}
