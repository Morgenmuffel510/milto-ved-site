<template>
  <div class="px-5 max-xl:px-2 py-5 max-xl:py-3 flex flex-row items-start bg-card rounded-xl shadow-[15px_15px_5px_rgba(36,91,153,0.4)] max-s:shadow-[5px_5px_5px_rgba(36,91,153,0.4)]">
    <img :src="`/icons/${props.icon}.png`"
         :alt="props.title"
         class="w-[32px] max-xl:w-[25px]  h-[32px] max-xl:h-[25px] object-contain mt-0.5 max-xl:mt-1 mr-3 max-xl:mr-2">
    <div>
      <h2 class="text-2xl max-xl:text-xl font-bold text-secondary-font pb-5 max-xxl:pb-2 max-xl:pb-1">
        {{props.title}}
      </h2>
      <p class="text-xl max-xl:text-lg  text-secondary-font">
        {{props.desc}}
      </p>
    </div>

  </div>
</template>

<script setup lang="ts">

const props = defineProps<{icon: string, title: string, desc: string}>();

</script>

<style scoped>

</style>