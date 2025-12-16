<template>
    <div class="p-6  justify-center flex bg-black/40 ">
        
   
        <form @submit.prevent="updateUser" class="space-y-4 shadow-md rounded ">
            <h1 class="mb-4 text-2xl font-bold text-center">Edit User</h1>
            
            <div>
                <label class="block text-sm font-medium ">First Name</label>
                <input 
                type="text"
                v-model="user.first_name"
                class="w-full border px-3 rounded  "
                />
            </div>

            <div>
                <label class="block text-sm font-medium ">Last Name</label>
                <input 
                type="text"
                v-model="user.last_name"
                class="w-full border px-3 rounded  "
                />
            </div>

            <div>
                <label class="block text-sm font-medium ">Email</label>
                <input 
                type="email"
                v-model="user.email"
                class="w-full border px-3 rounded  "
                />
            </div>

            <button 
                type="submit"
                class=" bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600  cursor-pointer  "
                :disabled="loading"
            > 
                {{ loading? "Upadting" : "Update" }}
            </button>

        </form>
    
    </div>
</template>

<script>
import api from "../services/api";

export default{
    data() {
        return {
            user: {first_name: "", last_name: "", email: ""},
            loading: false,
        };
    },

    methods: {
        async  fetchUser(){
            try{
                const res = await api.get(`/users/${this.$route.params.id}`);
                this.user = res.data.data;
                this.$toast.success('Edited successfully!');

            } catch(err){
                console.error(err);
                this.$toast.success('Failed to Edit');
            }
        },
        async updateUser() {
            
        },
    },

    mounted() {
        this.fetchUser();
    },
}
</script>