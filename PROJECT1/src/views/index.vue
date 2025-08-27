<template>
    <!-- <p class="text-4xl">Home</p> -->
    <body class="">
        <section class="flex bg-amber-700 justify-between items-center px-3 text-white">
            
            <div>
                <h2 class="text-6xl  ">VUE</h2>
            </div>

            <div class="navbar space-x-1  text-xl bg-green-60 md:bg-transparent ">
                <router-link to="/">Home</router-link>
                <router-link to="/about">About</router-link>
                <router-link to="/skills">Skills</router-link>
                <router-link to="/project">Projects</router-link>
                <router-link to="/contact">Contact</router-link>
            </div>
        </section>
    
        <section >
            <div class="hero justify-between py-12 px-10  md:flex">
                
                <div class=" flex-1 p-[15px] text-justify  ">
                    <h1 class="font-bold text-2xl">
                        Tino Nova Tech represents my personal 
                        journey in technology. A space where I 
                        explore, learn, and grow through creativity and innovation.
                    </h1>

                    <p class="py-5 font-medium ">
                        It reflects my passion for building and experimenting 
                        with ideas, whether it’s designing websites, working 
                        with APIs, or improving my skills in development and design.

                        <span class="text-red-500 ">
                            For me, Tino Nova Tech isn’t just about tech it’s about 
                            expressing curiosity, solving problems, and creating meaningful 
                            digital experiences step by step. Every project is an opportunity 
                            to learn something new and push myself forward in the world of technology.
                        </span>
                    </p>
                    
                </div>

                <div class="flex-1 md:px-24 px-[50px]">
                    <figure class="border-l-blue-600 border-b-red-600 border-transparent border-6 w-80 px-5 py-5 ">
                        <img src="/tino.jpg" alt="MY IMAGE" class="w-64 h-96  object-cover ">
                    </figure>
                </div>

            </div>
        </section>


        <!-- this is an about section -->
    
        <section class="bg-black  text-white py-12">
            <h2 class="text-center font-extrabold text-3xl  ">ABOUT</h2>
            
            <div class="hero py-5 px-10 md:flex ">
                <!-- md:flex-col-reverse -->
                <div class=" flex-1 p-[15px] text-justify pb-15 ">
                    <h2 class="font-bold text-2xl">
                        I’m Tino Nova Tech, a passionate learner and 
                        creator exploring web development, design, and 
                        digital tools. I enjoy solving problems, building projects, 
                        and growing my skills to create meaningful digital experiences.
                    </h2>
                    
                </div>

                <div class="flex-1 md:px-24 px-[50px]">
                    <figure class="border-l-blue-600 border-b-red-600 border-transparent border-6 w-80 px-5 py-5 ">
                        <img src="/tino.jpg" alt="MY IMAGE" class="w-64 h-96  object-cover  ">
                    </figure>
                </div>

            </div>
        </section>

        <!-- this is a section for Services -->

        <section class=" py-12">
            <div class="py-5 px-10 shadow-black ">
                
                <div class="bg-amber-200 py-5 px-5">
                    <h2> <i class="fa-solid fa-code"></i>
                        Web Development
                    </h2>

                    <p>
                        I create clean, responsive, 
                        and user-friendly websites that 
                        work seamlessly across devices. 
                        From landing pages to full websites, 
                        I focus on performance, simplicity, and design.
                    </p>
                </div>

                <div class="bg-amber-200">
                    <h2>
                        UI/UX Design
                    </h2>

                    <p>
                        I design modern and engaging interfaces 
                        that provide smooth user experiences. 
                        My goal is to combine creativity with functionality, 
                        making sure every design is both beautiful and practical.
                    </p>
                </div>


                <div>
                    <h2>
                        API Integration
                    </h2>

                    <p>
                        I connect applications and services using APIs 
                        to enhance functionality and improve efficiency. 
                        This allows websites and apps to interact with 
                        external data in a smooth, reliable way.
                    </p>
                </div>


                <div>
                    <h2>
                       Problem Solving
                    </h2>

                    <p>
                        I enjoy turning ideas into working 
                        digital solutions. Whether it’s fixing 
                        an issue, optimizing performance, or building 
                        a new feature, I focus on finding smart and 
                        effective approaches.
                    </p>
                </div>

            </div>
        </section>
    
    
    
    </body>
    

</template>

<script>
</script>