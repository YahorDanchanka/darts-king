import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { sample } from 'lodash'

export type Skins = Skin[]
export interface Skin {
  name: string
  url: string
}

export const useSkinStore = defineStore('skin', () => {
  const availableSkins = ref<Skins>([
    { name: 'red', url: '/skins/red-dart.png' },
    { name: 'blue', url: '/skins/blue-dart.png' },
  ])

  const skins = computed(() => {
    const skinsArray: Skins = []

    /** Push n elements */
    for (let i = 0; i < 5; i++) {
      const randomSkin = sample(availableSkins.value)
      randomSkin ? skinsArray.push(randomSkin) : ''
    }

    return skinsArray
  })

  return {
    availableSkins,
    skins,
  }
})
