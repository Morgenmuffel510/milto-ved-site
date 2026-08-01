

<template>
<!--  <div class="w-full h-[100vh] banner_image bg-no-repeat bg-cover">
    <div class="absolute top-0 bottom-0 w-2/3 polygon bg-primary/70"></div>

  </div>-->
  <div>
    <page-header />
    <main>
      <router-view />
    </main>
    <page-footer />
  </div>

</template>

<script setup lang="ts">

import PageHeader from "@/components/PageHeader.vue";
import PageFooter from "@/components/PageFooter.vue";
</script>

<style scoped>

</style>