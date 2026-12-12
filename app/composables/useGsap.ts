export const useGsap = () => {
    const { $gsap: gsap } = useNuxtApp()
    const context = ref<gsap.Context>()

    const initGsap = (fn: () => void) => {
        context.value = gsap.context(fn)
    }

    onBeforeUnmount(() => {
        context.value?.revert()
    })

    return { gsap, initGsap };
}