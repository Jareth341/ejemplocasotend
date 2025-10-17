<template>
  <pv-toolbar class="p-3">
    <template #start>
      <img
          src="https://logo.clearbit.com/tend.com"
          alt="Tend Logo"
          width="32"
          height="32"
          class="mr-2"
      />
      <span class="text-xl font-bold">{{ t('toolbar.title') }}</span>
    </template>

    <template #center>
      <pv-button label="Home" @click="router.push('/home')" />
    </template>

    <template #end>
      <pv-button label="EN" @click="setLocale('en')" class="mr-2" />
      <pv-button label="ES" @click="setLocale('es')" />
    </template>
  </pv-toolbar>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { t, locale } = useI18n()

const setLocale = (lang) => {
  locale.value = lang
}
</script>
