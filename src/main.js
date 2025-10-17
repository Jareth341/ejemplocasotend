import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createI18n } from 'vue-i18n'
import messages from './shared/i18n'
import PrimeVue from 'primevue/config'

import 'primevue/resources/themes/saga-blue/theme.css'
import 'primevue/resources/primevue.min.css'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'

import Toolbar from 'primevue/toolbar'
import Toast from 'primevue/toast'
import Dropdown from 'primevue/dropdown'
import Card from 'primevue/card'
import DataTable from 'primevue/datatable'
import Table from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'


const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages
})

const app = createApp(App)
app.use(router)
app.use(i18n)
app.use(PrimeVue)

app.component('pv-toolbar', Toolbar)
app.component('pv-toast', Toast)
app.component('pv-dropdown', Dropdown)
app.component('pv-card', Card)
app.component('pv-dataTable', DataTable)
app.component('pv-column', Column)
app.component('pv-button', Button)
app.component('pv-table', Table)


app.mount('#app')
