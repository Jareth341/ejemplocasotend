<template>
  <div class="p-4 text-center">
    <h2>{{ t('notFound.message') }} <strong>{{ route.path }}</strong></h2>
    <pv-button label="{{ t('notFound.back') }}" class="mt-3" @click="router.push('/home')" />
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
</script>
