<template>
    <div class="bg-indigo-300 min-h-screen flex items-center justify-center">
       
        <form class="max-w-md mx-auto mt-8 p-6 bg-black rounded-lg shadow-md space-y-6 text-white" @submit.prevent="login">
             <h1 class="text-3xl font-bold text-center text-white   mb-6"> Login </h1>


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
            <span v-if="loading">Logining.....</span>
            <span v-else>Login</span>

        </button>

        <p class="text-center mt-4 text-sm">
            Don't have an account?
            <router-link to="/register" class="text-blue-400 hover:underline">Login</router-link>
        </p>

        <p v-if="error" class="text-white text-center">{{ error }}</p>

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
                }, {
                    headers: {
                    'x-api-key': 'reqres-free-v1'
                    }
                });

                //save token
                localStorage.setItem('token',res.data.token)
                //redirect to dashboard
                this.$router.push('/dashboard');
            } catch (error) {
                const err = error.response.data.error;
                this.error = err;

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
