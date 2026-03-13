import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../views/HomeView.vue'),
        },
        {
            path: '/books',
            name: 'books',
            component: () => import('../views/BooksView.vue'),
        },
        //RUTA DINAMICA
        {
            path: '/book/:id',
            name: 'book-detail',
            component: () => import('../views/BookDetailView.vue'),
            props: true,
        },
        {
            path: '/admin/books',
            name: 'admin-books',
            component: () => import('../views/admin/AdminBooksView.vue'),
        },
    ],
})

export default router
