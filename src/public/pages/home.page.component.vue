<template>
  <div class="p-4">
    <h2>{{ t('home.title') }}</h2>
    <p>{{ t('home.welcome') }}</p>

    <h3 class="mt-4">{{ t('home.plots') }}</h3>
    <pv-dataTable :value="plots" responsiveLayout="scroll">
      <pv-column field="id" header="ID" />
      <pv-column field="name" header="Name" />
      <pv-column field="location" header="Location" />
      <pv-column field="hectares" header="Hectares" />
      <pv-column field="monitoringStartDate" header="Start Date" />
      <pv-column header="Actions">
        <template #body="slotProps">
          <pv-button
              :label="t('home.register')"
              :disabled="isFuture(slotProps.data.monitoringStartDate)"
              @click="goToInspection(slotProps.data.id)"
          />
        </template>
      </pv-column>
    </pv-dataTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getAllPlots } from '../../plot-management/services/plot.service.js'

const { t } = useI18n()
const router = useRouter()
const plots = ref([])

onMounted(async () => {
  const response = await getAllPlots()
  plots.value = response.data
})

const isFuture = (dateStr) => {
  const today = new Date()
  const date = new Date(dateStr)
  return date > today
}

const goToInspection = (id) => {
  router.push(`/plots/${id}/inspections`)
}
</script>
