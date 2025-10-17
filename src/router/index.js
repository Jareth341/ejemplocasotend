import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    { path: '/', redirect: '/home' },
    {
        path: '/home',
        component: () => import('../public/pages/home.page.component.vue')
    },
    {
        path: '/plots/:id/inspections',
        component: () => import('../plot-management/pages/inspection.registration.page.component.vue')
    },
    {
        path: '/:pathMatch(.*)*',
        component: () => import('../public/pages/page-not-found.page.component.vue')
    }
]

export default createRouter({
    history: createWebHistory(),
    routes
})
