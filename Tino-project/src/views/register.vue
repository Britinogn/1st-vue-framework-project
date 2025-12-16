<template>
    <div class="bg-indigo-300 min-h-screen flex items-center justify-center">

        <form class="max-w-md mx-auto mt-8 p-6 bg-black rounded-lg shadow-md space-y-6 text-white" @submit.prevent="register">
            <h1 class="text-3xl font-bold text-center text-white   mb-6"> Register </h1>

            <div class="flex flex-col ">
                <label for="username" class="mb-2 text-sm font-medium text-white">Username:</label>
                <input
                id="username"
                v-model="username"
                type="text"
                required
                class="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div class="flex flex-col">
                <label for="email" class="mb-2 text-sm font-medium text-white">Email:</label>
                <input
                id="email"
                v-model="email"
                type="email"
                required
                class="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div class="flex flex-col">
                <label for="password" class="mb-2 text-sm font-medium text-white">Password:</label>
                <input
                id="password"
                v-model="password"
                type="password"
                required
                class="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <button
                type="submit"
                class="w-full cursor-pointer py-2 px-4 bg-green-700  hover:bg-blue-700 text-white  font-semibold rounded transition duration-200"
            > 
                <span v-if="loading">Registering.....</span>
                <span v-else>Register</span>
            </button>

            <p class="text-center mt-4 text-sm">
                Already have an account?
                <router-link to="/login" class="text-blue-400 hover:underline">Login</router-link>
            </p>

            <p v-if="error" class="text-white text-center capitalize ">{{ error }}</p>

        </form>
        
    </div>
</template>    


<script>
import axios from 'axios';

export default{
    data(){
        return{
            username:'',
            email:'',
            password:'',
            error:'',
            loading: false
        }
    },

    methods:{
        async register() {
            this.loading = true ;
            this.error = '';

            try {
                const res = await axios.post('https://reqres.in/api/register', 
                
                {
                    username: this.username,
                    email: this.email,
                    password: this.password
                }, 
                
                {
                    headers: {
                    'x-api-key': 'reqres-free-v1'
                    }
                });

                //save token
                localStorage.setItem('token',res.data.token)

                //redirect to dashboard
                this.$router.push('/dashboard');

            } catch (err) {
                    if (err.response && err.response.data && err.response.data.error) {
                        this.error = err.response.data.error;
                    } else {
                        // Fallback for other types of errors (e.g., network issues)
                        this.error = 'An unexpected error occurred.';
                    }

            } finally{
                this.loading = false;
            }
        }
    }
};

// import { ref } from 'vue'

// const username = ref('')
// const email = ref('')
// const password = ref('')
</script>
