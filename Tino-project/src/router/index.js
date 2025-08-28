import {createRouter, createWebHistory } from 'vue-router'

//import pages
import Home from '../views/index.vue'
import Dashboard from '../views/dashboard.vue'
import Register from '../views/register.vue'
import Login from '../views/login.vue'
import UserEdit from '../views/useredit.vue'



//define the route

const routes = [
    {
        path: '/', 
        name: 'Home',
        component: Home
    },
    {
        path: '/dashboard', 
        name: 'Dashboard',
        component: Dashboard , 
        meta:{requiresAuth: true}
    },
    {
        path: '/register', 
        name: 'Register',
        component: Register
    },
    {
        path: '/login', 
        name: 'Login',
        component: Login
    },
    {
        path: '/users/:id/edit', 
        name: 'UserEdit',
        component: UserEdit,
        meta:{requiresAuth: true}
    },
];

//REGISTER 
const router = createRouter({
    history: createWebHistory(),
    routes
})



//project routes

router.beforeEach((to, from, next) => {
    // to and from are both route objects. must call `next`.

    const isAuthenticated = !! localStorage.getItem('token');
    if (to.meta.requiresAuth && ! isAuthenticated) {
        next('/login');
    } else {
        next();
    }

})

export default router