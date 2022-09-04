import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useAchievementStore } from 'stores/achievement'

export const balanceKey = 'balance'
export const scoreKey = 'score'

export const useStore = defineStore('main', () => {
  const achievementStore = useAchievementStore()

  const balance = ref(
    localStorage.getItem(balanceKey)
      ? Number(localStorage.getItem(balanceKey))
      : 1000
  )
  const score = ref(
    localStorage.getItem(scoreKey) ? Number(localStorage.getItem(scoreKey)) : 0
  )

  /** Save a balance */
  watch(balance, () => {
    if (balance.value >= 2000) {
      const achievement = achievementStore.achievements.find(
        (item) => item.name === 'Earn 2000 points'
      )

      if (achievement && !achievement.done) {
        achievementStore.accomplish(achievement)
      }
    }

    localStorage.setItem(balanceKey, balance.value.toString())
  })

  /** Save a score */
  watch(score, () => {
    localStorage.setItem(scoreKey, score.value.toString())
  })

  return { balance, score }
})
