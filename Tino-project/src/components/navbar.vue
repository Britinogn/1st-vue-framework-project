<template>
    <nav class=" bg-gray-800 p-4">
        <div class="container mx-auto flex items-center justify-between ">
            <div class=" text-white font-bold text-xl  ">
                 <router-link to="/">My App</router-link>
            </div>

            <ul class="flex space-x-4">
                <li>
                    <router-link to="/"  class="text-gray-300 hover:text-white  ">Home</router-link>
                </li>

                <div v-if="isLoggedin">
                    <button @click="logout" class="text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition duration-200 shadow-md cursor-pointer " >
                        Logout
                    </button>
                </div>

                <div v-else class="flex space-x-5">
                    <li>
                        <router-link to="/register"  class="text-gray-300 hover:text-white  ">Register</router-link>
                    </li>

                    <li>
                        <router-link to="/login"  class="text-gray-300 hover:text-white  ">Login</router-link>
                    </li>
                </div>

            </ul>
        </div>
    </nav>
</template>


<script>
export default{
    computed:{
        isLoggedin(){
            //check if the user  is logged In
            return !! localStorage.getItem('token');
        }
    },

    methods: {
        logout(){
            // Remove the token from localStorage to log out the user
            localStorage.removeItem('token');
            return !! localStorage.removeItem('token');
            this.$router.push('/login')
        }
    },
}


</script>


