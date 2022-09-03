import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { Skin, useSkinStore } from 'stores/skin'

export type Achievements = Achievement[]
export interface Achievement {
  name: string
  prize: number | Skin
  done: boolean
}

export const achievementsKey = 'achievements'

export const useAchievementStore = defineStore('achievement', () => {
  const skinStore = useSkinStore()

  const achievements = ref<Achievements>(
    localStorage.getItem(achievementsKey)
      ? JSON.parse(<string>localStorage.getItem(achievementsKey))
      : [
          {
            name: 'Get into the top ten',
            prize: skinStore.skins[0],
            done: false,
          },
          { name: 'Miss 5 times', prize: 100, done: false },
          { name: 'Earn 2000 points', prize: 150, done: false },
          { name: 'Buy a new skin', prize: 150, done: false },
        ]
  )

  watch(
    achievements,
    () => {
      localStorage.setItem(achievementsKey, JSON.stringify(achievements.value))
    },
    { deep: true }
  )

  return { achievements }
})
