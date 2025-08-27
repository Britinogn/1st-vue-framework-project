import {createRouter, createWebHistory } from 'vue-router'

//import pages
import Home from '../views/index.vue'
import About from '../views/about.vue'
import Skills from '../views/skills.vue'
import Project from '../views/project.vue'
import Contact from '../views/contact.vue'


//define the route

const routes = [
    {path: '/', component: Home},
    {path: '/about', component: About},
    {path: '/skills', component: Skills},
    {path: '/project', component: Project},
    {path: '/contact', component: Contact},
];

//REGISTER 
const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router

