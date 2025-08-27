import { createRouter, createWebHistory } from 'vue-router';

//import pages
import Home from '../views/index.vue';
import About from '../views/about.vue';
import Skills from '../views/skill.vue';
import Projects from '../views/projects.vue';
import Contact from '../views/contact.vue';

//define the route

const routes = [
        {path: '/', component: Home},
        {path: '/about', component: About},
        {path: '/skill', component: Skills},
        {path: '/projects', component: Projects},
        {path: '/contact', component: Contact},
]

//REGISTER THE ROUTER
const router = createRouter({
    history: createWebHistory(),
    routes,
})

//EXPORT THE ROUTER
export default router;
