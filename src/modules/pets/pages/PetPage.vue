<template>
  <section class="flex flex-col">
    <h1 class="text-2xl font-bold">Pet <small class="text-blue-500">#{{ id }}</small></h1>
    <img :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`"
      alt="pet-yak" class="mt-5" width="200" height="200">
    <RouterLink class="bg-blue-500 text-white text-center rounded m-3 p-2 hover:bg-blue-400"
      :to="{ name: 'pet', params: { id: id + 1 } }">
      Siguiente
    </RouterLink>
  </section>
</template>

<script lang="ts" setup>
interface Props {
  id: number
}

const props = defineProps<Props>()

console.log({ id: props.id });

</script>
