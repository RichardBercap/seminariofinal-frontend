<template>
  <q-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" persistent>
    <q-card style="min-width: 600px; max-width: 90vw;">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6">Asistente de Importación</div>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup @click="resetWizard" />
      </q-card-section>

      <q-card-section>
        <q-stepper
          v-model="step"
          header-nav
          ref="stepper"
          color="primary"
          animated
          flat
        >
          <q-step
            :name="1"
            title="Cargar CSV"
            icon="settings"
            :done="step > 1"
          >
            <q-file
              v-model="fileInput"
              label="Selecciona o arrastra el archivo CSV"
              outlined
              dense
              accept=".csv"
              @update:model-value="processCSV"
            >
              <template v-slot:prepend>
                <q-icon name="cloud_upload" />
              </template>
            </q-file>

            <div v-if="parsedData.length > 0" class="q-mt-md">
  <div class="text-subtitle2 q-mb-xs text-grey-8">Vista previa de datos importados:</div>
  
  <q-table
    :rows="parsedData.slice(0, 5)" 
    :columns="dynamicColumns"
    flat
    bordered
    dense
    binary-state-sort
    hide-pagination
    style="max-height: 250px"
  >
    <template v-slot:body-cell="props">
      <q-td :props="props">
        <template v-if="props.value !== undefined && props.value !== null && props.value !== ''">
          {{ props.value }}
        </template>
        <template v-else>
          <q-badge color="orange-2" text-color="orange-9" label="No disponible" outline />
        </template>
      </q-td>
    </template>

    <template v-slot:bottom>
      <div class="text-caption text-italic">
        Mostrando las primeras 5 filas de {{ parsedData.length }} totales.
      </div>
    </template>
  </q-table>
</div>
          </q-step>

          <q-step
            :name="2"
            title="Detalles"
            icon="assignment"
            :done="step > 2"
          >
            <div class="q-gutter-y-md">
              <q-input 
                v-model="form.name" 
                label="Nombre del Dataset" 
                outlined 
                dense 
                :rules="[val => !!val || 'El nombre es obligatorio']"
              />
              
              <q-select 
                v-model="form.type" 
                :options="['Estudiantes', 'Notas']" 
                label="Tipo de Dataset" 
                outlined 
                dense 
              />

              <q-input 
                v-model="form.description" 
                label="Descripción" 
                type="textarea" 
                outlined 
                dense 
                rows="3"
              />
            </div>
          </q-step>
        </q-stepper>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="q-pa-md">
        <q-btn 
          v-if="step > 1" 
          flat 
          color="primary" 
          @click="$refs.stepper.previous()" 
          label="Atrás" 
        />
        
        <q-btn 
          v-if="step === 1"
          color="primary" 
          @click="$refs.stepper.next()" 
          label="Siguiente" 
          :disable="parsedData.length === 0"
        />

        <q-btn 
          v-if="step === 2"
          color="positive" 
          @click="saveDataset" 
          label="Finalizar y Enviar" 
          :loading="loading"
          :disable="!form.name || !form.type"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, reactive } from 'vue'
import Papa from 'papaparse'
import axios from 'axios'
import { useQuasar } from 'quasar'

const props = defineProps({
  modelValue: Boolean
})
const config = useRuntimeConfig()

const emit = defineEmits(['update:modelValue', 'created'])
const $q = useQuasar()

// Estado
const step = ref(1)
const loading = ref(false)
const fileInput = ref(null)
const parsedData = ref([])
const token = useCookie('auth_token')

const form = reactive({
  name: '',
  type: '',
  description: ''
})

// Función para procesar CSV
const processCSV = (file) => {
  if (!file) {
    parsedData.value = []
    return
  }

  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      parsedData.value = results.data // Aquí ya es el array de objetos
      $q.notify({
        color: 'positive',
        message: `Se procesaron ${results.data.length} filas`,
        icon: 'check'
      })
    },
    error: (err) => {
      $q.notify({ color: 'negative', message: 'Error al procesar el archivo' })
    }
  })
}

// Enviar al servidor
const saveDataset = async () => {
  loading.value = true
  try {
    // Unimos los metadatos con el array de objetos procesado
    const payload = {
      ...form,
      content: parsedData.value
    }

    await axios.post(`${config.public.apiBase}/datasets/`, payload, {
      headers: { Authorization: `Bearer ${token.value}` }
    })

    //$q.notify({ color: 'positive', message: 'Dataset creado exitosamente' })
    emit('created')
    emit('update:modelValue', false)
    resetWizard()
  } catch (error) {
    alert("Error al enviar al servidor" )
    console.error("Error al enviar al servidor:", error)
    //$q.notify({ color: 'negative', message: 'Error al enviar al servidor' })
  } finally {
    loading.value = false
  }
}

const resetWizard = () => {
  step.value = 1
  parsedData.value = []
  fileInput.value = null
  form.name = ''
  form.type = ''
  form.description = ''
}
</script>