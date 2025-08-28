<template>
  <section class="bg-[url('/img/bg-img.jpg')] bg-no-repeat bg-cover bg-center h-screen flex items-center">
    <!-- Overlay for readability -->
    <div class="w-full h-full bg-black/60 flex items-center">
      <div class="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-10">
        
        <!-- Text Section -->
        <div class="flex-1 text-white text-center md:text-left space-y-4">
          <h1 class="text-4xl md:text-5xl font-bold">Welcome Back!!</h1>
          <p class="text-lg md:text-xl leading-relaxed">
            Welcome to your dashboard. Here you can view your activities, 
            manage settings, and track progress all in one place.
          </p>
        </div>

        <!-- Image Section -->
        <div class="flex-1">
          <figure class="rounded-2xl shadow-lg overflow-hidden">
            <img src="/img/mario.jpg" alt="Super Mario Bros" class="w-full h-auto object-cover" />
          </figure>
        </div>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section class="py-16 bg-gray-100">
    <h1 class="text-center text-3xl md:text-4xl font-bold text-gray-800">ABOUT</h1>
  </section>
</template>
