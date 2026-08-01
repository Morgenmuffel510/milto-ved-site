

<template>
  <div class="grid grid-cols-4 max-xl:grid-cols-2 max-s:grid-cols-1 gap-10 max-xxl:gap-6">
    <service-card title="Консультация"
                  icon="service_1"
                  desc="Консультация специалиста (очная/онлайн)" />

    <service-card title="Анализы"
                  icon="service_2"
                  desc="Забор анализов и организация исследований" />

    <service-card title="Вакцинация"
                  icon="service_3"
                  desc="Первичная/ежегодная вакцинация животных (с внесением в реестр)" />

    <service-card title="Вызов на дом"
                  icon="service_4"
                  desc="Возможность получить помощь специалиста на дому." />

  </div>

</template>

<script setup lang="ts">

import ServiceCard from "@/components/service/ServiceCard.vue";
</script>

<style scoped>

</style>