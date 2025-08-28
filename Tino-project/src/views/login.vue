<template>
    <div class="bg-indigo-300 min-h-screen flex items-center justify-center">
       
        <form class="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-md space-y-6 text-black" @submit.prevent="login">
             <h1 class="text-3xl font-bold text-center text-black   mb-6"> Login </h1>


            <div class="flex flex-col">
                <label for="email" class="mb-2 text-sm font-medium text-black">Email:</label>
                <input
                id="email"
                v-model="email"
                type="email"
                required
                class="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div class="flex flex-col">
                <label for="password" class="mb-2 text-sm font-medium text-black">Password:</label>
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
            class="w-full cursor-pointer py-2 px-4 bg-green-700  hover:bg-blue-700 text-white   font-semibold rounded transition duration-200"
        > 
            <span v-if="loading">Logging In.....</span>
            <span v-else>Login</span>

        </button>

        <p class="text-center mt-4 text-sm">
            Don't have an account?
            <router-link to="/register" class="text-blue-400 hover:underline">Register</router-link>
        </p>

        <p v-if="error" class="text-center capitalize">{{ error }}</p>

        </form>
        
    </div>
</template>    


<script>
import axios from 'axios';

export default{
    data(){
        return{
           // username:'',
            email:'',
            password:'',
            error:'',
            loading: false
        }
    },

    methods:{
        async login() {
            this.loading = true ;
            this.error = '';

            try {
                const res = await axios.post('https://reqres.in/api/login', 
                
                {
                    username: this.username,
                    email: this.email,
                    password: this.password
                },

                {
                    headers: {
                    'x-api-key': 'reqres-free-v1' // API keys should not be exposed in client-side code
                    }
                });

                //save token
                localStorage.setItem('token',res.data.token)

                //redirect to dashboard
                this.$router.push('/dashboard');
                this.$toast.success('Login Successful!');
                
            } catch (error) {
                const err = error.response.data.error;
                this.error = err;
                this.$toast.error('Login Failed!');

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
