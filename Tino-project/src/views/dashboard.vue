<template>
    <h1 class="p-6">Users Dashboard</h1>

    <!-- Loading -->
    <div v-if="loading" class="text-blue-500">Loading Users..........</div>

    <!-- users list -->

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ">

        <div v-for="user in users" 
            :key="user.id"
            class="bg-white/60 shadow p-4 rounded-lg flex flex-col hover:bg-amber-200 items-center ">
        
            <img :src="user.avatar" 
            alt="avatar" 
            class="w-20 h-20 rounded-full mb-3 "
            />

            <h2 class="text-lg font-semibold  ">{{ user.first_name }} {{ user.last_name }} </h2>
            <p class="text-gray-500   ">{{ user.email }}</p>

            <div class="flex space-x-2 mt-3 ">
                <button @click="goToEdit(user.id)" class="bg-blue-500 text-white px-3 rounded hover:bg-blue-600 cursor-pointer ">
                    Edit
                </button>

                <button @click="deleteUsers(user.id)" class="bg-red-500 text-white px-3 rounded hover:bg-red-600 cursor-pointer ">
                    Delete
                </button>
            </div>
        </div>
    </div>
    
</template>

<script>
import api from "../services/api";

export default{
    data(){
        return{
            users: [],
            loading: false,
        };
    },

    methods:{
        async fetchUsers() {
            this.loading = true;
            try {
                const res = await api.get("/users");
                this.users = res.data.data;
                this.$toast.success('Users fetched successfully!');
            
            } catch (err) {
                console.error(err);
                this.$toast.error('Failed to fetch Users.');
            
            } finally{
                this.loading = false;
            }
        },
         async deleteUsers(id) {
            if (!confirm("Are you sure you want to delete this user")) return;
            try {
                await api.delete(`/users${id}`);
                this.users = this.users.filter((u) => u.id !== id);
            } catch (err) {
                console.error(err)
            }
        },
        goToEdit(id){
            this.$router.push(`/users/${id}/edit`)
        },
    },

    mounted(){
        this.fetchUsers();
    },
};

</script>