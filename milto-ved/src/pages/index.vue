<template>
  <section
      class="w-full min-h-[100vh] relative banner_image bg-no-repeat bg-cover flex flex-col justify-center bg-top-right max-xl:bg-[right_-250px_top] max-lg:bg-[right_-310px_top] max-md:hidden">
    <div class="absolute  top-0 bottom-0 w-2/3 max-xl:w-[90vw] polygon bg-primary/70 z-1">
    </div>
    <div
        class="relative min-h-[70vh] z-2 mx-[10%] max-xxl:mx-[5%] text-white flex flex-col justify-between my-[8%] max-xl:mt-[12%] ">
      <div class="pb-30">
        <h1 class="font-bold text-8xl max-xxl:text-7xl max-xl:text-6xl text-white pb-18 max-xl:pb-10">
          Частная ветеринарная <br/> практика
        </h1>
        <p class="text-4xl max-xxl:text-3xl font-semi-bold pb-3">
          Ветеринарный врач:
        </p>
        <p class="inline-block text-4xl max-xxl:text-3xl font-bold mb-7 pb-1 border-b border-b-gray-200">
          Мильто Анастасия
        </p>
        <div class="flex ">
          <router-link to="/"
                       class="text-2xl max-xxl:text-xl font-semi-bold flex flex-row items-center bg-secondary px-5 pt-1 pb-2 rounded-lg">
            Подробнее <span class="block pt-1 pl-3"> 🠒 </span>
          </router-link>
        </div>
      </div>

      <div>
        <service-list class="pb-10"/>
        <div class="flex justify-center">
          <router-link to="/"
                       class="text-2xl max-xxl:text-xl font-bold text-secondary-font flex flex-row items-center bg-card px-22 pt-1 pb-2 rounded-lg shadow-[5px_5px_3px_rgba(36,91,153,0.4)]">
            Полный список услуг
          </router-link>
        </div>
      </div>

    </div>
  </section>

  <section class="md:hidden pb-10">
    <div class="banner_image_md bg-no-repeat bg-cover bg-right-top max-xxs:bg-[right_-30px_top] min-h-[380px]">

    </div>
    <div class="-mt-44 max-xs:flex max-xs:flex-col max-xs:items-end">
      <div class="xs:hidden mb-2 mx-3">
        <admission-button />
      </div>
      <div class="xs:bg-[url(/images/banner_md_top.png)] bg-no-repeat bg-left-top  max-xs:bg-primary/70 w-full  ">
        <h1 class="font-bold text-4xl max-xs:text-3xl max-xxs:text-2xl max-xs:text-center  text-white py-5  pl-10 max-s:px-5 ">
          Частная ветеринарная <br class="max-xs:hidden"/> практика
        </h1>
      </div>
    </div>

    <div class="h-[10px] bg-secondary/70 max-s:hidden" ></div>
    <div class=" w-full bg-primary pt-4 pb-6 max-xs:pb-4  xs:flex xs:flex-row justify-between  items-center max-xs:bg-primary">
      <div class="pl-10 max-s:px-5   ">
        <p class="text-2xl  max-xxs:text-xl max-xs:text-center text-white  font-semi-bold pb-1 ">
          Ветеринарный врач:
        </p>
        <p class="xs:inline-block text-2xl max-xxs:text-xl max-xs:text-center  text-white font-bold mb-3 pb-0.5 xs:border-b xs:border-b-white">
          Мильто Анастасия
        </p>
        <div class="flex flex-col max-xs:items-center">
          <div class="max-sm:mb-5 flex">
            <router-link to="/"
                         class="text-white text-lg  max-sm:font-bold flex flex-row items-center bg-secondary/80 px-3 pt-0.5 pb-1 rounded-lg">
              Подробнее <span class="block pt-1 pl-3"> 🠒 </span>
            </router-link>
          </div>

          <div class=" xs:hidden max-xs:hidden">
            <admission-button/>
          </div>
        </div>
      </div>
      <div class="pr-16 max-sm:pr-10 max-s:pr-3 max-xs:hidden">
        <admission-button/>
      </div>

    </div>
  </section>
  <section class="md:hidden mx-10 max-s:mx-5 pb-10">
    <service-list class="pb-10"/>
    <div class="flex justify-center">
      <router-link to="/"
                   class="text-2xl text-center max-xxl:text-xl font-bold text-secondary-font flex flex-row items-center bg-card px-22 pt-1 pb-2 rounded-lg shadow-[5px_5px_3px_rgba(36,91,153,0.4)]">
        <span class="max-xs:hidden">Полный список услуг</span>
        <span class="xs:hidden">Все услуги</span>
      </router-link>
    </div>
  </section>
</template>

<script setup lang="ts">

import ServiceList from "@/components/service/ServiceList.vue";
import AdmissionButton from "@/components/AdmissionButton.vue";
</script>

<style scoped>
.polygon {
  clip-path: polygon(0% 0%, 80% 0%, 25% 100%, 0% 100%);
}

</style>