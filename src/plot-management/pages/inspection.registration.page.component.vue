<template>
  <div class="p-4">
    <h2 v-if="plot">{{ t('inspection.title') }}: {{ plot.name }}</h2>
    <h2 v-else>{{ t('inspection.title') }}</h2>

    <pv-card v-if="plot">
      <div class="p-fluid">
        <div class="field">
          <label for="plotId">Plot ID</label>
          <input id="plotId" type="text" :value="plot.id" readonly />
        </div>

        <div class="field">
          <label for="observations">{{ t('inspection.observations') }}</label>
          <textarea id="observations" v-model="form.observations" />
        </div>

        <div class="field">
          <label for="recommendedActions">{{ t('inspection.actions') }}</label>
          <textarea id="recommendedActions" v-model="form.recommendedActions" />
        </div>

        <div class="field">
          <label for="cropStatus">{{ t('inspection.status') }}</label>
          <pv-dropdown
              id="cropStatus"
              v-model="form.cropStatus"
              :options="statusOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="Select status"
          />
        </div>

        <pv-button label="Register Inspection" @click="submit" />
        <pv-button label="Back to Home" class="p-button-secondary ml-2" @click="router.push('/home')" />
      </div>
    </pv-card>

    <div v-else class="p-mt-4">
      <p class="text-danger">Plot not found or loading failed.</p>
      <pv-button label="Back to Home" class="p-button-secondary" @click="router.push('/home')" />
    </div>

    <h3 class="mt-4">Previous Inspections</h3>
    <p v-if="inspections.length === 0">No inspections registered yet.</p>

    <pv-table :value="inspections" v-else>
      <pv-column header="Date" :body="slotProps => slotProps.data.inspectionDate" />
      <pv-column header="Status" :body="slotProps => slotProps.data.cropStatus" />
      <pv-column header="Observations" :body="slotProps => slotProps.data.observations" />
      <pv-column header="Actions" :body="slotProps => slotProps.data.recommendedActions" />
    </pv-table>

    <pv-toast />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getPlotById } from '../services/plot.service.js'
import { registerInspection, getInspectionsByPlotId } from '../services/inspection.service.js'
import { useToast } from 'primevue/usetoast'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const toast = useToast()

const plotId = route.params.id
const plot = ref(null)
const inspections = ref([])

const form = ref({
  observations: '',
  recommendedActions: '',
  cropStatus: ''
})

const statusOptions = [
  { label: 'Good', value: 'Good' },
  { label: 'Warning', value: 'Warning' },
  { label: 'Critical', value: 'Critical' }
]

onMounted(async () => {
  try {
    plot.value = await getPlotById(plotId)
    inspections.value = await getInspectionsByPlotId(plotId)
    console.log('Inspections loaded:', inspections.value)
  } catch (error) {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to load inspections', life: 3000 })
  }
})

const submit = async () => {
  if (!form.value.observations || !form.value.recommendedActions || !form.value.cropStatus) {
    toast.add({ severity: 'warn', summary: 'Validation', detail: 'All fields are required', life: 3000 })
    return
  }

  try {
    const payload = {
      plotId: Number(plotId),
      observations: form.value.observations,
      recommendedActions: form.value.recommendedActions,
      cropStatus: form.value.cropStatus,
      inspectionDate: new Date().toISOString().split('T')[0]
    }

    await registerInspection(payload)
    inspections.value = await getInspectionsByPlotId(plotId) // refresh list

    if (form.value.cropStatus === 'Critical') {
      toast.add({ severity: 'warn', summary: 'Warning', detail: t('inspection.critical'), life: 4000 })
    } else {
      toast.add({ severity: 'success', summary: 'Success', detail: t('inspection.success'), life: 3000 })
    }

    form.value.observations = ''
    form.value.recommendedActions = ''
    form.value.cropStatus = ''
  } catch (error) {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to register inspection', life: 3000 })
  }
}
</script>
