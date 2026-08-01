
<template>
  <header class="page-header w-full mt-0 fixed z-50 top-0 flex flex-row justify-between px-10 max-xxl:px-[5%]  py-4 ">
    <router-link to="/"
                 class="bg-logo bg-no-repeat bg-contain w-[142px]  h-[43px] max-xxl:h-[30px] " />
    <mobil-nav />
    <nav class="flex flex-row max-md:hidden ">
      <ul class="flex flex-row">
        <li>
          <router-link to="/"
                       class="font-bold text-3xl max-xxl:text-2xl text-white mr-22 max-xxl:mr-14 max-xl:mr-8 ">
            О нас
          </router-link>
        </li>

        <li>
          <router-link to="/"
                       class="font-bold text-3xl max-xxl:text-2xl  text-white mr-22 max-xxl:mr-14 max-xl:mr-8">
            Услуги и цены
          </router-link>
        </li>

        <li>
          <router-link to="/"
                       class="font-bold text-3xl max-xxl:text-2xl  text-white">
            Контакты
          </router-link>
        </li>
      </ul>


    </nav>
  </header>

</template>

<script setup lang="ts">

import MobilNav from "@/components/MobilNav.vue";
</script>


<style scoped>
.bg-logo {
  background-image: url('/images/logo/logo-light.png');
}

</style>