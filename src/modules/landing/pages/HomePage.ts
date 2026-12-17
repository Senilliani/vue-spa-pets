import { onMounted, defineComponent, onActivated, onDeactivated, ref, onUpdated } from 'vue'

export default defineComponent({
  setup: () => {
    onMounted(() => {
      console.log('onmounted')
    })
    onActivated(() => {
      console.log('onactivated')
    })
    onDeactivated(() => {
      console.log('deactivated')
    })
    onUpdated(() => {
      console.log('onupdated')
    })
    console.log('setup')

    const counter = ref(0)

    return {
      counter,
    }
  },
})
