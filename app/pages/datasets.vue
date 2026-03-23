<template>
  <q-page padding class="bg-grey-2">
    <div class="row items-center justify-between q-mb-md">
      <div class="text-h5 text-weight-bold text-primary">Datasets</div>
      <q-btn 
        color="primary" 
        icon="add" 
        label="Nuevo Dataset" 
        @click="isModalOpen = true" 
      />
    </div>

    <q-card flat bordered>
      <q-table
        :rows="datasets"
        :columns="columns"
        :loading="loading"
        flat
      />
    </q-card>

    <DatasetModal 
      v-model="isModalOpen" 
      @created="fetchDatasets" 
    />
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import DatasetModal from '~/components/DatasetModal.vue'

const isModalOpen = ref(false)
const datasets = ref([])
const loading = ref(false)
const token = useCookie('auth_token')
const config = useRuntimeConfig()

const columns = [
  { name: 'name', label: 'Nombre', field: 'name', align: 'left', sortable: true },
  { name: 'type', label: 'Tipo', field: 'type', align: 'left' },
  { name: 'description', label: 'Descripción', field: 'description', align: 'left' }
]

const fetchDatasets = async () => {
  loading.value = true
  try {
    console.log("Fetching datasets with token:") // Debug
    const { data } = await axios.get(`${config.public.apiBase}/datasets/`, {
      headers: { Authorization: `Bearer ${token.value}` }
    })
    datasets.value = data
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchDatasets)
</script>